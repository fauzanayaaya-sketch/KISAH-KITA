import { motion } from 'framer-motion';
import { couplesData } from '../data/mockData';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background with soft gradient overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2000&auto=format&fit=crop" 
          alt="Background" 
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/80 via-cream/50 to-cream"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-burgundy font-medium tracking-widest uppercase text-sm mb-4"
        >
          {couplesData.fauzan.name} & {couplesData.partner.name}
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-dark mb-6"
        >
          Kisah Kecil Kita
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl text-dark/70 mb-10 font-sans max-w-2xl"
        >
          Dua insan, kenangan tak terhitung, dan banyak tempat yang masih menanti kita.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <a 
            href="#story" 
            className="inline-block bg-burgundy text-white px-8 py-4 rounded-full font-medium hover:bg-opacity-90 transition-all hover:scale-105 shadow-soft"
          >
            Jelajahi Kisah Kita ♡
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 font-script text-2xl md:text-3xl text-brown"
        >
          "Setiap kisah cinta itu indah, tapi kisah kita adalah favoritku."
        </motion.p>
      </div>
    </div>
  );
}
