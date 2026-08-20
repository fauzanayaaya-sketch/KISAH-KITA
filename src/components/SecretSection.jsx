import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function SecretSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);

  return (
    <div className="py-32 bg-cream/30 text-center relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-sm font-bold text-dark/30 uppercase tracking-widest mb-8">Sesuatu yang Spesial ♡</h2>
        
        <motion.button
          onHoverStart={() => setHoverCount(prev => prev + 1)}
          onClick={() => setIsOpen(true)}
          animate={
            hoverCount > 0 
              ? { x: Math.sin(hoverCount) * 20, y: Math.cos(hoverCount) * 20 }
              : {}
          }
          className="bg-dark text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-burgundy transition-colors shadow-lg"
        >
          Jangan Klik Ini
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-dark/95 backdrop-blur-xl p-4"
          >
            <div className="relative max-w-lg text-center">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-dusty-pink transition-colors"
              >
                <X size={32} />
              </button>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="font-script text-6xl text-dusty-pink mb-6">Kejutan!</h3>
                <p className="text-white/80 text-lg leading-relaxed mb-8 font-serif">
                  Kamu tetap mengekliknya. Aku hanya ingin bilang aku mencintaimu lebih dari kata-kata. 
                  Terima kasih telah menjelajahi perjalanan kecil ini bersamaku.
                </p>
                
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-dusty-pink shadow-[0_0_30px_rgba(212,163,163,0.5)]">
                  <img 
                    src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=400" 
                    alt="Kita" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
