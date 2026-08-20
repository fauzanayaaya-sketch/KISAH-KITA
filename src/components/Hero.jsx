import { useState } from 'react';
import { motion } from 'framer-motion';
import { couplesData } from '../data/mockData';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';
import { useAdmin } from '../context/AdminContext';
import { Image as ImageIcon } from 'lucide-react';

export default function Hero() {
  const { editMode, siteData, updateData } = useAdmin();
  const [isEditingBg, setIsEditingBg] = useState(false);

  const currentBg = siteData.hero?.backgroundUrl || "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2000&auto=format&fit=crop";
  const boyName = siteData.hero?.boyName || couplesData.fauzan.name;
  const girlName = siteData.hero?.girlName || couplesData.partner.name;

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 overflow-hidden group">
        <img 
          src={currentBg} 
          alt="Background" 
          className="w-full h-full object-cover object-center opacity-30 transition-opacity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/80 via-cream/50 to-cream"></div>

        {/* Edit Button for Background */}
        {editMode && (
          <div className="absolute top-24 right-6 z-50">
            <button 
              onClick={() => setIsEditingBg(true)}
              className="bg-white/90 backdrop-blur text-pink-600 px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2 hover:bg-white hover:scale-105 transition-all border border-pink-200"
            >
              <ImageIcon size={16} /> Ubah Background
            </button>
          </div>
        )}
      </div>

      {/* The Modal */}
      {editMode && isEditingBg && (
        <ImageUploader 
          currentUrl={currentBg} 
          onUploadSuccess={(url) => { updateData('hero', 'backgroundUrl', url); setIsEditingBg(false); }} 
          onClose={() => setIsEditingBg(false)}
        />
      )}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-burgundy font-medium tracking-widest uppercase text-sm mb-4 flex items-center justify-center gap-2"
        >
          {editMode ? (
            <input 
              type="text" 
              value={boyName} 
              onChange={(e) => updateData('hero', 'boyName', e.target.value)} 
              className="bg-transparent border-b border-pink-300 outline-none w-24 text-right text-pink-600 font-bold"
            />
          ) : (
            <span>{boyName}</span>
          )}
          
          <span className="mx-2">&</span>
          
          {editMode ? (
            <input 
              type="text" 
              value={girlName} 
              onChange={(e) => updateData('hero', 'girlName', e.target.value)} 
              className="bg-transparent border-b border-pink-300 outline-none w-24 text-left text-pink-600 font-bold"
            />
          ) : (
            <span>{girlName}</span>
          )}
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          <EditableText 
            as="h1" 
            section="hero" 
            dbKey="title" 
            defaultText="Kisah Kecil Kita" 
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-dark mb-6 block"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}>
          <EditableText 
            as="p" 
            section="hero" 
            dbKey="paragraph1" 
            defaultText="Dua insan, kenangan tak terhitung, dan banyak tempat yang masih menanti kita." 
            className="text-lg md:text-xl text-dark/70 mb-10 font-sans max-w-2xl block mx-auto"
            multiline
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }}>
          <a href="#story" className="inline-block bg-burgundy text-white px-8 py-4 rounded-full font-medium hover:bg-opacity-90 transition-all hover:scale-105 shadow-soft">
            Jelajahi Kisah Kita 🤍
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }}>
          <EditableText 
            as="p" 
            section="hero" 
            dbKey="paragraph2" 
            defaultText='"Setiap kisah cinta itu indah, tapi kisah kita adalah favoritku."' 
            className="mt-16 font-script text-2xl md:text-3xl text-brown block mx-auto"
            multiline
          />
        </motion.div>
      </div>
    </div>
  );
}
