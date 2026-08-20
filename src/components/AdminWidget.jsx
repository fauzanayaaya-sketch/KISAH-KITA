import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { supabase } from '../lib/supabase';
import { Settings, LogIn, LogOut, Edit3, Save, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminWidget() {
  const { session, editMode, setEditMode, saveData, isSaving } = useAdmin();
  const [isOpen, setIsOpen] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else setIsOpen(false); // Close modal on success
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-3 items-end">
        
        {editMode && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={saveData}
            disabled={isSaving}
            className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-transform flex items-center justify-center disabled:opacity-50"
            title="Simpan Perubahan ke Database"
          >
            {isSaving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
          </motion.button>
        )}

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`${editMode ? 'bg-pink-500' : 'bg-white text-gray-800'} p-3 rounded-full shadow-lg hover:scale-110 transition-transform border border-gray-200 flex items-center justify-center`}
          title="Pengaturan Admin"
        >
          {editMode ? <Edit3 className="w-6 h-6 text-white" /> : <Settings className="w-6 h-6" />}
        </button>
      </div>

      {/* Widget Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-40 right-6 z-50 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 w-80"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
              <X size={20} />
            </button>
            
            <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Admin Panel</h3>
            
            {!session ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <p className="text-sm text-gray-500 mb-4">Login untuk mengubah isi website.</p>
                {error && <div className="bg-red-50 text-red-500 p-2 rounded text-xs">{error}</div>}
                <div>
                  <input type="email" placeholder="Email Admin" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 text-sm border rounded bg-gray-50" required />
                </div>
                <div>
                  <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 text-sm border rounded bg-gray-50" required />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-gray-800 text-white p-2 rounded hover:bg-gray-900 text-sm font-medium flex justify-center items-center gap-2">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />} Login
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-green-50 border border-green-100 rounded-lg">
                  <p className="text-sm text-green-700 font-medium">Anda login sebagai Admin.</p>
                  <p className="text-xs text-green-600 mt-1">{session.user.email}</p>
                </div>
                
                <button
                  onClick={() => { setEditMode(!editMode); setIsOpen(false); }}
                  className={`w-full p-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors ${editMode ? 'bg-pink-100 text-pink-700 hover:bg-pink-200' : 'bg-pink-500 text-white hover:bg-pink-600'}`}
                >
                  <Edit3 className="w-4 h-4" /> 
                  {editMode ? 'Matikan Mode Edit' : 'Nyalakan Mode Edit'}
                </button>

                <button onClick={handleLogout} className="w-full bg-gray-100 text-gray-700 p-2 rounded hover:bg-gray-200 text-sm font-medium flex justify-center items-center gap-2 mt-4">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
