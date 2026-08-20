import { useState, useEffect, useRef } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Pencil, Image as ImageIcon } from 'lucide-react';
import ImageUploader from './ImageUploader';

export default function EditableText({ section, dbKey, defaultText, type = 'text', as = 'span', className, multiline = false, alt = "Image" }) {
  const { editMode, siteData, updateData } = useAdmin();
  const [isEditing, setIsEditing] = useState(false);
  
  const currentText = siteData[section]?.[dbKey] || defaultText;
  const [localText, setLocalText] = useState(currentText);

  useEffect(() => {
    setLocalText(currentText);
  }, [currentText]);

  const handleBlur = () => {
    setIsEditing(false);
    if (localText !== currentText) {
      updateData(section, dbKey, localText);
    }
  };

  if (!editMode) {
    if (type === 'image') return <img src={currentText} alt={alt} className={className} />;
    const Tag = as;
    return <Tag className={className}>{currentText}</Tag>;
  }

  if (isEditing) {
    if (multiline) {
      return (
        <textarea autoFocus value={localText} onChange={(e) => setLocalText(e.target.value)} onBlur={handleBlur} className={`w-full p-2 border-2 border-pink-400 bg-white text-gray-800 rounded-md shadow-inner outline-none ${className}`} rows={5} />
      );
    }
    return (
      <input autoFocus type="text" value={localText} onChange={(e) => setLocalText(e.target.value)} onBlur={handleBlur} className={`w-full p-1 border-2 border-pink-400 bg-white text-gray-800 rounded-md shadow-inner outline-none ${type === 'image' ? '' : className}`} placeholder={type === 'image' ? 'Masukkan URL Gambar...' : ''} />
    );
  }

  if (type === 'image') {
    return (
      <div className={`relative cursor-pointer group hover:ring-2 hover:ring-pink-400 hover:ring-dashed transition-all ${className}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); setIsEditing(true); }} title="Klik untuk mengubah gambar">
        <img src={currentText} alt={alt} className="w-full h-full object-cover rounded-[inherit]" />
        <div className="absolute top-2 right-2 bg-pink-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-md">
          <ImageIcon size={16} />
        </div>
        
        {isEditing && (
          <ImageUploader 
            currentUrl={localText} 
            onUploadSuccess={(url) => { setLocalText(url); updateData(section, dbKey, url); setIsEditing(false); }} 
            onClose={() => setIsEditing(false)}
          />
        )}
      </div>
    );
  }

  const Tag = as;
  return (
    <Tag className={`relative cursor-pointer group hover:ring-2 hover:ring-pink-400 hover:ring-dashed hover:bg-pink-50 rounded-sm transition-all ${className}`} onClick={() => setIsEditing(true)} title="Klik untuk mengedit">
      {currentText}
      <span className="absolute -top-3 -right-3 bg-pink-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-md">
        <Pencil size={12} />
      </span>
    </Tag>
  );
}
