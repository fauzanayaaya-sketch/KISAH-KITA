import { useState, useRef } from 'react';
import { MapPin, Heart, Star, Plane, Check, X, Trash2, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';

const defaultLocations = [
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
  const { editMode, siteData, updateArrayData } = useAdmin();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [editingImageId, setEditingImageId] = useState(null);
  const mapRef = useRef(null);

  const locations = siteData.placesMap || defaultLocations;

  const translateStatus = (status) => {
    switch(status) {
      case 'dream': return 'Impian';
      case 'must_visit': return 'Wajib Dikunjungi';
      case 'planned': return 'Direncanakan';
      case 'visited': return 'Telah Dikunjungi';
      default: return status;
    }
  }

  const handleUpdate = (id, field, value) => {
    const updated = locations.map(item => item.id === id ? { ...item, [field]: value } : item);
    updateArrayData('placesMap', updated);
    
    // Update local state if currently selected
    if (selectedLocation && selectedLocation.id === id) {
      setSelectedLocation({ ...selectedLocation, [field]: value });
    }
  };

  const handleDelete = (id) => {
    if(confirm('Hapus pin lokasi ini dari peta?')) {
      updateArrayData('placesMap', locations.filter(item => item.id !== id));
      if (selectedLocation && selectedLocation.id === id) {
        setSelectedLocation(null);
      }
    }
  };

  const handleMapClick = (e) => {
    if (!editMode || !mapRef.current) return;
    
    // Check if we clicked on an existing pin (don't add a new one if we did)
    if (e.target.closest('.map-pin-btn')) return;

    const rect = mapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const leftPercent = ((x / rect.width) * 100).toFixed(2) + '%';
    const topPercent = ((y / rect.height) * 100).toFixed(2) + '%';

    const newPin = {
      id: Date.now(),
      name: 'Lokasi Baru',
      country: 'Negara',
      top: topPercent,
      left: leftPercent,
      status: 'dream',
      reason: 'Tulis impianmu tentang tempat ini...',
      image: 'https://images.unsplash.com/photo-1488646953014-c8c22780eec9?q=80&w=400'
    };

    updateArrayData('placesMap', [...locations, newPin]);
    setSelectedLocation(newPin); // Auto select the newly created pin
  };

  return (
    <div className="py-24 bg-cream/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <EditableText as="h2" section="placesMap" dbKey="title" defaultText="Jejak Peta Kita." className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
          {editMode && (
            <p className="text-pink-500 font-bold bg-pink-100 inline-block px-4 py-1 rounded-full shadow-sm">
              Klik di mana saja pada peta untuk menaruh PIN baru!
            </p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Map Area */}
          <div className="lg:w-2/3 bg-white p-4 rounded-3xl shadow-soft border border-cream relative overflow-hidden">
            <div 
              ref={mapRef}
              onClick={handleMapClick}
              className={`aspect-[4/3] bg-blue-50/50 rounded-2xl relative ${editMode ? 'cursor-crosshair' : ''}`}
            >
              {/* Fake World Map SVG Pattern */}
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#A87C7C 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              <img src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg" alt="World Map" className="w-full h-full object-contain opacity-30 pointer-events-none" />
              
              {locations.map(loc => (
                <button
                  key={loc.id}
                  onClick={(e) => { e.stopPropagation(); setSelectedLocation(loc); }}
                  className={`map-pin-btn absolute -translate-x-1/2 -translate-y-full transition-transform ${selectedLocation?.id === loc.id ? 'scale-125 z-20' : 'hover:scale-125 z-10'} ${getStatusColor(loc.status)}`}
                  style={{ top: loc.top, left: loc.left }}
                >
                  <MapPin size={32} className={selectedLocation?.id === loc.id ? 'fill-current text-burgundy drop-shadow-md' : 'fill-white drop-shadow-sm'} />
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
                  <div className="h-48 relative group">
                    <img src={selectedLocation.image} alt={selectedLocation.name} className="w-full h-full object-cover" />
                    
                    {editMode && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <button onClick={() => setEditingImageId(selectedLocation.id)} className="bg-pink-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2">
                          <ImageIcon size={16} /> Ubah Foto
                        </button>
                      </div>
                    )}

                    <button onClick={() => setSelectedLocation(null)} className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-dark hover:bg-white z-20">
                      <X size={20} />
                    </button>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col relative">
                    {editMode && (
                      <button onClick={() => handleDelete(selectedLocation.id)} className="absolute top-6 right-6 text-red-400 hover:text-red-600">
                        <Trash2 size={20} />
                      </button>
                    )}

                    <div className="flex items-center gap-2 mb-2">
                      {editMode ? (
                        <select 
                          value={selectedLocation.status}
                          onChange={(e) => handleUpdate(selectedLocation.id, 'status', e.target.value)}
                          className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider outline-none border border-current bg-cream ${getStatusColor(selectedLocation.status)}`}
                        >
                          <option value="dream">Impian</option>
                          <option value="must_visit">Wajib Dikunjungi</option>
                          <option value="planned">Direncanakan</option>
                          <option value="visited">Telah Dikunjungi</option>
                        </select>
                      ) : (
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 bg-cream ${getStatusColor(selectedLocation.status)}`}>
                          {getStatusIcon(selectedLocation.status)} {translateStatus(selectedLocation.status)}
                        </span>
                      )}
                    </div>
                    
                    {editMode ? (
                      <input 
                        type="text" 
                        value={selectedLocation.name}
                        onChange={(e) => handleUpdate(selectedLocation.id, 'name', e.target.value)}
                        className="text-3xl font-serif text-dark mb-1 bg-transparent border-b border-pink-200 outline-none w-full pr-8"
                      />
                    ) : (
                      <h3 className="text-3xl font-serif text-dark mb-1 pr-8">{selectedLocation.name}</h3>
                    )}
                    
                    {editMode ? (
                      <input 
                        type="text" 
                        value={selectedLocation.country}
                        onChange={(e) => handleUpdate(selectedLocation.id, 'country', e.target.value)}
                        className="text-brown font-medium mb-4 bg-transparent border-b border-pink-200 outline-none w-full"
                      />
                    ) : (
                      <p className="text-brown font-medium mb-4">{selectedLocation.country}</p>
                    )}
                    
                    {editMode ? (
                      <textarea 
                        value={selectedLocation.reason}
                        onChange={(e) => handleUpdate(selectedLocation.id, 'reason', e.target.value)}
                        className="text-dark/70 bg-cream/30 p-4 rounded-xl italic border border-pink-300 flex-1 outline-none w-full min-h-[100px]"
                      />
                    ) : (
                      <p className="text-dark/70 bg-cream/30 p-4 rounded-xl italic border border-cream flex-1">
                        "{selectedLocation.reason}"
                      </p>
                    )}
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
                    {locations.length === 0 && (
                      <p className="text-center text-dark/50 italic py-8">Belum ada pin. Klik peta untuk menambah!</p>
                    )}
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Modal for Image Upload */}
        {editMode && editingImageId && (
          <ImageUploader 
            currentUrl={locations.find(m => m.id === editingImageId)?.image || ''} 
            onUploadSuccess={(url) => { handleUpdate(editingImageId, 'image', url); setEditingImageId(null); }} 
            onClose={() => setEditingImageId(null)}
          />
        )}
      </div>
    </div>
  );
}
