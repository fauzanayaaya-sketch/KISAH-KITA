import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryData } from '../data/mockData';

export default function PhotoGallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const openLightbox = (index) => setSelectedPhotoIndex(index);
  const closeLightbox = () => setSelectedPhotoIndex(null);
  const nextPhoto = (e) => {
    e.stopPropagation();
    setSelectedPhotoIndex((prev) => (prev + 1) % galleryData.length);
  };
  const prevPhoto = (e) => {
    e.stopPropagation();
    setSelectedPhotoIndex((prev) => (prev === 0 ? galleryData.length - 1 : prev - 1));
  };

  return (
    <div className="py-24 bg-cream/20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Momen yang Terabadikan.</h2>
        </div>

        <div className="masonry-grid">
          {galleryData.map((photo, index) => {
            // Randomly tilt some photos
            const tilt = index % 2 === 0 ? 'rotate-[-2deg]' : 'rotate-[2deg]';
            
            return (
              <motion.div
                key={photo.id}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                onClick={() => openLightbox(index)}
                className={`masonry-item bg-white p-3 pb-12 rounded-sm shadow-md cursor-pointer relative transition-transform ${tilt}`}
                style={{ boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)' }}
              >
                <img src={photo.imageUrl} alt={photo.caption} className="w-full h-auto object-cover border border-cream" />
                <div className="absolute bottom-4 left-0 w-full text-center">
                  <p className="font-script text-xl text-dark/80">{photo.caption}</p>
                </div>
                <div className="absolute top-4 right-4 text-white/80 hover:text-dusty-pink transition-colors">
                  <Heart size={20} className="fill-current opacity-0 hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedPhotoIndex !== null && (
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
                  src={galleryData[selectedPhotoIndex].imageUrl} 
                  alt={galleryData[selectedPhotoIndex].caption} 
                  className="w-full h-full object-contain max-h-[70vh]"
                />
                <div className="absolute bottom-6 left-0 w-full text-center">
                  <p className="font-script text-3xl text-dark">{galleryData[selectedPhotoIndex].caption}</p>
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
