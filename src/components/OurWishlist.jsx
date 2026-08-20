import { useState } from 'react';
import { CheckCircle2, Circle, Star, Heart, Plus, Trash2 } from 'lucide-react';
import { wishlistData as defaultWishlist } from '../data/mockData';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';

export default function OurWishlist() {
  const { editMode, siteData, updateArrayData } = useAdmin();
  
  const items = siteData.wishlist || defaultWishlist;

  const toggleStatus = (id) => {
    if (!editMode) return; // PUBLIC VISITORS CANNOT CHANGE STATUS
    
    const updated = items.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'completed' ? 'want_to_do' : 'completed';
        return { ...item, status: nextStatus };
      }
      return item;
    });
    updateArrayData('wishlist', updated);
  };

  const updateTitle = (id, newTitle) => {
    const updated = items.map(item => item.id === id ? { ...item, title: newTitle } : item);
    updateArrayData('wishlist', updated);
  };

  const deleteItem = (e, id) => {
    e.stopPropagation(); // Prevent toggling status
    if(confirm('Hapus impian ini?')) {
      updateArrayData('wishlist', items.filter(item => item.id !== id));
    }
  };

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      title: 'Impian baru...',
      status: 'want_to_do'
    };
    updateArrayData('wishlist', [...items, newItem]);
  };

  const completedCount = items.filter(i => i.status === 'completed').length;
  const progress = items.length === 0 ? 0 : Math.round((completedCount / items.length) * 100);

  const getStatusIcon = (status) => {
    if (status === 'completed') return <CheckCircle2 className="text-emerald-500" />;
    if (status === 'planning') return <Star className="text-gold" />;
    return <Circle className="text-dark/30" />;
  };

  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12 relative">
          <EditableText as="h2" section="wishlist_section" dbKey="title" defaultText="Hal yang Ingin Kita Lakukan Bersama." className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
          <p className="text-brown font-medium">"{progress}% dari impian kita terwujud."</p>

          {editMode && (
            <button 
              onClick={addItem}
              className="mt-6 mx-auto bg-pink-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-pink-600 transition-all flex items-center gap-2 text-sm"
            >
              <Plus size={16} /> Tambah Keinginan Baru
            </button>
          )}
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
                flex items-center gap-4 p-5 rounded-2xl transition-all border relative
                ${editMode ? 'cursor-pointer hover:border-pink-300' : 'cursor-default'}
                ${item.status === 'completed' ? 'bg-cream/30 border-cream/50 opacity-70' : 'bg-white border-cream shadow-sm hover:shadow-md'}
              `}
            >
              <button className={`flex-shrink-0 transition-transform ${editMode ? 'hover:scale-110' : ''}`}>
                {getStatusIcon(item.status)}
              </button>
              
              <div className="flex-1">
                {editMode ? (
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateTitle(item.id, e.target.value)}
                    onClick={(e) => e.stopPropagation()} // Prevent toggling status when typing
                    className={`text-lg font-medium bg-transparent outline-none border-b border-pink-200 w-full ${item.status === 'completed' ? 'text-dark/50 line-through' : 'text-dark'}`}
                    placeholder="Apa yang ingin dilakukan?"
                  />
                ) : (
                  <h4 className={`text-lg font-medium ${item.status === 'completed' ? 'text-dark/50 line-through' : 'text-dark'}`}>
                    {item.title}
                  </h4>
                )}
              </div>

              {item.status === 'want_to_do' && !editMode && (
                <Heart size={18} className="text-dusty-pink" />
              )}

              {editMode && (
                <button onClick={(e) => deleteItem(e, item.id)} className="text-red-400 hover:text-red-600 p-2">
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
