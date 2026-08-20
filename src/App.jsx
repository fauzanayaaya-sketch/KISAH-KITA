import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import TwoOfUs from './components/TwoOfUs';
import OurCalendar from './components/OurCalendar';
import MemoryTimeline from './components/MemoryTimeline';
import OurWishlist from './components/OurWishlist';
import PlacesMap from './components/PlacesMap';
import BucketList from './components/BucketList';
import PhotoGallery from './components/PhotoGallery';
import LoveLetter from './components/LoveLetter';
import FutureRoadmap from './components/FutureRoadmap';
import LoveCounter from './components/LoveCounter';
import SecretSection from './components/SecretSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import FloatingHearts from './components/FloatingHearts';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-dusty-pink selection:text-white">
      <Navbar />
      <FloatingHearts />
      
      {/* Music Toggle */}
      <button 
        onClick={() => setIsPlaying(!isPlaying)}
        className="fixed bottom-6 right-6 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-soft border border-cream hover:scale-110 transition-transform"
      >
        {isPlaying ? '🎵' : '🔇'}
      </button>

      <main>
        <section id="home"><Hero /></section>
        <section id="story"><OurStory /></section>
        <section id="us"><TwoOfUs /></section>
        <section id="calendar"><OurCalendar /></section>
        <section id="memories"><MemoryTimeline /></section>
        <section id="wishlist"><OurWishlist /></section>
        <section id="places"><PlacesMap /></section>
        <section id="bucketlist"><BucketList /></section>
        <section id="gallery"><PhotoGallery /></section>
        <section id="letter"><LoveLetter /></section>
        <section id="future"><FutureRoadmap /></section>
        <section id="counter"><LoveCounter /></section>
        <section id="secret"><SecretSection /></section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
