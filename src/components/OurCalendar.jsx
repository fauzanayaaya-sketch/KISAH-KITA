import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { id } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Heart, Camera, Plane, Gift, Star, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data for calendar
const calendarMemories = [
  { date: new Date(2026, 7, 17), type: 'anniversary', title: 'Hari Jadi Kita', story: 'Satu bulan indah lagi bersama.', location: 'Rumah', photo: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=400' },
  { date: new Date(2026, 7, 5), type: 'trip', title: 'Liburan Akhir Pekan', story: 'Menjelajahi perbukitan.', location: 'Bandung', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400' },
  { date: new Date(2026, 7, 20), type: 'memory', title: 'Nonton Film', story: 'Kita menonton film komedi konyol itu.', location: 'Bioskop', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400' }
];

const getIconForType = (type) => {
  switch (type) {
    case 'anniversary': return <Heart size={14} className="text-burgundy fill-current" />;
    case 'memory': return <Camera size={14} className="text-brown" />;
    case 'trip': return <Plane size={14} className="text-dusty-pink" />;
    case 'birthday': return <Gift size={14} className="text-gold" />;
    default: return <Star size={14} className="text-dark/50" />;
  }
};

export default function OurCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7)); // Aug 2026
  const [selectedMemory, setSelectedMemory] = useState(null);

  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate)
  });

  // Calculate days together
  const startDate = new Date(2025, 2, 12); // 12 March 2025
  const today = new Date();
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Kalender Kita</h2>
          <p className="text-brown font-medium">Hari ini menandai {diffDays} hari perjalanan kita.</p>
        </div>

        <div className="bg-cream/20 rounded-[2rem] p-6 md:p-10 border border-cream shadow-soft">
          {/* Calendar Header */}
          <div className="flex justify-between items-center mb-8">
            <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-2 hover:bg-white rounded-full transition-colors">
              <ChevronLeft className="text-dark/70" />
            </button>
            <h3 className="text-2xl font-serif font-bold text-dark uppercase tracking-widest">
              {format(currentDate, 'MMMM yyyy', { locale: id })}
            </h3>
            <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-2 hover:bg-white rounded-full transition-colors">
              <ChevronRight className="text-dark/70" />
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 md:gap-4 mb-4 text-center">
            {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => (
              <div key={day} className="text-xs font-bold text-dark/40 uppercase tracking-wider mb-2">
                {day}
              </div>
            ))}
            
            {/* Empty cells for start of month */}
            {Array.from({ length: startOfMonth(currentDate).getDay() }).map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square"></div>
            ))}

            {/* Days */}
            {daysInMonth.map((day, dayIdx) => {
              const memory = calendarMemories.find(m => isSameDay(m.date, day));
              const isToday = isSameDay(day, new Date());

              return (
                <div 
                  key={day.toString()}
                  onClick={() => memory && setSelectedMemory(memory)}
                  className={`
                    aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all
                    ${memory ? 'cursor-pointer hover:scale-105 hover:shadow-md bg-white border border-cream' : 'text-dark/60'}
                    ${isToday && !memory ? 'bg-dusty-pink/10 font-bold text-burgundy' : ''}
                  `}
                >
                  <span className={`text-lg ${memory ? 'font-bold text-dark mb-1' : ''}`}>
                    {format(day, 'd')}
                  </span>
                  {memory && (
                    <div className="mt-1">
                      {getIconForType(memory.type)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="flex items-center gap-2 text-sm text-dark/70"><Heart size={14} className="text-burgundy fill-current" /> Hari Jadian</div>
          <div className="flex items-center gap-2 text-sm text-dark/70"><Camera size={14} className="text-brown" /> Kenangan</div>
          <div className="flex items-center gap-2 text-sm text-dark/70"><Plane size={14} className="text-dusty-pink" /> Liburan</div>
        </div>
      </div>

      {/* Memory Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl"
            >
              <div className="relative h-64">
                <img src={selectedMemory.photo} alt={selectedMemory.title} className="w-full h-full object-cover" />
                <button 
                  onClick={() => setSelectedMemory(null)}
                  className="absolute top-4 right-4 p-2 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-colors"
                >
                  <X size={20} className="text-dark" />
                </button>
              </div>
              <div className="p-8 text-center">
                <span className="text-sm font-bold text-brown uppercase tracking-widest mb-2 block">
                  {format(selectedMemory.date, 'dd MMMM yyyy', { locale: id })}
                </span>
                <h3 className="text-2xl font-serif text-dark mb-2">{selectedMemory.title}</h3>
                <p className="text-dark/70 mb-4">{selectedMemory.story}</p>
                <div className="flex items-center justify-center gap-2 text-sm text-dark/50 bg-cream p-2 rounded-lg inline-flex">
                  <MapPin size={14} /> {selectedMemory.location}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
