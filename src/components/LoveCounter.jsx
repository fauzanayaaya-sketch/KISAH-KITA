import { useState, useEffect } from 'react';
import { couplesData } from '../data/mockData';

export default function LoveCounter() {
  const [timeTogether, setTimeTogether] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = new Date(couplesData.startDate).getTime();

    const updateCounter = () => {
      const now = new Date().getTime();
      const difference = now - startDate;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeTogether({ days, hours, minutes, seconds });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-24 bg-white text-center">
      <div className="container mx-auto px-6">
        <p className="text-brown font-medium uppercase tracking-widest mb-6">Kita telah bersama selama</p>
        
        <h2 className="text-6xl md:text-8xl font-serif text-burgundy mb-8">
          {timeTogether.days} <span className="text-3xl md:text-4xl text-dark/50">HARI</span>
        </h2>
        
        <div className="flex justify-center items-center gap-4 md:gap-8 text-2xl md:text-4xl font-serif text-dark/80 mb-8">
          <div>
            <span className="text-dark font-bold">{timeTogether.hours}</span>
            <span className="text-sm block text-brown uppercase tracking-wider font-sans mt-1">Jam</span>
          </div>
          <span className="text-cream/50">:</span>
          <div>
            <span className="text-dark font-bold">{timeTogether.minutes}</span>
            <span className="text-sm block text-brown uppercase tracking-wider font-sans mt-1">Menit</span>
          </div>
          <span className="text-cream/50">:</span>
          <div>
            <span className="text-dark font-bold">{timeTogether.seconds}</span>
            <span className="text-sm block text-brown uppercase tracking-wider font-sans mt-1">Detik</span>
          </div>
        </div>

        <p className="font-script text-3xl text-brown mt-12">"Dan terus bertambah..."</p>
      </div>
    </div>
  );
}
