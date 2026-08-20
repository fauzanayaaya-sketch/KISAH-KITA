import { useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { supabase } from '../lib/supabase';
import { Upload, Loader2, LinkIcon, X, Check } from 'lucide-react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../utils/cropImage';

export default function ImageUploader({ currentUrl, onUploadSuccess, onClose }) {
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState(currentUrl || '');
  const fileInputRef = useRef(null);

  // Crop states
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const handleFileChange = async (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.addEventListener('load', () => setImageSrc(reader.result?.toString() || ''));
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSaveCropAndUpload = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    
    setUploading(true);
    try {
      const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
      
      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(fileName, croppedBlob);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('images').getPublicUrl(fileName);
      onUploadSuccess(data.publicUrl);
    } catch (error) {
      alert('Gagal upload: ' + error.message);
      setUploading(false);
    }
  };

  const handleSaveUrl = () => {
    onUploadSuccess(urlInput);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center p-4" onClick={onClose} style={{ position: 'fixed' }}>
      <div 
        className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-bold text-gray-800">Ubah Gambar</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-6">
          
          {imageSrc ? (
            <div className="flex flex-col h-[400px]">
              <div className="relative flex-1 bg-gray-900 rounded-lg overflow-hidden">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={1} // Kotak persegi panjang, bisa diubah jika perlu
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                />
              </div>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-sm font-medium text-gray-600">Zoom:</span>
                <input
                  type="range"
                  value={zoom}
                  min={1}
                  max={3}
                  step={0.1}
                  aria-labelledby="Zoom"
                  onChange={(e) => setZoom(e.target.value)}
                  className="flex-1 accent-pink-500"
                />
              </div>
            </div>
          ) : (
            <>
              {/* Option 1: URL */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Opsi 1: Tempel Link Gambar (URL)</label>
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                    <LinkIcon size={16} className="text-gray-400" />
                    <input 
                      type="text" 
                      value={urlInput} 
                      onChange={(e) => setUrlInput(e.target.value)}
                      className="w-full outline-none bg-transparent text-sm text-gray-700"
                      placeholder="https://..."
                    />
                  </div>
                  <button onClick={handleSaveUrl} className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 text-sm font-medium">Pakai URL</button>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="text-xs text-gray-400 font-medium">ATAU</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              {/* Option 2: Upload */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Opsi 2: Upload dari Komputer / HP</label>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-pink-50 border-2 border-dashed border-pink-300 hover:bg-pink-100 text-pink-700 py-8 rounded-xl flex flex-col items-center justify-center gap-2 transition-colors"
                >
                  <Upload size={24} className="text-pink-500" />
                  <span className="font-medium text-sm">Pilih Gambar...</span>
                </button>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleFileChange}
                />
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        {imageSrc && (
          <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
            <button onClick={() => setImageSrc(null)} className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg text-sm transition-colors disabled:opacity-50" disabled={uploading}>
              Batal
            </button>
            <button onClick={handleSaveCropAndUpload} disabled={uploading} className="px-6 py-2 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-lg text-sm flex items-center gap-2 transition-colors disabled:opacity-50 shadow-sm">
              {uploading ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
              {uploading ? 'Mengupload...' : 'Crop & Upload!'}
            </button>
          </div>
        )}

      </div>
    </div>,
    document.body
  );
}
