import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { galleryData as defaultGalleryData } from '../data/mockData';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';

export default function PhotoGallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const { editMode, siteData, updateArrayData } = useAdmin();

  const [editingImageId, setEditingImageId] = useState(null);

  const currentGallery = siteData.gallery || defaultGalleryData;

  const openLightbox = (index) => {
    if (!editMode) setSelectedPhotoIndex(index);
  };
  const closeLightbox = () => setSelectedPhotoIndex(null);
  const nextPhoto = (e) => {
    e.stopPropagation();
    setSelectedPhotoIndex((prev) => (prev + 1) % currentGallery.length);
  };
  const prevPhoto = (e) => {
    e.stopPropagation();
    setSelectedPhotoIndex((prev) => (prev === 0 ? currentGallery.length - 1 : prev - 1));
  };

  const handleAddPhoto = () => {
    const newPhoto = {
      id: Date.now(),
      imageUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop',
      caption: 'Kenangan Baru'
    };
    updateArrayData('gallery', [...currentGallery, newPhoto]);
  };

  const handleDeletePhoto = (e, id) => {
    e.stopPropagation();
    if(confirm('Hapus foto ini?')) {
      updateArrayData('gallery', currentGallery.filter(p => p.id !== id));
    }
  };

  const handleUpdateItem = (id, field, value) => {
    const updated = currentGallery.map(p => p.id === id ? { ...p, [field]: value } : p);
    updateArrayData('gallery', updated);
  };

  return (
    <div className="py-24 bg-cream/20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16 flex flex-col items-center">
          <EditableText as="h2" section="gallery_title" dbKey="title" defaultText="Momen yang Terabadikan." className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
          
          {editMode && (
            <button onClick={handleAddPhoto} className="mt-4 bg-pink-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-pink-600 transition-colors shadow-md">
              <Plus size={18} /> Tambah Foto Baru
            </button>
          )}
        </div>

        <div className="masonry-grid">
          {currentGallery.map((photo, index) => {
            const tilt = index % 2 === 0 ? 'rotate-[-2deg]' : 'rotate-[2deg]';
            
            return (
              <motion.div
                key={photo.id}
                whileHover={editMode ? {} : { scale: 1.05, rotate: 0, zIndex: 10 }}
                onClick={() => openLightbox(index)}
                className={`masonry-item bg-white p-3 pb-12 rounded-sm shadow-md ${editMode ? '' : 'cursor-pointer'} relative transition-transform ${editMode ? 'rotate-0' : tilt}`}
                style={{ boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)' }}
              >
                {editMode && (
                  <>
                    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); handleDeletePhoto(e, photo.id); }} className="absolute -top-3 -right-3 z-20 bg-red-500 text-white p-2 rounded-full shadow-md hover:bg-red-600">
                      <Trash2 size={16} />
                    </button>
                    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); setEditingImageId(photo.id); }} className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 bg-pink-500 text-white p-2 rounded-full shadow-md hover:bg-pink-600 text-xs font-bold px-4">
                      Ubah Foto
                    </button>
                  </>
                )}

                {editMode && editingImageId === photo.id && (
                  <ImageUploader 
                    currentUrl={photo.imageUrl} 
                    onUploadSuccess={(url) => { handleUpdateItem(photo.id, 'imageUrl', url); setEditingImageId(null); }} 
                    onClose={() => setEditingImageId(null)}
                  />
                )}

                <img src={photo.imageUrl} alt={photo.caption} className={`w-full h-auto object-cover border border-cream ${editMode ? 'opacity-50 border-dashed border-pink-400' : ''}`} />
                
                <div className="absolute bottom-4 left-0 w-full text-center px-4">
                  {editMode ? (
                    <input 
                      type="text" 
                      value={photo.caption} 
                      onChange={(e) => handleUpdateItem(photo.id, 'caption', e.target.value)}
                      className="w-full text-center font-script text-xl text-dark/80 bg-pink-50 border-b border-pink-300 outline-none"
                    />
                  ) : (
                    <p className="font-script text-xl text-dark/80">{photo.caption}</p>
                  )}
                </div>
                
                {!editMode && (
                  <div className="absolute top-4 right-4 text-white/80 hover:text-dusty-pink transition-colors">
                    <Heart size={20} className="fill-current opacity-0 hover:opacity-100 transition-opacity" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedPhotoIndex !== null && !editMode && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[100] bg-dark/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <button className="absolute top-6 right-6 text-white hover:text-dusty-pink" onClick={closeLightbox}>
                <X size={32} />
              </button>
              
              <button className="absolute left-6 text-white hover:text-dusty-pink p-4" onClick={prevPhoto}>
                <ChevronLeft size={48} />
              </button>

              <motion.div 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="max-w-4xl max-h-[80vh] bg-white p-4 pb-16 rounded-sm relative"
                onClick={e => e.stopPropagation()}
              >
                <img 
                  src={currentGallery[selectedPhotoIndex]?.imageUrl} 
                  alt={currentGallery[selectedPhotoIndex]?.caption} 
                  className="w-full h-full object-contain max-h-[70vh]"
                />
                <div className="absolute bottom-6 left-0 w-full text-center">
                  <p className="font-script text-3xl text-dark">{currentGallery[selectedPhotoIndex]?.caption}</p>
                </div>
              </motion.div>

              <button className="absolute right-6 text-white hover:text-dusty-pink p-4" onClick={nextPhoto}>
                <ChevronRight size={48} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
