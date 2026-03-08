import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Crown, Star, Users } from 'lucide-react';
import confetti from 'canvas-confetti';
import './App.css';
import LegPhoto from './legend.jpeg'; 
import UsPhoto from './bestfriends.jpg'; 


const FloatingBalloons = () => {
  const colors = ['#ffafcc', '#a2d2ff', '#ffd700', '#d4a373'];
  
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {[...Array(8)].map((_, i) => (
        <div 
          key={i} 
          className="balloon" 
          style={{ 
            left: `${Math.random() * 100}%`, 
            backgroundColor: colors[i % 4], 
            animationDelay: `${Math.random() * 10}s` 
          }} 
        />
      ))}
    </div>
  );
};

function App() {
  
  useEffect(() => {
    confetti({ 
      particleCount: 150, 
      spread: 70, 
      origin: { y: 0.6 }, 
      colors: ['#d4a373', '#111111', '#ffafcc'] 
    });
  }, []);

  return (
    <div className="app-main">
      <section className="hero-wrapper">
        <FloatingBalloons />
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1 }}
          className="title-container"
          style={{ flex: 1 }}
        >
          <p style={{ letterSpacing: 8, fontWeight: 800, color: '#d4a373', fontSize: '0.8rem', marginBottom: 20 }}>
            2026
          </p>
          <h1 className="main-heading">
            HAPPY BIRTHDAY<br/>TO THE LEGEND 👑
          </h1>
          <p style={{ fontFamily: 'Pinyon Script', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#b07d62', marginTop: 15 }}>
            My Brother❤️
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1.2 }}
          className="wife-frame"
        >
          <img src={LegPhoto} alt="The Legend" /> 
          <div style={{ position: 'absolute', top: -35, left: '50%', transform: 'translateX(-50%)' }}>
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Crown size={60} color="#d4a373" fill="#d4a373" />
            </motion.div>
          </div>
        </motion.div>
      </section>
      <section className="duo-section">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1 }}
          className="duo-photo-wrapper"
        >
          <img src={UsPhoto} alt="Bros Together" className="duo-photo" />
          <div style={{ position: 'absolute', bottom: -15, right: -15, zIndex: 10 }}>
            <Heart size={50} color="#ffafcc" fill="#ffafcc" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1 }}
          style={{ maxWidth: '450px' }}
        >
          <div style={{ border: '1px solid #d4a373', display: 'inline-block', padding: '5px 15px', borderRadius: '50px', marginBottom: 20 }}>
             <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#d4a373', letterSpacing: 2 }}>
               DAY ONE BROTHER ✨
             </span>
          </div>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(2rem, 4vw, 3.2rem)', margin: '0 0 20px 0' }}>
            The Real One
          </h2>
          <p style={{ color: '#555', lineHeight: '1.9', fontSize: '1.1rem' }}>
            "To the brother who has been there through thick and thin. Real ones are hard to find, and I'm glad I found a brother in a friend like you. Here's to more memories!... 🍻"
          </p>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center', justifyContent: 'center', marginTop: 25 }}>
            <Users color="#d4a373" />
            <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>ALWAYS & FOREVER</span>
          </div>
        </motion.div>
      </section>

      
      <section className="promise-compact">
        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          transition={{ duration: 1 }}
        >
          <Star color="#d4a373" fill="#d4a373" size={35} style={{ marginBottom: 20 }} />
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: 20 }}>
            Stay Blessed, Mate! 🤝
          </h2>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', opacity: 0.8, lineHeight: 1.8 }}>
            "May Allah bless you with a long life, immense happiness, and massive success in everything you do. Keep shining and stay as legendary as you are! Ameen! 🤲✨"
          </p>
        </motion.div>
      </section>

      <footer className="footer-signature">
        <p style={{ fontWeight: 800, letterSpacing: 4, fontSize: '0.85rem', color: '#111', margin: 0 }}>
          CELEBRATING A REAL LEGEND ✨ <br/> 
          <span style={{ color: '#d4a373', display: 'block', marginTop: '12px' }}>
            YOUR BEST MATE | 2026 ❤️
          </span>
        </p>
        <div style={{ marginTop: '20px', opacity: 0.5, fontSize: '0.65rem', fontWeight: 800, letterSpacing: 1 }}>
          UBAID UR REHMAN | SENIOR SOFTWARE DEVELOPER 
        </div>
      </footer>

    </div>
  );
}

export default App;