import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, MapPin, QrCode, MessageCircle, Gift, Clock, Camera, Heart } from 'lucide-react';

const TARGET_DATE = new Date("March 28, 2026 19:00:00").getTime();

const INTRO_IMAGES = [
  'https://i.pinimg.com/736x/c4/b6/bd/c4b6bddc085e4e0dd83456752562e28b.jpg',
  'https://i.pinimg.com/736x/f2/6e/72/f26e72992ee5a8d8d5b05a390c79c751.jpg',
  'https://i.pinimg.com/736x/9a/47/22/9a472206cc9c81bc3bfb4580def383e7.jpg',
  'https://i.pinimg.com/736x/9f/93/2e/9f932ebed852826ad4792409aedc1860.jpg',
  'https://i.pinimg.com/1200x/6f/7b/90/6f7b9073c5fd2f74c3af016ba27f0411.jpg',
  'https://i.pinimg.com/736x/a2/d2/9b/a2d29baee895b7dae966e08a2bd191da.jpg',
  'https://i.pinimg.com/736x/41/c1/94/41c194ef7630028aa74de6b33850fa2b.jpg'
];

const BG_IMAGES = [
  'https://i.pinimg.com/1200x/3e/b1/f3/3eb1f3e02c7b2d585a083b9f35f76ce7.jpg',
  'https://wallpapers.com/images/high/alice-in-wonderland-through-the-gate-ay05ilc2pialrumj.webp',
  'https://i.pinimg.com/1200x/e9/c8/1f/e9c81f7808dd179a661f2c0af2ac27ec.jpg',
  'https://i.pinimg.com/736x/d3/6b/d2/d36bd202905015bafc9bb01182bee389.jpg',
  'https://i.pinimg.com/736x/8a/01/08/8a0108a45f26f517683351fd81d5447b.jpg',
  'https://wallpapers.com/images/high/alice-in-wonderland-pictures-q7nl9iyto49a9u91.webp',
  'https://media.pixverse.ai/pixverse%2Fi2i%2Fori%2Fd49b4ade-db2a-4709-a235-b23c48dd2e41.jpg',
  'https://wallpapers.com/images/high/alice-in-wonderland-pictures-fkhpjjx2djz9ywbk.webp'
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [introIndex, setIntroIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = TARGET_DATE - now;
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const introTimer = setInterval(() => {
      setIntroIndex((prev) => (prev + 1) % INTRO_IMAGES.length);
    }, 8000);
    return () => clearInterval(introTimer);
  }, []);

  useEffect(() => {
    if (hasEntered) {
      const bgTimer = setInterval(() => {
        setBgIndex((prev) => (prev + 1) % BG_IMAGES.length);
      }, 7000);
      return () => clearInterval(bgTimer);
    }
  }, [hasEntered]);

  const handleEnter = () => {
    setHasEntered(true);
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <div className="relative min-h-screen">
      <audio
        ref={audioRef}
        loop
        src="https://fine.sunproxy.net/file/ZUNSd3NhdWdtQU1UWTRWUit0anVuVEdxT0w5SjE0VEh4d1QwV3pFVEcrL3JWVmxTODdEdkpVa1VTNHI0RUVRT2tiNGdPRWhkNXFKdC9YQlZhNXNiYlcxbE1UdURoeUV3NHA2N3p3RFFOcTQ9/Danny_Elfman_-_Alice_in_Wonderland_Expanded_Score_44._Alice_s_Theme_Alt_(SkySound.cc).mp3"
      />

      <AnimatePresence>
        {!hasEntered && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[2000] flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-black"
            onClick={handleEnter}
          >
            {INTRO_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: i === introIndex ? 1 : 0 }}
                transition={{ duration: 3 }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${img})` }}
              />
            ))}
            <div className="absolute inset-0 bg-black/40 z-10" />
            
            <div className="relative z-20 text-center px-4">
              <motion.h1 
                className="font-arizonia text-7xl md:text-9xl gradiente-oro mb-8"
                animate={{ 
                  scale: [1, 1.03, 1],
                  filter: ["drop-shadow(0 0 15px rgba(212, 175, 55, 0.4))", "drop-shadow(0 0 25px rgba(212, 175, 55, 0.7))", "drop-shadow(0 0 15px rgba(212, 175, 55, 0.4))"]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                Yenlimar
              </motion.h1>

              <div className="max-w-2xl mx-auto p-8 md:p-12 border-2 border-oro rounded-[40px] bg-black/5 backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                <p className="font-cursive text-3xl md:text-4xl text-oro mb-8 leading-tight">
                  Has sido invitado a un lugar donde el tiempo se detiene y lo imposible se vuelve realidad. Acompáñame a través del espejo hacia un jardín de sueños mágicos.
                </p>
                
                <div className="relative w-48 h-48 mx-auto animate-[palpito_3s_ease-in-out_infinite,floatKey_6s_ease-in-out_infinite]">
                  <GoldKeySVG />
                </div>
              </div>

              <p className="font-serif tracking-[4px] text-oro-brillante mt-8 uppercase text-sm md:text-base">El tiempo se ha detenido</p>
              <p className="font-decorative tracking-[5px] text-oro mt-10 text-xs md:text-sm animate-pulse">TOCA PARA ENTRAR</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`transition-opacity duration-1000 ${hasEntered ? 'opacity-100' : 'opacity-0'}`}>
        {/* Background Carousel */}
        <div className="fixed inset-0 z-0">
          {BG_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[3000ms] ${i === bgIndex ? 'opacity-100' : 'opacity-0'}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
          <div className="absolute inset-0 bg-black/75" />
        </div>

        {/* Ambient Effects */}
        <div className="neblina z-3" />
        <MagicRain />

        {/* Audio Control */}
        <button
          onClick={toggleMusic}
          className="fixed bottom-5 right-5 z-[1500] w-12 h-12 rounded-full bg-black/50 border border-oro text-oro flex items-center justify-center hover:scale-110 transition-transform"
        >
          {isMusicPlaying ? <Music size={24} /> : <Music size={24} className="opacity-50" />}
        </button>

        {/* Content Scroll */}
        <main className="relative z-10 w-full pt-20 pb-32 px-4 flex flex-col items-center gap-16">
          <section className="text-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-arizonia text-5xl md:text-7xl text-oro block mb-8"
            >
              Mis 15 Años
            </motion.span>
            
            <div className="relative w-72 h-72 mx-auto mb-8 animate-[flotar_4s_ease-in-out_infinite]">
              <div className="w-full h-full rounded-full oro-espejo p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-black border-4 border-[#1a1a1a] flex justify-center items-center">
                  <img 
                    src="https://lh3.googleusercontent.com/u/0/d/11M9GwFjE367AdhOjdlGagSZ4OHiLALqL=w1000-h1000-iv1" 
                    alt="Yenlimar" 
                    className="w-full h-full object-cover scale-[2.2] object-[center_30%] brightness-110 contrast-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-arizonia text-4xl md:text-5xl tracking-[10px] text-oro"
            >
              Yenlimar Karina
            </motion.div>
          </section>

          <Card title="Un Viaje Inesperado">
            <p className="font-cursive text-3xl md:text-4xl text-oro-brillante leading-tight">
              Has llegado a un mundo mágico lleno de aventuras y sueños por descubrir... Te invito a viajar conmigo al país de las maravillas y celebrar mis 15 años en un día lleno de magia donde nada es lo que parece y todo es posible.
            </p>
          </Card>

          <Card title="El Banquete Real">
            <p className="font-cursive text-2xl md:text-3xl text-oro leading-relaxed mb-8">
              La mesa está servida y las tazas de té aguardan su lugar. No llegues tarde a la cita más importante del reino, pues la Reina no tolera la impuntualidad.
            </p>
            <div className="border-y-2 border-oro py-6 my-6">
              <p className="font-decorative text-3xl md:text-4xl text-oro-brillante tracking-[4px]">28 de Marzo, 2026</p>
              <p className="font-serif text-2xl md:text-3xl text-oro mt-2 tracking-[6px]">7:00 PM</p>
            </div>
          </Card>

          <Card title="Cuenta Regresiva">
            <p className="font-cursive text-2xl md:text-3xl text-oro leading-relaxed mb-8">
              El Conejo Blanco ya ha comenzado a correr. Los segundos caen como pétalos en el jardín; cuando el contador llegue a cero, las puertas del reino se abrirán para ti.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <TimerBox value={timeLeft.days} label="Días" />
              <TimerBox value={timeLeft.hours} label="Hrs" />
              <TimerBox value={timeLeft.minutes} label="Min" />
              <TimerBox value={timeLeft.seconds} label="Seg" />
            </div>
          </Card>

          <Card title="Ubicación">
            <p className="font-cursive text-2xl md:text-3xl text-oro leading-relaxed mb-8">
              Para llegar a la maravilla sigue las señales y no mires el reloj. El portal se encuentra en la Granja San Felice, cruza los senderos del Manzano. Allí, entre brisa y misterio, encontrarás el lugar donde los sueños de Yenlimar cobran vida.
            </p>
            <p className="font-serif text-oro-brillante tracking-[2px] mb-8">Granja San Felice, Sector El Manzano. Barquisimeto.</p>
            <MagicButton href="https://www.google.com/maps/search/?api=1&query=Granja+San+Felice+Barquisimeto" icon={<MapPin size={18} />}>
              Cómo llegar
            </MagicButton>
          </Card>

          <Card title="Recuerdos del País">
            <p className="font-cursive text-2xl md:text-3xl text-oro leading-relaxed mb-8">
              Cada destello de luz es un recuerdo que deseamos conservar. Captura la magia de este día y compártela en nuestro álbum eterno.
            </p>
            <div className="w-44 h-44 mx-auto bg-white/95 p-4 rounded-2xl border-4 border-oro shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center mb-6">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://photos.google.com/share/Yenlimar15" alt="QR" />
            </div>
            <p className="font-serif text-xs text-oro tracking-[2px] mb-6">ESCANEAME PARA SUBIR TUS FOTOS</p>
            <MagicButton href="https://photos.google.com/share/Yenlimar15" icon={<Camera size={18} />}>
              Ver Álbum Digital
            </MagicButton>
          </Card>

          <Card title="Cofre Real">
            <p className="font-cursive text-2xl md:text-3xl text-oro leading-relaxed mb-8">
              Si deseas obsequiarme un detalle que guarde la magia de este día, te agradecería que tu presente sea en efectivo. Un pequeño tesoro que me ayudará a seguir construyendo mis sueños.
            </p>
            <div className="font-serif text-oro border-2 border-oro rounded-2xl p-4 bg-black/10">
              <p className="text-sm tracking-[3px] uppercase flex items-center justify-center gap-2">
                <Gift size={18} /> Habrá un cofre en la recepción
              </p>
            </div>
          </Card>

          <Card title="Confirmación">
            <p className="font-cursive text-2xl md:text-3xl text-oro leading-relaxed mb-8">
              El tiempo vuela y los naipes están echados... Por favor, confírmanos si cruzarás el espejo para acompañarme en esta aventura. No permitas que el Sombrerero deje tu silla vacía.
            </p>
            <MagicButton href="https://wa.me/584127620349" icon={<MessageCircle size={18} />}>
              Confirmar Asistencia
            </MagicButton>
          </Card>
        </main>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="w-full max-w-[650px] border-2 border-oro rounded-[40px] bg-black/5 backdrop-blur-sm p-12 text-center shadow-[0_0_15px_rgba(212,175,55,0.3),0_10px_35px_rgba(0,0,0,0.3)]"
    >
      <h2 className="font-cursive text-5xl md:text-6xl gradiente-oro mb-6 drop-shadow-[3px_3px_6px_rgba(0,0,0,1)]">
        {title}
      </h2>
      {children}
    </motion.div>
  );
}

function TimerBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="relative border-2 border-oro rounded-xl p-2 bg-black/30 min-w-[75px] shadow-[inset_0_0_10px_rgba(212,175,55,0.2),0_5px_15px_rgba(0,0,0,0.5)] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent rotate-45 animate-[shine_4s_infinite]" />
      <span className="font-serif text-3xl md:text-4xl gradiente-oro block drop-shadow-[2px_2px_3px_rgba(0,0,0,1)]">
        {String(value).padStart(2, '0')}
      </span>
      <small className="text-oro-brillante text-[9px] uppercase tracking-[1px] font-semibold">
        {label}
      </small>
    </div>
  );
}

function MagicButton({ href, children, icon }: { href: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#fcf6ba] via-[#d4af37] to-[#fcf6ba] text-black px-10 py-4 rounded-full font-extrabold uppercase text-[13px] tracking-[2px] mt-6 shadow-[0_5px_15px_rgba(212,175,55,0.3)] hover:scale-105 transition-transform"
    >
      {icon}
      {children}
    </a>
  );
}

function MagicRain() {
  const [particles, setParticles] = useState<{ id: number; left: number; size: number; duration: number; suit: string }[]>([]);
  const [sparkles, setSparkles] = useState<{ id: number; left: number; top: number }[]>([]);

  useEffect(() => {
    const suits = ['♥', '♦', '♠', '♣'];
    const interval = setInterval(() => {
      setParticles(prev => [
        ...prev.slice(-15),
        {
          id: Date.now(),
          left: Math.random() * 100,
          size: 20 + Math.random() * 25,
          duration: 12 + Math.random() * 6,
          suit: suits[Math.floor(Math.random() * suits.length)]
        }
      ]);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSparkles(prev => [
        ...prev.slice(-20),
        {
          id: Date.now(),
          left: Math.random() * 100,
          top: Math.random() * 100
        }
      ]);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-2 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="suit-particle"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`
          }}
        >
          {p.suit}
        </div>
      ))}
      {sparkles.map(s => (
        <div
          key={s.id}
          className="sparkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`
          }}
        />
      ))}
    </div>
  );
}

function GoldKeySVG() {
  return (
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]">
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE066"/>
          <stop offset="25%" stopColor="#D4AF37"/>
          <stop offset="50%" stopColor="#AA771C"/>
          <stop offset="75%" stopColor="#D4AF37"/>
          <stop offset="100%" stopColor="#8A5A19"/>
        </linearGradient>
        <radialGradient id="metalShine" cx="40%" cy="40%" r="60%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.8"/>
          <stop offset="0.6" stopColor="#fff" stopOpacity="0"/>
        </radialGradient>
        <filter id="keyGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <g filter="url(#keyGlow)" fill="url(#goldGradient)" stroke="#5c3a00" strokeWidth="1.5">
        <path d="M 50 120 C 50 70, 10 70, 10 120 C 10 170, 50 170, 50 120 Z" />
        <circle cx="30" cy="120" r="18" fill="#000" stroke="none"/>
        <path d="M 30 102 C 40 102, 45 110, 45 120 C 45 130, 40 138, 30 138 C 20 138, 15 130, 15 120 C 15 110, 20 102, 30 102 Z" fill="url(#goldGradient)" stroke="#5c3a00" strokeWidth="1"/>
        <circle cx="30" cy="120" r="6" fill="#000" stroke="none"/>
        <circle cx="16" cy="95" r="5" fill="url(#goldGradient)" />
        <circle cx="16" cy="145" r="5" fill="url(#goldGradient)" />
        <circle cx="44" cy="95" r="5" fill="url(#goldGradient)" />
        <circle cx="44" cy="145" r="5" fill="url(#goldGradient)" />
        <rect x="48" y="114" width="135" height="12" rx="4" />
        <rect x="70" y="108" width="8" height="24" rx="3" />
        <rect x="82" y="110" width="6" height="20" rx="2" />
        <rect x="135" y="110" width="8" height="20" rx="2" />
        <path d="M 155 126 L 155 170 L 170 170 L 170 155 L 180 155 L 180 170 L 195 170 L 195 126 Z" />
        <path d="M 170 126 L 170 145 L 180 145 L 180 126 Z" fill="#000" stroke="none"/>
        <path d="M 183 114 L 195 114 C 205 114, 210 120, 210 120 C 210 120, 205 126, 195 126 L 183 126 Z" />
      </g>

      <g fill="url(#metalShine)" opacity="0.6">
        <ellipse cx="30" cy="108" rx="8" ry="2" transform="rotate(-15 30 108)" />
        <rect x="55" y="116" width="120" height="3" rx="1" />
        <ellipse cx="162" cy="162" rx="4" ry="2" />
        <ellipse cx="187" cy="162" rx="4" ry="2" />
      </g>

      <g fill="#FFF" opacity="0.9">
        <path d="M 15 65 Q 25 65 25 55 Q 25 65 35 65 Q 25 65 25 75 Q 25 65 15 65" />
        <path d="M 200 80 Q 206 80 206 74 Q 206 80 212 80 Q 206 80 206 86 Q 206 80 200 80" />
        <path d="M 100 155 Q 105 155 105 150 Q 105 155 110 155 Q 105 155 105 160 Q 105 155 100 155" />
      </g>

      <rect className="animate-[sweep_3.6s_ease-in-out_infinite]" x="-40" y="106" width="320" height="28" rx="14" fill="url(#metalShine)" opacity="0.65" transform="rotate(-18 120 120)" />
    </svg>
  );
}
