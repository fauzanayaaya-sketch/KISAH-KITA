import { useState } from 'react';
import { CheckCircle2, Circle, Star, Heart } from 'lucide-react';
import { wishlistData } from '../data/mockData';

export default function OurWishlist() {
  const [items, setItems] = useState(wishlistData);

  const toggleStatus = (id) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'completed' ? 'want_to_do' : 'completed';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  const completedCount = items.filter(i => i.status === 'completed').length;
  const progress = Math.round((completedCount / items.length) * 100);

  const getStatusIcon = (status) => {
    if (status === 'completed') return <CheckCircle2 className="text-emerald-500" />;
    if (status === 'planning') return <Star className="text-gold" />;
    return <Circle className="text-dark/30" />;
  };

  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Hal yang Ingin Kita Lakukan Bersama.</h2>
          <p className="text-brown font-medium">"{progress}% dari impian kita terwujud."</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-cream rounded-full h-3 mb-12 overflow-hidden border border-cream/50">
          <div 
            className="bg-dusty-pink h-3 rounded-full transition-all duration-1000 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-white/30 blur-sm"></div>
          </div>
        </div>

        <div className="space-y-4">
          {items.map(item => (
            <div 
              key={item.id}
              onClick={() => toggleStatus(item.id)}
              className={`
                flex items-center gap-4 p-5 rounded-2xl cursor-pointer transition-all border
                ${item.status === 'completed' ? 'bg-cream/30 border-cream/50 opacity-70' : 'bg-white border-cream shadow-sm hover:shadow-md'}
              `}
            >
              <button className="flex-shrink-0 transition-transform hover:scale-110">
                {getStatusIcon(item.status)}
              </button>
              
              <div className="flex-1">
                <h4 className={`text-lg font-medium ${item.status === 'completed' ? 'text-dark/50 line-through' : 'text-dark'}`}>
                  {item.title}
                </h4>
              </div>

              {item.status === 'want_to_do' && (
                <Heart size={18} className="text-dusty-pink" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
