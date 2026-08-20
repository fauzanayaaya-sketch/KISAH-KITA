import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { couplesData, milestonesData, galleryData } from '../data/mockData';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [session, setSession] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [siteData, setSiteData] = useState({
    hero: { title: 'Kisah Kecil Kita', paragraph1: 'Dua insan, kenangan tak terhitung...', paragraph2: '"Setiap kisah cinta itu indah..."' },
    letter: { greeting: couplesData.partner.name + ' tersayang,', message: 'Saat aku duduk untuk menulis ini...', closing: 'Selamanya milikmu,' },
    story: milestonesData
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) setEditMode(false);
    });

    fetchData();

    return () => subscription.unsubscribe();
  }, []);

  const fetchData = async () => {
    const { data, error } = await supabase.from('site_data').select('data').eq('id', 1).single();
    if (data && data.data) {
      setSiteData(data.data);
    }
  };

  const saveData = async () => {
    setIsSaving(true);
    try {
      const { error } = await supabase.from('site_data').upsert({ id: 1, data: siteData });
      if (error) throw error;
      alert('Perubahan berhasil disimpan ke database!');
    } catch (err) {
      alert('Gagal menyimpan: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const updateData = (section, key, value) => {
    setSiteData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const updateArrayData = (section, newArray) => {
    setSiteData(prev => ({
      ...prev,
      [section]: newArray
    }));
  };

  return (
    <AdminContext.Provider value={{ session, editMode, setEditMode, siteData, updateData, updateArrayData, saveData, isSaving }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
