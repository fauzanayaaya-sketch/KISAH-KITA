import { useState, useEffect } from 'react';
import { couplesData } from '../data/mockData';
import { useAdmin } from '../context/AdminContext';

export default function LoveCounter() {
  const { editMode, siteData, updateData } = useAdmin();
  const [timeTogether, setTimeTogether] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Get start date from DB or fallback
  const startDateStr = siteData.loveCounter?.startDate || couplesData.startDate;

  useEffect(() => {
    const updateCounter = () => {
      const startDate = new Date(startDateStr).getTime();
      const now = new Date().getTime();
      const difference = now - startDate;

      if (difference < 0) {
        setTimeTogether({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeTogether({ days, hours, minutes, seconds });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, [startDateStr]);

  return (
    <div className="py-24 bg-white text-center">
      <div className="container mx-auto px-6">
        <p className="text-brown font-medium uppercase tracking-widest mb-6">Kita telah bersama selama</p>
        
        {editMode && (
          <div className="mb-10 bg-cream/20 p-4 rounded-xl border border-pink-200 inline-block shadow-sm">
            <p className="text-sm font-bold text-pink-600 mb-2">Ubah Tanggal Jadian / Pernikahan</p>
            <input 
              type="datetime-local" 
              value={new Date(new Date(startDateStr).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)} 
              onChange={(e) => updateData('loveCounter', 'startDate', new Date(e.target.value).toISOString())}
              className="bg-white border border-pink-300 rounded p-2 text-dark font-sans shadow-sm outline-none w-full"
            />
          </div>
        )}

        <h2 className="text-6xl md:text-8xl font-serif text-burgundy mb-8">
          {timeTogether.days} <span className="text-3xl md:text-4xl text-dark/50">HARI</span>
        </h2>
        
        <div className="flex justify-center items-center gap-4 md:gap-8 text-2xl md:text-4xl font-serif text-dark/80 mb-8">
          <div>
            <span className="text-dark font-bold">{timeTogether.hours.toString().padStart(2, '0')}</span>
            <span className="text-sm block text-brown uppercase tracking-wider font-sans mt-1">Jam</span>
          </div>
          <span className="text-cream/50">:</span>
          <div>
            <span className="text-dark font-bold">{timeTogether.minutes.toString().padStart(2, '0')}</span>
            <span className="text-sm block text-brown uppercase tracking-wider font-sans mt-1">Menit</span>
          </div>
          <span className="text-cream/50">:</span>
          <div>
            <span className="text-dark font-bold">{timeTogether.seconds.toString().padStart(2, '0')}</span>
            <span className="text-sm block text-brown uppercase tracking-wider font-sans mt-1">Detik</span>
          </div>
        </div>

        <p className="font-script text-3xl text-brown mt-12">"Dan terus bertambah..."</p>
      </div>
    </div>
  );
}
