import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plane, Utensils, Film, Map, Moon } from 'lucide-react';
import EditableText from './EditableText';
import ImageUploader from './ImageUploader';
import { couplesData } from '../data/mockData';
import { useAdmin } from '../context/AdminContext';

const ProfileCard = ({ prefix, defaultData, isLeft }) => {
  const { editMode, siteData, updateData } = useAdmin();
  const [isEditingImage, setIsEditingImage] = useState(false);
  
  const currentAvatar = siteData.bio?.[`${prefix}_avatarUrl`] || defaultData.avatarUrl;

  return (
    <motion.div 
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-[2rem] shadow-soft border border-cream flex-1 relative group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-cream rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110"></div>
      
      <div className="flex flex-col items-center text-center mb-8">
        
        {/* Photo Container */}
        <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg mb-4 relative overflow-hidden">
          <img src={currentAvatar} alt="Profile" className="w-full h-full object-cover" />
        </div>
        
        {/* EXPLICIT EDIT BUTTON */}
        {editMode && (
          <button 
            onClick={() => setIsEditingImage(true)}
            className="mb-4 bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold py-2 px-6 rounded-full shadow-md transition-colors"
          >
            Ubah Foto Profil
          </button>
        )}

        {/* The Modal */}
        {editMode && isEditingImage && (
          <ImageUploader 
            currentUrl={currentAvatar} 
            onUploadSuccess={(url) => { updateData('bio', `${prefix}_avatarUrl`, url); setIsEditingImage(false); }} 
            onClose={() => setIsEditingImage(false)}
          />
        )}

        <EditableText as="h3" section="bio" dbKey={`${prefix}_name`} defaultText={defaultData.name} className="text-3xl font-serif text-dark block mt-2" />
        <EditableText as="p" section="bio" dbKey={`${prefix}_nickname`} defaultText={defaultData.nickname} className="text-sm text-brown font-medium uppercase tracking-widest block" />
      </div>

      <div className="space-y-4">
        <div className="flex justify-between border-b border-cream pb-2">
          <span className="text-dark/50 text-sm">Ulang Tahun</span>
          <EditableText as="span" section="bio" dbKey={`${prefix}_birthday`} defaultText={defaultData.birthday} className="font-medium text-dark" />
        </div>
        <div className="flex justify-between border-b border-cream pb-2">
          <span className="text-dark/50 text-sm">Makanan Favorit</span>
          <EditableText as="span" section="bio" dbKey={`${prefix}_favoriteFood`} defaultText={defaultData.favoriteFood} className="font-medium text-dark" />
        </div>
        <div className="flex justify-between border-b border-cream pb-2">
          <span className="text-dark/50 text-sm">Tempat Favorit</span>
          <EditableText as="span" section="bio" dbKey={`${prefix}_favoritePlace`} defaultText={defaultData.favoritePlace} className="font-medium text-dark" />
        </div>
        <div className="flex justify-between border-b border-cream pb-2">
          <span className="text-dark/50 text-sm">Hobi</span>
          <EditableText as="span" section="bio" dbKey={`${prefix}_hobby`} defaultText={defaultData.hobby} className="font-medium text-dark" />
        </div>
      </div>

      <div className="mt-8 bg-cream/50 p-4 rounded-xl">
        <p className="text-xs text-dark/50 mb-1 uppercase tracking-wider">Hal yang aku sukai darimu</p>
        <EditableText as="p" section="bio" dbKey={`${prefix}_thingsLoved`} defaultText={defaultData.thingsLoved} className="font-script text-xl text-burgundy block" multiline />
      </div>
    </motion.div>
  );
};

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
          <EditableText as="h2" section="bio" dbKey="main_title" defaultText="Dua Orang Berbeda, Satu Kisah." className="text-4xl md:text-5xl font-serif text-dark mb-4 block" />
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-center relative mb-20">
          <ProfileCard prefix="fauzan" defaultData={couplesData.fauzan} isLeft={true} />
          
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex w-16 h-16 bg-white rounded-full items-center justify-center shadow-lg border border-cream">
            <Heart className="text-dusty-pink fill-current" size={28} />
          </div>

          <ProfileCard prefix="partner" defaultData={couplesData.partner} isLeft={false} />
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <EditableText as="h3" section="bio" dbKey="compat_title" defaultText="Kecocokan Kita" className="text-2xl font-serif text-dark mb-8 block" />
          <div className="flex flex-wrap justify-center gap-4">
            {compatibilities.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-cream flex items-center gap-3">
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
