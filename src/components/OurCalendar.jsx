import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { id } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Heart, Camera, Plane, Gift, Star, X, MapPin, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';

const getIconForType = (type) => {
  switch (type) {
    case 'anniversary': return <Heart size={14} className="text-burgundy fill-current" />;
    case 'memory': return <Camera size={14} className="text-brown" />;
    case 'trip': return <Plane size={14} className="text-dusty-pink" />;
    case 'birthday': return <Gift size={14} className="text-gold" />;
    default: return <Star size={14} className="text-dark/50" />;
  }
};

export default function OurCalendar() {
  const { editMode, siteData, updateData, updateArrayData } = useAdmin();
  const [currentDate, setCurrentDate] = useState(new Date()); // Auto set to current month
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [isEditingImage, setIsEditingImage] = useState(false);

  // Default data structure if empty
  const calendarMemories = siteData.calendarMemories || [];
  const startDateStr = siteData.calendarInfo?.startDate || '2025-03-12';

  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate)
  });

  // Calculate days together
  const startDate = new Date(startDateStr);
  const today = new Date();
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const handleDayClick = (day) => {
    const memory = calendarMemories.find(m => isSameDay(new Date(m.date), day));
    if (memory) {
      setSelectedMemory(memory);
    } else if (editMode) {
      // Add new memory
      const newMemory = {
        id: Date.now(),
        date: day.toISOString(),
        type: 'memory',
        title: 'Momen Baru',
        story: 'Cerita di hari ini...',
        location: 'Suatu Tempat',
        photo: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=400'
      };
      updateArrayData('calendarMemories', [...calendarMemories, newMemory]);
      setSelectedMemory(newMemory);
    }
  };

  const handleUpdateMemory = (id, field, value) => {
    const updated = calendarMemories.map(m => m.id === id ? { ...m, [field]: value } : m);
    updateArrayData('calendarMemories', updated);
    setSelectedMemory(updated.find(m => m.id === id));
  };

  const handleDeleteMemory = (id) => {
    if(confirm('Hapus kenangan di tanggal ini?')) {
      updateArrayData('calendarMemories', calendarMemories.filter(m => m.id !== id));
      setSelectedMemory(null);
    }
  };

  return (
    <div className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <EditableText as="h2" section="calendar_title" dbKey="title" defaultText="Kalender Kita" className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
          <div className="text-brown font-medium flex items-center justify-center gap-2">
            Hari ini menandai {diffDays} hari sejak 
            {editMode ? (
              <input 
                type="date" 
                value={startDateStr} 
                onChange={(e) => updateData('calendarInfo', 'startDate', e.target.value)}
                className="bg-cream/50 p-1 rounded outline-none border border-pink-300"
              />
            ) : (
              format(startDate, 'd MMMM yyyy', { locale: id })
            )}
          </div>
        </div>

        <div className="bg-cream/20 rounded-[2rem] p-6 md:p-10 border border-cream shadow-soft relative">
          
          {editMode && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-pink-500 text-white px-4 py-1 text-xs rounded-full shadow-md font-bold z-10 whitespace-nowrap">
              Klik tanggal kosong mana saja untuk menambah kenangan!
            </div>
          )}

          {/* Calendar Header */}
          <div className="flex justify-between items-center mb-8 mt-4 md:mt-0">
            <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-2 hover:bg-white rounded-full transition-colors">
              <ChevronLeft className="text-dark/70" />
            </button>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-dark uppercase tracking-widest text-center">
              {format(currentDate, 'MMMM yyyy', { locale: id })}
            </h3>
            <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-2 hover:bg-white rounded-full transition-colors">
              <ChevronRight className="text-dark/70" />
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 md:gap-4 mb-4 text-center">
            {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => (
              <div key={day} className="text-xs font-bold text-dark/40 uppercase tracking-wider mb-2">
                {day}
              </div>
            ))}
            
            {/* Empty cells for start of month */}
            {Array.from({ length: startOfMonth(currentDate).getDay() }).map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square"></div>
            ))}

            {/* Days */}
            {daysInMonth.map((day) => {
              const memory = calendarMemories.find(m => isSameDay(new Date(m.date), day));
              const isToday = isSameDay(day, new Date());

              return (
                <div 
                  key={day.toString()}
                  onClick={() => handleDayClick(day)}
                  className={`
                    aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all
                    ${memory ? 'cursor-pointer hover:scale-105 hover:shadow-md bg-white border border-cream shadow-sm' : ''}
                    ${!memory && editMode ? 'cursor-pointer hover:bg-pink-50 hover:border-dashed hover:border hover:border-pink-300' : ''}
                    ${!memory && !editMode ? 'text-dark/60' : ''}
                    ${isToday && !memory ? 'bg-dusty-pink/10 font-bold text-burgundy' : ''}
                  `}
                >
                  <span className={`text-sm md:text-lg ${memory ? 'font-bold text-dark mb-1' : ''}`}>
                    {format(day, 'd')}
                  </span>
                  {memory && (
                    <div className="mt-1">
                      {getIconForType(memory.type)}
                    </div>
                  )}
                  
                  {editMode && !memory && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Plus size={16} className="text-pink-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="flex items-center gap-2 text-sm text-dark/70"><Heart size={14} className="text-burgundy fill-current" /> Hari Jadian</div>
          <div className="flex items-center gap-2 text-sm text-dark/70"><Camera size={14} className="text-brown" /> Kenangan</div>
          <div className="flex items-center gap-2 text-sm text-dark/70"><Plane size={14} className="text-dusty-pink" /> Liburan</div>
          <div className="flex items-center gap-2 text-sm text-dark/70"><Gift size={14} className="text-gold" /> Ulang Tahun</div>
        </div>
      </div>

      {/* Memory Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/40 backdrop-blur-sm"
            onClick={() => !isEditingImage && setSelectedMemory(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              
              {editMode && (
                <button onClick={() => handleDeleteMemory(selectedMemory.id)} className="absolute top-4 left-4 p-2 bg-red-500 text-white rounded-full shadow-md hover:bg-red-600 z-10 transition-colors">
                  <Trash2 size={16} />
                </button>
              )}
              
              <div className="relative h-64 group">
                <img src={selectedMemory.photo} alt={selectedMemory.title} className="w-full h-full object-cover" />
                
                {editMode && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setIsEditingImage(true)} className="bg-pink-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                      Ubah Foto
                    </button>
                  </div>
                )}
                
                <button 
                  onClick={() => setSelectedMemory(null)}
                  className="absolute top-4 right-4 p-2 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-colors z-10"
                >
                  <X size={20} className="text-dark" />
                </button>
              </div>

              <div className="p-8 text-center flex flex-col">
                <div className="flex items-center justify-center gap-2 mb-2">
                  {editMode ? (
                    <select 
                      value={selectedMemory.type} 
                      onChange={(e) => handleUpdateMemory(selectedMemory.id, 'type', e.target.value)}
                      className="text-sm p-1 border border-pink-300 rounded outline-none bg-pink-50 text-pink-700"
                    >
                      <option value="anniversary">Hari Jadian</option>
                      <option value="memory">Kenangan</option>
                      <option value="trip">Liburan</option>
                      <option value="birthday">Ulang Tahun</option>
                    </select>
                  ) : (
                    getIconForType(selectedMemory.type)
                  )}
                  <span className="text-sm font-bold text-brown uppercase tracking-widest">
                    {format(new Date(selectedMemory.date), 'dd MMMM yyyy', { locale: id })}
                  </span>
                </div>
                
                {editMode ? (
                  <input 
                    type="text" 
                    value={selectedMemory.title} 
                    onChange={(e) => handleUpdateMemory(selectedMemory.id, 'title', e.target.value)}
                    className="text-2xl font-serif text-dark mb-2 text-center border-b border-pink-300 outline-none w-full"
                    placeholder="Judul Kenangan"
                  />
                ) : (
                  <h3 className="text-2xl font-serif text-dark mb-2">{selectedMemory.title}</h3>
                )}
                
                {editMode ? (
                  <textarea 
                    value={selectedMemory.story} 
                    onChange={(e) => handleUpdateMemory(selectedMemory.id, 'story', e.target.value)}
                    className="text-dark/70 mb-4 text-center border border-pink-200 rounded p-2 outline-none w-full min-h-[80px]"
                    placeholder="Ceritakan momen indah ini..."
                  />
                ) : (
                  <p className="text-dark/70 mb-4">{selectedMemory.story}</p>
                )}
                
                <div className="flex items-center justify-center gap-2 text-sm text-dark/50 bg-cream p-2 rounded-lg inline-flex mx-auto">
                  <MapPin size={14} /> 
                  {editMode ? (
                    <input 
                      type="text" 
                      value={selectedMemory.location} 
                      onChange={(e) => handleUpdateMemory(selectedMemory.id, 'location', e.target.value)}
                      className="bg-transparent outline-none border-b border-pink-300 w-24 text-center"
                      placeholder="Lokasi"
                    />
                  ) : (
                    selectedMemory.location
                  )}
                </div>
              </div>

              {editMode && isEditingImage && (
                <ImageUploader 
                  currentUrl={selectedMemory.photo} 
                  onUploadSuccess={(url) => { handleUpdateMemory(selectedMemory.id, 'photo', url); setIsEditingImage(false); }} 
                  onClose={() => setIsEditingImage(false)}
                />
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
