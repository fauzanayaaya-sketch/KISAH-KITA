import { motion } from 'framer-motion';

const futurePlans = [
  { year: '2026', title: 'Perjalanan Besar Pertama', desc: 'Menjelajahi negara baru bersama.' },
  { year: '2027', title: 'Membangun Sesuatu', desc: 'Memulai proyek kecil kita sendiri.' },
  { year: '2028', title: 'Lebih Banyak Petualangan', desc: 'Mencentang daftar impian kita.' },
  { year: 'Masa Depan', title: 'Selamanya', desc: 'Menua bersama.' },
];

export default function FutureRoadmap() {
  return (
    <div className="py-24 bg-dark text-cream relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Hal yang Belum Kita Lakukan.</h2>
          <div className="w-24 h-1 bg-dusty-pink mx-auto rounded-full opacity-50"></div>
        </div>

        <div className="flex flex-col md:flex-row justify-between relative pl-4 md:pl-0">
          {/* Connecting Line Desktop */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 hidden md:block"></div>
          {/* Connecting Line Mobile */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/10 md:hidden"></div>

          {futurePlans.map((plan, i) => (
            <motion.div 
              key={plan.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-6 md:gap-4 mb-12 md:mb-0 z-10"
            >
              {/* Timeline Dot */}
              <div className="w-4 h-4 rounded-full bg-dusty-pink shadow-[0_0_15px_rgba(212,163,163,0.8)] z-10 flex-shrink-0 mt-2 md:mt-0 relative left-[2px] md:left-0 -translate-x-1/2 md:translate-x-0"></div>
              
              <div className="md:mt-4 w-full">
                <h3 className="font-script text-3xl text-gold mb-2">{plan.year}</h3>
                <h4 className="font-serif text-xl text-white mb-1">{plan.title}</h4>
                <p className="text-cream/60 text-sm max-w-[200px] md:mx-auto">{plan.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
