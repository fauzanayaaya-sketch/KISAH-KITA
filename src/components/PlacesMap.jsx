import { useState } from 'react';
import { MapPin, Heart, Star, Plane, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { placesData } from '../data/mockData';

const locations = [
  { id: 1, name: 'Bali', country: 'Indonesia', top: '65%', left: '75%', status: 'dream', reason: 'Suatu hari, kita harus melihat sunset di sini berdua.', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400' },
  { id: 2, name: 'Kyoto', country: 'Jepang', top: '35%', left: '82%', status: 'must_visit', reason: 'Untuk melihat bunga sakura mekar.', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400' },
  { id: 3, name: 'Paris', country: 'Prancis', top: '30%', left: '48%', status: 'dream', reason: 'Karena ini adalah kota cinta.', image: 'https://images.unsplash.com/photo-1502602898657-3e9076006159?q=80&w=400' },
  { id: 4, name: 'Pegunungan Alpen', country: 'Swiss', top: '28%', left: '50%', status: 'planned', reason: 'Bermain ski dan minum cokelat panas.', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=400' },
];

const getStatusColor = (status) => {
  switch(status) {
    case 'dream': return 'text-dusty-pink';
    case 'must_visit': return 'text-gold';
    case 'planned': return 'text-burgundy';
    case 'visited': return 'text-emerald-500';
    default: return 'text-brown';
  }
};

const getStatusIcon = (status) => {
  switch(status) {
    case 'dream': return <Heart size={14} className="fill-current" />;
    case 'must_visit': return <Star size={14} className="fill-current" />;
    case 'planned': return <Plane size={14} className="fill-current" />;
    case 'visited': return <Check size={14} />;
    default: return null;
  }
};

export default function PlacesMap() {
  const [selectedLocation, setSelectedLocation] = useState(null);

  const translateStatus = (status) => {
    switch(status) {
      case 'dream': return 'Impian';
      case 'must_visit': return 'Wajib Dikunjungi';
      case 'planned': return 'Direncanakan';
      case 'visited': return 'Telah Dikunjungi';
      default: return status;
    }
  }

  return (
    <div className="py-24 bg-cream/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Tempat yang Kita Impikan.</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Map Area */}
          <div className="lg:w-2/3 bg-white p-4 rounded-3xl shadow-soft border border-cream relative overflow-hidden">
            <div className="aspect-[4/3] bg-blue-50/50 rounded-2xl relative">
              {/* Fake World Map SVG Pattern */}
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#A87C7C 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              <img src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg" alt="World Map" className="w-full h-full object-contain opacity-30" />
              
              {locations.map(loc => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc)}
                  className={`absolute -translate-x-1/2 -translate-y-full hover:scale-125 transition-transform ${getStatusColor(loc.status)}`}
                  style={{ top: loc.top, left: loc.left }}
                >
                  <MapPin size={32} className={selectedLocation?.id === loc.id ? 'fill-current text-burgundy' : 'fill-white'} />
                </button>
              ))}
            </div>
          </div>

          {/* List/Details Area */}
          <div className="lg:w-1/3">
            <AnimatePresence mode="wait">
              {selectedLocation ? (
                <motion.div
                  key={selectedLocation.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-soft border border-cream h-full flex flex-col"
                >
                  <div className="h-48 relative">
                    <img src={selectedLocation.image} alt={selectedLocation.name} className="w-full h-full object-cover" />
                    <button onClick={() => setSelectedLocation(null)} className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-dark hover:bg-white">
                      X
                    </button>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 bg-cream ${getStatusColor(selectedLocation.status)}`}>
                        {getStatusIcon(selectedLocation.status)} {translateStatus(selectedLocation.status)}
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif text-dark mb-1">{selectedLocation.name}</h3>
                    <p className="text-brown font-medium mb-4">{selectedLocation.country}</p>
                    <p className="text-dark/70 bg-cream/30 p-4 rounded-xl italic border border-cream flex-1">
                      "{selectedLocation.reason}"
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white rounded-3xl p-6 shadow-soft border border-cream h-full">
                  <h3 className="font-serif text-2xl text-dark mb-6 border-b border-cream pb-4">Tujuan Kita</h3>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto hide-scrollbar">
                    {locations.map(loc => (
                      <div 
                        key={loc.id} 
                        onClick={() => setSelectedLocation(loc)}
                        className="flex items-center gap-4 p-3 hover:bg-cream/50 rounded-xl cursor-pointer transition-colors"
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-cream ${getStatusColor(loc.status)}`}>
                          {getStatusIcon(loc.status)}
                        </div>
                        <div>
                          <h4 className="font-medium text-dark">{loc.name}</h4>
                          <p className="text-xs text-dark/50">{loc.country}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
