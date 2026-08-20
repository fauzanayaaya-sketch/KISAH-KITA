import { motion } from 'framer-motion';
import { milestonesData } from '../data/mockData';
import { Heart, Coffee, Star, MapPin } from 'lucide-react';

const icons = {
  Heart: Heart,
  Coffee: Coffee,
  Star: Star,
  MapPin: MapPin,
};

export default function OurStory() {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Bagaimana Kisah Kita Dimulai</h2>
          <div className="w-24 h-1 bg-dusty-pink mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-cream md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {milestonesData.map((item, index) => {
              const Icon = icons[item.icon] || Heart;
              const isEven = index % 2 === 0;

              return (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row gap-8 items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-white border-4 border-dusty-pink rounded-full flex items-center justify-center md:-translate-x-1/2 -translate-x-4 z-10">
                    <Icon size={12} className="text-burgundy" />
                  </div>

                  {/* Content */}
                  <div className={`ml-10 md:ml-0 md:w-1/2 flex flex-col ${isEven ? 'md:items-start md:pl-12' : 'md:items-end md:pr-12 text-left md:text-right'}`}>
                    <span className="text-sm font-bold text-brown uppercase tracking-wider mb-2">
                      {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <h3 className="text-2xl font-serif text-dark mb-3">{item.title}</h3>
                    <p className="text-dark/70 bg-cream/30 p-4 rounded-2xl border border-cream shadow-sm mb-4">
                      {item.description}
                    </p>
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full max-w-sm h-48 object-cover rounded-2xl shadow-soft"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
