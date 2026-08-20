import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const memoriesData = [
  { id: 1, title: 'Kencan Kopi Pertama', location: 'Yogyakarta', category: 'Kencan', date: '5 April 2025', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600', caption: 'Hanya ngopi, entah bagaimana menjadi kenangan.', mood: '☕' },
  { id: 2, title: 'Jalan di Pantai', location: 'Bali', category: 'Liburan', date: '12 Agustus 2025', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600', caption: 'Matahari terbenam dan kamu.', mood: '🌅' },
  { id: 3, title: 'Foto Acak', location: 'Taman Kota', category: 'Acak', date: '3 September 2025', image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=600', caption: 'Kita hanya sedang jalan-jalan.', mood: '🍃' },
  { id: 4, title: 'Makan Malam Hari Jadi', location: 'Jakarta', category: 'Perayaan', date: '12 Maret 2026', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600', caption: 'Satu tahun berlalu, selamanya menanti.', mood: '🥂' },
];

export default function MemoryTimeline() {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const filters = ['Semua', 'Kencan', 'Liburan', 'Acak', 'Perayaan'];

  const filteredMemories = activeFilter === 'Semua' 
    ? memoriesData 
    : memoriesData.filter(m => m.category === activeFilter);

  return (
    <div className="py-24 bg-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Momen Kecil, Kenangan Besar.</h2>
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

        {/* Masonry Layout */}
        <div className="masonry-grid max-w-6xl mx-auto">
          {filteredMemories.map((memory) => (
            <motion.div 
              key={memory.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="masonry-item bg-white p-4 rounded-2xl shadow-soft border border-cream"
            >
              <div className="relative mb-4 overflow-hidden rounded-xl">
                <img src={memory.image} alt={memory.title} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm w-8 h-8 rounded-full flex items-center justify-center text-lg">
                  {memory.mood}
                </div>
              </div>
              
              <div className="px-2 pb-2">
                <h3 className="font-serif text-xl text-dark mb-1">{memory.title}</h3>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-brown uppercase tracking-wider">{memory.date}</span>
                  <div className="flex items-center gap-1 text-xs text-dark/50">
                    <MapPin size={12} /> {memory.location}
                  </div>
                </div>
                <p className="text-dark/70 font-script text-xl">{memory.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
