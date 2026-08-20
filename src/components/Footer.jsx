import { Heart } from 'lucide-react';
import { couplesData } from '../data/mockData';

export default function Footer() {
  return (
    <footer className="bg-white py-12 border-t border-cream text-center">
      <div className="container mx-auto px-6">
        <Heart className="mx-auto text-dusty-pink mb-4 fill-current" size={24} />
        
        <h2 className="font-serif text-2xl text-dark mb-2">
          {couplesData.fauzan.name} & {couplesData.partner.name}
        </h2>
        
        <p className="font-script text-xl text-brown mb-6">
          Kisah kita masih terus ditulis.
        </p>
        
        <div className="flex justify-center gap-6 mb-8">
          <a href="#home" className="text-sm text-dark/60 hover:text-burgundy">Beranda</a>
          <a href="#story" className="text-sm text-dark/60 hover:text-burgundy">Cerita</a>
          <a href="#gallery" className="text-sm text-dark/60 hover:text-burgundy">Galeri</a>
        </div>
        
        <p className="text-xs text-dark/40 uppercase tracking-widest">
          Sejak {new Date(couplesData.startDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </footer>
  );
}
