import { useState } from 'react';
import { Plane, Plus, Trash2, Image as ImageIcon, CheckCircle2, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';

const defaultBucketList = [
  { id: 1, name: 'Santorini', country: 'Yunani', date: 'Musim Panas 2028', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=600', note: 'Rumah-rumah putih dan lautan biru menanti kita.', visited: false },
  { id: 2, name: 'Kyoto', country: 'Jepang', date: 'Musim Semi 2027', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600', note: 'Melihat bunga sakura berguguran berdua.', visited: false },
  { id: 3, name: 'Maladewa', country: 'Maladewa', date: 'Bulan Madu', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600', note: 'Hanya ada kita dan lautan lepas.', visited: true },
];

export default function BucketList() {
  const { editMode, siteData, updateArrayData } = useAdmin();
  const [editingImageId, setEditingImageId] = useState(null);

  const bucketList = siteData.bucketList || defaultBucketList;
  const visitedCount = bucketList.filter(item => item.visited).length;

  const handleUpdate = (id, field, value) => {
    const updated = bucketList.map(item => item.id === id ? { ...item, [field]: value } : item);
    updateArrayData('bucketList', updated);
  };

  const handleDelete = (id) => {
    if(confirm('Hapus destinasi ini dari Bucket List?')) {
      updateArrayData('bucketList', bucketList.filter(item => item.id !== id));
    }
  };

  const handleAdd = () => {
    const newItem = {
      id: Date.now(),
      name: 'Destinasi Baru',
      country: 'Negara',
      date: 'Kapan?',
      image: 'https://images.unsplash.com/photo-1488646953014-c8c22780eec9?q=80&w=600',
      note: 'Tulis impianmu di sini...',
      visited: false
    };
    updateArrayData('bucketList', [newItem, ...bucketList]);
  };

  return (
    <div className="py-24 bg-cream/10 relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-20 left-10 text-cream opacity-50 rotate-[-20deg]">
        <Plane size={120} />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <div className="text-center mb-16 relative">
          <EditableText as="h2" section="bucketlist_section" dbKey="title" defaultText="Tempat yang Kita Impikan." className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
          <div className="inline-flex items-center justify-center gap-3 bg-white px-6 py-2 rounded-full shadow-sm border border-cream text-brown font-medium">
            <Ticket size={20} className="text-dusty-pink" /> 
            <span>{visitedCount} dari {bucketList.length} destinasi telah dikunjungi</span>
          </div>
          
          {editMode && (
            <div className="mt-6">
              <button 
                onClick={handleAdd}
                className="mx-auto bg-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-pink-600 transition-all flex items-center gap-2"
              >
                <Plus size={20} /> Tambah Destinasi Baru
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {bucketList.map((item, i) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i % 2 === 0 ? 0 : 0.2 }}
                className="bg-[#fdfbf7] rounded-xl overflow-hidden shadow-lg flex flex-col sm:flex-row relative group border border-[#e6dfd5]"
              >
                
                {/* Vintage Ticket / Postcard Edge Effect */}
                <div className="hidden sm:block absolute top-0 bottom-0 left-[40%] w-[2px] border-l-2 border-dashed border-[#dcd3c6] z-10"></div>
                <div className="hidden sm:block absolute top-[-10px] left-[40%] -translate-x-1/2 w-5 h-5 bg-cream/10 rounded-full z-10"></div>
                <div className="hidden sm:block absolute bottom-[-10px] left-[40%] -translate-x-1/2 w-5 h-5 bg-cream/10 rounded-full z-10"></div>

                {/* Left Side: Photo */}
                <div className="sm:w-[40%] h-64 sm:h-auto relative overflow-hidden group/img">
                  <img src={item.image} alt={item.name} className={`w-full h-full object-cover transition-transform duration-700 ${editMode ? '' : 'group-hover/img:scale-110'} ${item.visited ? 'grayscale opacity-80' : ''}`} />
                  
                  {editMode && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity z-20">
                      <button onClick={() => setEditingImageId(item.id)} className="bg-pink-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2">
                        <ImageIcon size={16} /> Ubah Foto
                      </button>
                    </div>
                  )}

                  {/* Tag Tanggal */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-xs font-bold text-burgundy uppercase shadow-sm z-10">
                    {editMode ? (
                      <input 
                        type="text" 
                        value={item.date} 
                        onChange={(e) => handleUpdate(item.id, 'date', e.target.value)} 
                        className="bg-transparent outline-none w-24 placeholder-burgundy/50"
                        placeholder="Kapan?"
                      />
                    ) : (
                      item.date
                    )}
                  </div>
                </div>

                {/* Right Side: Details (Postcard style) */}
                <div className="sm:w-[60%] p-6 md:p-8 flex flex-col relative overflow-hidden">
                  
                  {/* Visited Stamp Graphic */}
                  {item.visited && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 border-4 border-red-500/80 text-red-500/80 px-4 py-1 text-2xl font-black tracking-widest uppercase rounded-md z-0 pointer-events-none select-none whitespace-nowrap">
                      TERKUNJUNGI
                    </div>
                  )}

                  <div className="relative z-10 flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        {editMode ? (
                          <input 
                            type="text" 
                            value={item.name} 
                            onChange={(e) => handleUpdate(item.id, 'name', e.target.value)} 
                            className="font-serif text-3xl text-dark mb-1 bg-transparent border-b border-pink-200 outline-none w-full"
                            placeholder="Nama Kota/Tempat"
                          />
                        ) : (
                          <h3 className="font-serif text-3xl text-dark mb-1">{item.name}</h3>
                        )}
                        
                        {editMode ? (
                          <input 
                            type="text" 
                            value={item.country} 
                            onChange={(e) => handleUpdate(item.id, 'country', e.target.value)} 
                            className="text-sm font-bold text-brown uppercase tracking-widest bg-transparent border-b border-pink-200 outline-none w-full"
                            placeholder="Negara"
                          />
                        ) : (
                          <p className="text-sm font-bold text-brown uppercase tracking-widest">{item.country}</p>
                        )}
                      </div>
                      
                      {/* Postmark / Stamp Icon decoration */}
                      <div className="w-12 h-12 rounded-full border border-dark/10 flex items-center justify-center opacity-40 shrink-0">
                        <Plane size={24} className="text-dark/50 -rotate-45" />
                      </div>
                    </div>

                    <div className="mt-6 bg-[#f0eadd]/50 p-4 rounded-xl border border-[#e6dfd5] relative z-10">
                      {editMode ? (
                        <textarea 
                          value={item.note} 
                          onChange={(e) => handleUpdate(item.id, 'note', e.target.value)} 
                          className="font-script text-2xl text-dark/80 bg-transparent outline-none w-full min-h-[80px] leading-relaxed resize-none"
                          placeholder="Pesan atau impian tentang tempat ini..."
                        />
                      ) : (
                        <p className="font-script text-2xl text-dark/80 leading-relaxed">"{item.note}"</p>
                      )}
                    </div>
                  </div>

                  {/* Admin Actions */}
                  {editMode && (
                    <div className="mt-4 pt-4 border-t border-[#e6dfd5] flex items-center justify-between z-10 relative bg-[#fdfbf7]">
                      <button 
                        onClick={() => handleUpdate(item.id, 'visited', !item.visited)}
                        className={`flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full transition-colors ${item.visited ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}
                      >
                        <CheckCircle2 size={16} /> {item.visited ? 'Batal Terkunjungi' : 'Tandai Terkunjungi'}
                      </button>

                      <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-600 p-2 bg-white rounded-full shadow-sm">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal for Image Upload */}
        {editMode && editingImageId && (
          <ImageUploader 
            currentUrl={bucketList.find(m => m.id === editingImageId)?.image || ''} 
            onUploadSuccess={(url) => { handleUpdate(editingImageId, 'image', url); setEditingImageId(null); }} 
            onClose={() => setEditingImageId(null)}
          />
        )}
      </div>
    </div>
  );
}
