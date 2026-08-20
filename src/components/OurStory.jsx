import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { milestonesData as defaultStoryData } from '../data/mockData';
import { Heart, Coffee, Star, MapPin, Plus, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';

const icons = { Heart, Coffee, Star, MapPin };

export default function OurStory() {
  const { editMode, siteData, updateArrayData } = useAdmin();
  const [editingImageId, setEditingImageId] = useState(null);
  
  const currentStory = siteData.story || defaultStoryData;
  const scrollRef = useRef(null);

  const handleAddMilestone = () => {
    const newItem = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      title: "Momen Baru",
      description: "Ceritakan momen indah ini...",
      icon: "Heart",
      imageUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=400&auto=format&fit=crop"
    };
    updateArrayData('story', [...currentStory, newItem]);
    
    // Scroll to right
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
      }
    }, 100);
  };

  const handleDelete = (id) => {
    if(confirm('Hapus momen ini?')) {
      updateArrayData('story', currentStory.filter(item => item.id !== id));
    }
  };

  const handleUpdate = (id, field, value) => {
    const updated = currentStory.map(item => item.id === id ? { ...item, [field]: value } : item);
    updateArrayData('story', updated);
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350; // card width + gap
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-dusty-pink/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12 flex flex-col items-center">
          <EditableText as="h2" section="story_header" dbKey="title" defaultText="Perjalanan Kisah Kita" className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
          <div className="w-24 h-1 bg-dusty-pink mx-auto rounded-full mb-6"></div>
          
          {editMode && (
            <button onClick={handleAddMilestone} className="bg-pink-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-pink-600 transition-colors shadow-md">
              <Plus size={18} /> Tambah Momen Baru
            </button>
          )}
        </div>

        {/* Slider Controls & Container */}
        <div className="relative group">
          
          <button 
            onClick={() => scroll('left')} 
            className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-lg border border-cream text-burgundy hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 hidden md:block"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={() => scroll('right')} 
            className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-lg border border-cream text-burgundy hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 hidden md:block"
          >
            <ChevronRight size={24} />
          </button>

          <div 
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-12 pt-4 px-4 hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {currentStory.map((item) => {
              const Icon = icons[item.icon] || Heart;

              return (
                <motion.div 
                  key={item.id}
                  initial={editMode ? {} : { opacity: 0, scale: 0.9 }}
                  whileInView={editMode ? {} : { opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="snap-center shrink-0 w-[300px] md:w-[350px] bg-cream/30 border border-cream p-6 rounded-3xl shadow-sm relative flex flex-col"
                >
                  {/* Edit Controls */}
                  {editMode && (
                    <button onClick={() => handleDelete(item.id)} className="absolute -top-3 -right-3 z-20 bg-red-500 text-white p-2 rounded-full shadow-md hover:bg-red-600">
                      <Trash2 size={16} />
                    </button>
                  )}

                  {/* Icon Badge */}
                  <div className="w-12 h-12 bg-white border-2 border-dusty-pink rounded-full flex items-center justify-center mb-6 shadow-sm absolute -top-6 left-6">
                    {editMode ? (
                      <select 
                        value={item.icon} 
                        onChange={(e) => handleUpdate(item.id, 'icon', e.target.value)}
                        className="text-[12px] bg-transparent outline-none w-14 -ml-2"
                      >
                        <option value="Heart">❤️</option>
                        <option value="Coffee">☕</option>
                        <option value="Star">⭐</option>
                        <option value="MapPin">📍</option>
                      </select>
                    ) : (
                      <Icon size={20} className="text-burgundy" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="mt-4 flex-1 flex flex-col">
                    {editMode ? (
                      <input 
                        type="date" 
                        value={item.date} 
                        onChange={(e) => handleUpdate(item.id, 'date', e.target.value)}
                        className="mb-2 p-1 border border-pink-200 rounded text-xs bg-white"
                      />
                    ) : (
                      <span className="text-xs font-bold text-brown uppercase tracking-wider mb-2 block">
                        {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    )}

                    {editMode ? (
                      <input 
                        type="text" 
                        value={item.title} 
                        onChange={(e) => handleUpdate(item.id, 'title', e.target.value)}
                        className="text-xl font-serif text-dark mb-3 p-1 border border-pink-300 w-full rounded"
                      />
                    ) : (
                      <h3 className="text-xl font-serif text-dark mb-3">{item.title}</h3>
                    )}

                    {editMode ? (
                      <textarea 
                        value={item.description} 
                        onChange={(e) => handleUpdate(item.id, 'description', e.target.value)}
                        className="text-dark/70 text-sm bg-white p-2 rounded border border-pink-300 mb-4 w-full flex-1 min-h-[80px]"
                      />
                    ) : (
                      <p className="text-dark/70 text-sm mb-6 flex-1">
                        {item.description}
                      </p>
                    )}

                    {/* Image */}
                    {editMode && editingImageId === item.id && (
                      <ImageUploader 
                        currentUrl={item.imageUrl} 
                        onUploadSuccess={(url) => { handleUpdate(item.id, 'imageUrl', url); setEditingImageId(null); }} 
                        onClose={() => setEditingImageId(null)}
                      />
                    )}

                    <div className="relative group cursor-pointer w-full h-48 mt-auto rounded-2xl overflow-hidden shadow-soft" onClick={(e) => { e.preventDefault(); e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); editMode && setEditingImageId(item.id); }}>
                      <img src={item.imageUrl} alt={item.title} className={`w-full h-full object-cover transition-transform duration-500 ${editMode ? '' : 'group-hover:scale-110'}`} />
                      {editMode && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                          <span className="bg-pink-500 text-white px-3 py-1 rounded-full font-medium text-xs">Ubah Foto</span>
                        </div>
                      )}
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
}
