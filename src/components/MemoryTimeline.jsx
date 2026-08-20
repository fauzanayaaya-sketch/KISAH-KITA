import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';

const defaultMemories = [
  { id: 1, title: 'Kencan Kopi Pertama', location: 'Yogyakarta', category: 'Kencan', date: '5 April 2025', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600', caption: 'Hanya ngopi, entah bagaimana menjadi kenangan.', mood: '☕' },
  { id: 2, title: 'Jalan di Pantai', location: 'Bali', category: 'Liburan', date: '12 Agustus 2025', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600', caption: 'Matahari terbenam dan kamu.', mood: '🌅' },
  { id: 3, title: 'Foto Acak', location: 'Taman Kota', category: 'Acak', date: '3 September 2025', image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=600', caption: 'Kita hanya sedang jalan-jalan.', mood: '📸' },
  { id: 4, title: 'Makan Malam Hari Jadi', location: 'Jakarta', category: 'Perayaan', date: '12 Maret 2026', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600', caption: 'Satu tahun berlalu, selamanya menanti.', mood: '🥂' },
];

export default function MemoryTimeline() {
  const { editMode, siteData, updateArrayData } = useAdmin();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [editingImageId, setEditingImageId] = useState(null);

  const memoriesData = siteData.timelineMemories || defaultMemories;
  const filters = ['Semua', 'Kencan', 'Liburan', 'Acak', 'Perayaan'];

  const filteredMemories = activeFilter === 'Semua' 
    ? memoriesData 
    : memoriesData.filter(m => m.category === activeFilter);

  const handleUpdate = (id, field, value) => {
    const updated = memoriesData.map(m => m.id === id ? { ...m, [field]: value } : m);
    updateArrayData('timelineMemories', updated);
  };

  const handleDelete = (id) => {
    if(confirm('Yakin ingin menghapus momen ini?')) {
      updateArrayData('timelineMemories', memoriesData.filter(m => m.id !== id));
    }
  };

  const handleAdd = () => {
    const newId = Date.now();
    const newMoment = {
      id: newId,
      title: 'Momen Baru',
      location: 'Lokasi',
      category: activeFilter === 'Semua' ? 'Acak' : activeFilter,
      date: 'Tanggal',
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600',
      caption: 'Cerita di balik foto ini...',
      mood: '✨'
    };
    updateArrayData('timelineMemories', [newMoment, ...memoriesData]);
  };

  return (
    <div className="py-24 bg-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 relative">
          <EditableText as="h2" section="timeline" dbKey="title" defaultText="Momen Kecil, Kenangan Besar." className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
          
          {editMode && (
            <button 
              onClick={handleAdd}
              className="mt-6 mx-auto bg-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-pink-600 transition-all flex items-center gap-2"
            >
              <Plus size={20} /> Tambah Momen Baru
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === f 
                  ? 'bg-burgundy text-white shadow-md' 
                  : 'bg-white text-dark/60 hover:bg-cream border border-cream/50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry Layout (Simulated with Columns for simplicity and stability) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 max-w-6xl mx-auto space-y-6">
          <AnimatePresence>
            {filteredMemories.map((memory) => (
              <motion.div 
                key={memory.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid bg-white p-4 rounded-2xl shadow-soft border border-cream relative group"
              >
                
                {editMode && (
                  <button onClick={() => handleDelete(memory.id)} className="absolute -top-3 -right-3 z-20 bg-red-500 text-white p-2 rounded-full shadow-md hover:bg-red-600">
                    <Trash2 size={16} />
                  </button>
                )}

                <div className="relative mb-4 overflow-hidden rounded-xl group/img">
                  <img src={memory.image} alt={memory.title} className={`w-full h-auto object-cover transition-transform duration-500 ${editMode ? '' : 'group-hover/img:scale-105'}`} />
                  
                  {editMode && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                      <button onClick={() => setEditingImageId(memory.id)} className="bg-pink-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2">
                        <ImageIcon size={16} /> Ubah Foto
                      </button>
                    </div>
                  )}

                  <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-lg p-1">
                    {editMode ? (
                      <input 
                        type="text" 
                        value={memory.mood} 
                        onChange={(e) => handleUpdate(memory.id, 'mood', e.target.value)} 
                        className="w-8 text-center bg-transparent outline-none" 
                        placeholder="Emoji"
                      />
                    ) : (
                      <span className="w-8 h-8 flex items-center justify-center">{memory.mood}</span>
                    )}
                  </div>
                </div>
                
                <div className="px-2 pb-2 flex flex-col gap-2">
                  {editMode ? (
                    <input 
                      type="text" 
                      value={memory.title} 
                      onChange={(e) => handleUpdate(memory.id, 'title', e.target.value)} 
                      className="font-serif text-xl text-dark mb-1 border-b border-pink-200 outline-none w-full" 
                      placeholder="Judul momen"
                    />
                  ) : (
                    <h3 className="font-serif text-xl text-dark mb-1">{memory.title}</h3>
                  )}

                  <div className="flex justify-between items-center mb-1">
                    {editMode ? (
                      <input 
                        type="text" 
                        value={memory.date} 
                        onChange={(e) => handleUpdate(memory.id, 'date', e.target.value)} 
                        className="text-xs font-bold text-brown uppercase tracking-wider border-b border-pink-200 outline-none w-24" 
                        placeholder="Tanggal"
                      />
                    ) : (
                      <span className="text-xs font-bold text-brown uppercase tracking-wider">{memory.date}</span>
                    )}

                    <div className="flex items-center gap-1 text-xs text-dark/50">
                      <MapPin size={12} /> 
                      {editMode ? (
                        <input 
                          type="text" 
                          value={memory.location} 
                          onChange={(e) => handleUpdate(memory.id, 'location', e.target.value)} 
                          className="border-b border-pink-200 outline-none w-20 text-right" 
                          placeholder="Lokasi"
                        />
                      ) : (
                        memory.location
                      )}
                    </div>
                  </div>

                  {editMode && (
                    <div className="mb-2">
                      <select 
                        value={memory.category} 
                        onChange={(e) => handleUpdate(memory.id, 'category', e.target.value)}
                        className="text-xs p-1 border border-pink-300 rounded outline-none w-full bg-pink-50"
                      >
                        <option value="Kencan">Kencan</option>
                        <option value="Liburan">Liburan</option>
                        <option value="Perayaan">Perayaan</option>
                        <option value="Acak">Acak</option>
                      </select>
                    </div>
                  )}

                  {editMode ? (
                    <textarea 
                      value={memory.caption} 
                      onChange={(e) => handleUpdate(memory.id, 'caption', e.target.value)} 
                      className="text-dark/70 font-script text-xl border border-pink-200 rounded p-2 outline-none w-full min-h-[60px]" 
                      placeholder="Tulis caption aesthetic di sini..."
                    />
                  ) : (
                    <p className="text-dark/70 font-script text-xl">{memory.caption}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal for Image Upload */}
        {editMode && editingImageId && (
          <ImageUploader 
            currentUrl={memoriesData.find(m => m.id === editingImageId)?.image || ''} 
            onUploadSuccess={(url) => { handleUpdate(editingImageId, 'image', url); setEditingImageId(null); }} 
            onClose={() => setEditingImageId(null)}
          />
        )}
      </div>
    </div>
  );
}
