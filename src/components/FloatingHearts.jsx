import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 10,
      size: 10 + Math.random() * 20
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map(h => (
        <motion.div
          key={h.id}
          className="absolute bottom-[-50px] text-dusty-pink/20"
          style={{ left: `${h.left}%` }}
          animate={{
            y: ['0vh', '-120vh'],
            x: Math.sin(h.id) * 50
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: "linear"
          }}
        >
          <Heart size={h.size} className="fill-current" />
        </motion.div>
      ))}
    </div>
  );
}
