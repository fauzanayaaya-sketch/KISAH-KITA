import { Plane } from 'lucide-react';
import { motion } from 'framer-motion';

const bucketList = [
  { id: 1, name: 'Santorini', country: 'Yunani', priority: 'High', date: 'Musim Panas 2028', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=600', note: 'Rumah-rumah putih dan lautan biru.' },
  { id: 2, name: 'New York', country: 'Amerika Serikat', priority: 'Medium', date: 'Musim Dingin 2027', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600', note: 'Natal di NY.' },
  { id: 3, name: 'Maladewa', country: 'Maladewa', priority: 'High', date: 'Bulan Madu', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600', note: 'Hanya ada kita dan lautan.' },
];

export default function BucketList() {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Suatu Hari, Kita Akan Ke Sini.</h2>
          <p className="text-brown font-medium flex items-center justify-center gap-2">
            <Plane size={18} /> 0 / 12 destinasi dikunjungi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bucketList.map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-soft border border-cream group"
            >
              <div className="h-64 overflow-hidden relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-burgundy uppercase">
                  {item.date}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-dark mb-1">{item.name}</h3>
                <p className="text-sm font-bold text-dark/40 uppercase tracking-widest mb-4">{item.country}</p>
                <div className="bg-cream/30 p-4 rounded-xl border border-cream/50">
                  <p className="font-script text-xl text-brown">"{item.note}"</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
