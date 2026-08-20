import { Heart } from 'lucide-react';
import { couplesData } from '../data/mockData';
import { useAdmin } from '../context/AdminContext';
import EditableText from './EditableText';

export default function Footer() {
  const { siteData } = useAdmin();

  // Sync with Hero names
  const boyName = siteData.hero?.boyName || couplesData.fauzan.name;
  const girlName = siteData.hero?.girlName || couplesData.partner.name;

  // Sync with LoveCounter/Calendar start date
  const startDateStr = siteData.loveCounter?.startDate || siteData.calendarInfo?.startDate || couplesData.startDate;
  
  // Safe date formatting
  let formattedDate = 'Tanggal tidak valid';
  try {
    const date = new Date(startDateStr);
    if (!isNaN(date.getTime())) {
      formattedDate = date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    }
  } catch (e) {
    // fallback
  }

  return (
    <footer className="bg-white py-12 border-t border-cream text-center relative z-10">
      <div className="container mx-auto px-6">
        <Heart className="mx-auto text-dusty-pink mb-4 fill-current" size={24} />
        
        <h2 className="font-serif text-2xl text-dark mb-2">
          {boyName} & {girlName}
        </h2>
        
        <div className="flex justify-center mb-6">
          <EditableText 
            as="p" 
            section="footer" 
            dbKey="quote" 
            defaultText="Kisah kita masih terus ditulis." 
            className="font-script text-xl text-brown inline-block" 
          />
        </div>
        
        <div className="flex justify-center gap-6 mb-8">
          <a href="#home" className="text-sm text-dark/60 hover:text-burgundy transition-colors">Beranda</a>
          <a href="#story" className="text-sm text-dark/60 hover:text-burgundy transition-colors">Cerita</a>
          <a href="#gallery" className="text-sm text-dark/60 hover:text-burgundy transition-colors">Galeri</a>
        </div>
        
        <p className="text-xs text-dark/40 uppercase tracking-widest">
          Sejak {formattedDate}
        </p>
      </div>
    </footer>
  );
}
