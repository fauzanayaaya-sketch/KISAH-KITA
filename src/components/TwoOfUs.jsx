import { motion } from 'framer-motion';
import { couplesData } from '../data/mockData';
import { Heart, Plane, Utensils, Film, Map, Moon } from 'lucide-react';

const ProfileCard = ({ profile, isLeft }) => (
  <motion.div 
    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="bg-white p-8 rounded-[2rem] shadow-soft border border-cream flex-1 relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-cream rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110"></div>
    
    <div className="flex flex-col items-center text-center mb-8">
      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
        <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-3xl font-serif text-dark">{profile.name}</h3>
      <p className="text-sm text-brown font-medium uppercase tracking-widest">{profile.nickname}</p>
    </div>

    <div className="space-y-4">
      <div className="flex justify-between border-b border-cream pb-2">
        <span className="text-dark/50 text-sm">Ulang Tahun</span>
        <span className="font-medium text-dark">{profile.birthday}</span>
      </div>
      <div className="flex justify-between border-b border-cream pb-2">
        <span className="text-dark/50 text-sm">Makanan Favorit</span>
        <span className="font-medium text-dark">{profile.favoriteFood}</span>
      </div>
      <div className="flex justify-between border-b border-cream pb-2">
        <span className="text-dark/50 text-sm">Tempat Favorit</span>
        <span className="font-medium text-dark">{profile.favoritePlace}</span>
      </div>
      <div className="flex justify-between border-b border-cream pb-2">
        <span className="text-dark/50 text-sm">Hobi</span>
        <span className="font-medium text-dark">{profile.hobby}</span>
      </div>
    </div>

    <div className="mt-8 bg-cream/50 p-4 rounded-xl">
      <p className="text-xs text-dark/50 mb-1 uppercase tracking-wider">Hal yang aku sukai darimu</p>
      <p className="font-script text-xl text-burgundy">"{profile.thingsLoved}"</p>
    </div>
  </motion.div>
);

export default function TwoOfUs() {
  const compatibilities = [
    { icon: Plane, label: "Teman Jalan-jalan" },
    { icon: Utensils, label: "Teman Makan" },
    { icon: Film, label: "Teman Nonton" },
    { icon: Map, label: "Teman Petualang" },
    { icon: Moon, label: "Teman Ngobrol Malam" },
  ];

  return (
    <div className="py-24 bg-cream/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Dua Orang Berbeda, Satu Kisah.</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-center relative mb-20">
          <ProfileCard profile={couplesData.fauzan} isLeft={true} />
          
          {/* Center Heart */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex w-16 h-16 bg-white rounded-full items-center justify-center shadow-lg border border-cream">
            <Heart className="text-dusty-pink fill-current" size={28} />
          </div>

          <ProfileCard profile={couplesData.partner} isLeft={false} />
        </div>

        {/* Compatibility Section */}
        <div className="text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-serif text-dark mb-8">Kecocokan Kita</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {compatibilities.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-cream flex items-center gap-3"
                >
                  <Icon size={20} className="text-brown" />
                  <span className="font-medium text-dark/80">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
