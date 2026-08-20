import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { couplesData } from '../data/mockData';

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-cream/10 pattern-dots opacity-20"></div>

      <div className="container mx-auto px-6 max-w-3xl relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-dark mb-16">Surat Untukmu</h2>

        {!isOpen ? (
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            className="cursor-pointer inline-block relative"
            onClick={() => setIsOpen(true)}
          >
            <div className="bg-dusty-pink/20 w-64 h-48 rounded-md relative flex items-center justify-center border-2 border-dusty-pink/30 shadow-lg">
              {/* Envelope flap */}
              <div className="absolute top-0 left-0 w-0 h-0 border-l-[128px] border-r-[128px] border-t-[96px] border-l-transparent border-r-transparent border-t-dusty-pink/40 z-10"></div>
              
              <div className="flex flex-col items-center gap-2 z-20 text-burgundy">
                <Heart className="fill-current animate-pulse" size={32} />
                <span className="font-serif font-medium">Buka Surat</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="bg-cream/30 p-6 md:p-12 rounded-[2rem] border border-cream shadow-xl text-left relative"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white p-3 rounded-full shadow-md border border-cream">
                <Mail className="text-dusty-pink" />
              </div>

              <div className="font-serif text-dark/80 leading-relaxed space-y-6 text-lg mt-4">
                <p>{couplesData.partner.name} tersayang,</p>
                <p>
                  Saat aku duduk untuk menulis ini, aku tidak bisa menahan diri untuk tidak melihat kembali semua momen luar biasa yang telah kita lalui bersama.
                  Setiap tawa, setiap perjalanan, setiap momen tenang bersama telah menjadi bagian berharga dalam hidupku.
                </p>
                <p>
                  Kamu adalah orang pertama yang ingin aku beri tahu kabar baik, dan satu-satunya orang yang ingin aku berada di sisiku saat segalanya menjadi sulit.
                  Terima kasih telah menjadi pasanganku, sahabat terbaikku, dan petualangan terhebatku.
                </p>
                <p>
                  Masih banyak tempat yang ingin aku kunjungi bersamamu, begitu banyak hal yang ingin aku alami bersama.
                  Ruang digital kecil ini hanyalah sekilas dari perjalanan indah kita, dan aku tidak sabar untuk mengisi halaman-halaman berikutnya.
                </p>
                <p className="pt-8 font-script text-3xl text-burgundy">
                  Selamanya milikmu,
                </p>
                <p className="font-serif font-bold text-dark">
                  — {couplesData.fauzan.name} ♡
                </p>
              </div>

              <div className="mt-12 text-center">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-dark/50 hover:text-burgundy transition-colors underline underline-offset-4 font-medium"
                >
                  Tutup Surat
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
