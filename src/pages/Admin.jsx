import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Loader2, LogIn, Save } from 'lucide-react';

export default function Admin() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Login states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Form states
  const [story, setStory] = useState({ title: '', paragraph1: '', paragraph2: '' });
  const [letter, setLetter] = useState({ greeting: '', message: '', closing: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchData();
      else setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchData();
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    // Fetch Story
    const { data: storyData } = await supabase.from('content_story').select('*').limit(1).single();
    if (storyData) setStory(storyData);
    
    // Fetch Letter
    const { data: letterData } = await supabase.from('content_letter').select('*').limit(1).single();
    if (letterData) setLetter(letterData);
    
    setLoading(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError(error.message);
  };

  const handleSave = async (table, data) => {
    setSaving(true);
    try {
      if (data.id) {
        await supabase.from(table).update(data).eq('id', data.id);
      } else {
        await supabase.from(table).insert([data]);
      }
      alert('Berhasil disimpan!');
      fetchData(); // Refresh data
    } catch (err) {
      alert('Gagal menyimpan: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-pink-500" /></div>;
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-96 max-w-full">
          <h2 className="text-2xl font-bold text-center mb-6 text-pink-600">Admin Login</h2>
          {loginError && <div className="bg-red-50 text-red-500 p-3 rounded mb-4 text-sm">{loginError}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 border rounded-md" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border rounded-md" required />
            </div>
            <button type="submit" className="w-full bg-pink-500 text-white p-2 rounded-md hover:bg-pink-600 flex justify-center items-center gap-2">
              <LogIn className="w-4 h-4" /> Login
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800">Website Admin Dashboard</h1>
          <button onClick={() => supabase.auth.signOut()} className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-md text-sm font-medium">Logout</button>
        </div>

        {/* Story Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-pink-600 border-b pb-2">Edit Kisah Kita</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Judul Utama</label>
              <input type="text" value={story.title || ''} onChange={(e) => setStory({...story, title: e.target.value})} className="w-full p-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Paragraf 1</label>
              <textarea value={story.paragraph1 || ''} onChange={(e) => setStory({...story, paragraph1: e.target.value})} className="w-full p-2 border rounded-md h-24" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Paragraf 2</label>
              <textarea value={story.paragraph2 || ''} onChange={(e) => setStory({...story, paragraph2: e.target.value})} className="w-full p-2 border rounded-md h-24" />
            </div>
            <button onClick={() => handleSave('content_story', story)} disabled={saving} className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 flex items-center gap-2 disabled:opacity-50">
              <Save className="w-4 h-4" /> Simpan Kisah
            </button>
          </div>
        </div>

        {/* Letter Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-pink-600 border-b pb-2">Edit Surat Cinta</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Salam Pembuka</label>
              <input type="text" value={letter.greeting || ''} onChange={(e) => setLetter({...letter, greeting: e.target.value})} className="w-full p-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Isi Surat</label>
              <textarea value={letter.message || ''} onChange={(e) => setLetter({...letter, message: e.target.value})} className="w-full p-2 border rounded-md h-32" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Salam Penutup</label>
              <input type="text" value={letter.closing || ''} onChange={(e) => setLetter({...letter, closing: e.target.value})} className="w-full p-2 border rounded-md" />
            </div>
            <button onClick={() => handleSave('content_letter', letter)} disabled={saving} className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 flex items-center gap-2 disabled:opacity-50">
              <Save className="w-4 h-4" /> Simpan Surat
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

