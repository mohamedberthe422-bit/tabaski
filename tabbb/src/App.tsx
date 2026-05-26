/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Palette,
  Globe,
  Smartphone,
  Sparkles,
  Share2,
  Volume2,
  VolumeX,
  Copy,
  Check,
  CheckCircle,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Award,
  Calendar,
  MessageCircle,
  Clock,
  Send,
  User,
  Heart,
  Music
} from 'lucide-react';

import ParticleBackground from './components/ParticleBackground';
import FloatingLanterns from './components/FloatingLanterns';
import { TABASKI_BLESSINGS, SERVICE_ITEMS } from './data';
import { fireGoldConfetti, fireCenterBurst } from './utils/celebration';
import tabaskiSheep from './assets/images/tabaski_sheep_1779822617267.png';

// Custom Web Audio Synth engine to generate soothing, realistic acoustic melodies
class SpiritualSynth {
  private ctx: AudioContext | null = null;
  private filter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayGain: GainNode | null = null;
  private activeOscs: { osc: OscillatorNode; gain: GainNode; stopTime: number }[] = [];
  private timer: any = null;
  private step = 0;
  public isPlaying = false;
  public mode: 'meditation' | 'kora' = 'meditation';

  // Enhanced physical modeling string pluck synthesis for maximum warmth and acoustic realism
  private playAcousticPluck(freq: number, startTime: number, amplitude: number = 0.1, duration: number = 1.6) {
    if (!this.ctx || !this.filter) return;

    const mainGain = this.ctx.createGain();
    mainGain.gain.setValueAtTime(0, startTime);
    mainGain.gain.linearRampToValueAtTime(amplitude, startTime + 0.005); // Rapid organic attack
    mainGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    // Warm wooden chamber low-pass filter decay
    const bodyFilter = this.ctx.createBiquadFilter();
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(1200, startTime);
    bodyFilter.frequency.exponentialRampToValueAtTime(140, startTime + duration * 0.4);

    // Additive harmonics simulating standard acoustic guitar strings / Kora strings
    const harmonics = [1, 2, 3, 4, 5];
    const volumeRatios = [1.0, 0.45, 0.22, 0.14, 0.05];

    harmonics.forEach((h, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const hGain = this.ctx.createGain();

      // Triangle waves produce the perfect balance of warm wooden timber & clean harmonics
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq * h, startTime);

      // Subtle frequency detuning to simulate multiple organic strings vibrating
      osc.detune.setValueAtTime((Math.random() - 0.5) * 6 * h, startTime);

      hGain.gain.setValueAtTime(volumeRatios[idx], startTime);
      // High harmonics decay much quicker than the fundamental tone
      hGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * (1.1 / h));

      osc.connect(hGain);
      hGain.connect(bodyFilter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.2);

      this.activeOscs.push({ osc, gain: hGain, stopTime: startTime + duration + 0.2 });
    });

    bodyFilter.connect(mainGain);
    mainGain.connect(this.filter);

    // Dynamic echo response
    if (this.delayNode) {
      mainGain.connect(this.delayNode);
    }
  }

  start(mode: 'meditation' | 'kora' = 'meditation') {
    this.stop(); // Clean slate
    this.mode = mode;
    this.isPlaying = true;
    this.step = 0;
    
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      this.ctx = new AudioContextClass();
      
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(mode === 'kora' ? 1400 : 950, this.ctx.currentTime);
      this.filter.connect(this.ctx.destination);

      // Add gentle spatial echo reverb
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayGain = this.ctx.createGain();
      
      this.delayNode.delayTime.setValueAtTime(mode === 'kora' ? 0.3 : 0.45, this.ctx.currentTime);
      this.delayGain.gain.setValueAtTime(0.24, this.ctx.currentTime);

      this.filter.connect(this.delayNode);
      this.delayNode.connect(this.delayGain);
      this.delayGain.connect(this.ctx.destination);

      // Sequencer loops of highly structured, famous traditional West African pentatonic folk progressions
      // Mode 1: Gentle Folk Acoustic Guitar (Malian acoustic blues theme)
      // Chord cycle: F Maj7 -> C Maj -> G Maj -> A min (extremely soothing & beautiful)
      const guitarProgression = [
        // Bass Note (F2, C3, G2, A2) and High plucking notes
        { bass: 87.31, treble: [174.61, 261.63, 349.23, 523.25] }, // F
        { bass: 130.81, treble: [196.00, 261.63, 329.63, 523.25] }, // C
        { bass: 98.00, treble: [196.00, 293.66, 392.00, 587.33] },  // G
        { bass: 110.00, treble: [220.00, 329.63, 440.00, 659.25] }  // Am
      ];

      // Mode 2: Authentic Plucked Celebration Balafon & Kora rhythmic pattern
      // Highly rhythmic, bright pentatonic scale
      const koraProgression = [
        { bass: 130.81, treble: [261.63, 392.00, 523.25] }, // C Major pentatonic
        { bass: 146.83, treble: [293.66, 440.00, 587.33] }, // D pentatonic
        { bass: 164.81, treble: [329.63, 493.88, 659.25] }, // E pentatonic
        { bass: 196.00, treble: [392.00, 587.33, 783.99] }  // G pentatonic
      ];

      const playStep = () => {
        if (!this.ctx || !this.isPlaying) return;
        const now = this.ctx.currentTime;
        const cycle = this.mode === 'kora' ? koraProgression : guitarProgression;
        
        const currentChord = cycle[Math.floor(this.step / 4) % cycle.length];
        const beat = this.step % 4;

        if (beat === 0) {
          // Play deep warm bass string on downbeat
          this.playAcousticPluck(currentChord.bass, now, 0.12, 1.8);
        } else if (beat === 2) {
          // Play a mid octave backing harmony
          this.playAcousticPluck(currentChord.treble[0], now, 0.07, 1.4);
        }

        // Always spice with a sweet high-register melodic arpeggio sweep
        const randomTrebleFreq = currentChord.treble[1 + Math.floor(Math.random() * (currentChord.treble.length - 1))];
        this.playAcousticPluck(randomTrebleFreq, now + 0.15, 0.06, 1.0);

        this.step++;
        // Speed adjusts according to the mode
        const intervalTime = this.mode === 'kora' ? 420 : 650;
        this.timer = setTimeout(playStep, intervalTime);
      };

      playStep();
    } catch (e) {
      console.error('Failed to boot improved audio context:', e);
    }
  }

  stop() {
    this.isPlaying = false;
    clearTimeout(this.timer);
    
    // Stop all active oscs immediately with minimal pop
    this.activeOscs.forEach(({ osc }) => {
      try { osc.stop(); } catch (e) {}
    });
    this.activeOscs = [];

    // Close Audio Context smoothly
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch (e) {}
      this.ctx = null;
    }
    this.filter = null;
    this.delayNode = null;
    this.delayGain = null;
  }
}

export default function App() {
  // Parsing the custom query param for virality greeting
  const [urlSenderName, setUrlSenderName] = useState('');
  const [customInputName, setCustomInputName] = useState('');
  const [activeBlessing, setActiveBlessing] = useState(TABASKI_BLESSINGS[0]);
  const [isToastOpen, setIsToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioMode, setAudioMode] = useState<'meditation' | 'kora'>('meditation');
  const [sheepSrc, setSheepSrc] = useState(tabaskiSheep || '/tabaski_sheep_1779822617267.png');
  
  // Audio synthesizer ref
  const audioSynthRef = useRef<SpiritualSynth | null>(null);

  useEffect(() => {
    // Parse name from URL on load
    const params = new URLSearchParams(window.location.search);
    const nameParam = params.get('name');
    if (nameParam) {
      setUrlSenderName(decodeURIComponent(nameParam));
    }

    // Initialize audio instance
    audioSynthRef.current = new SpiritualSynth();

    // Trigger initial welcoming confetti after 1.5 seconds delay
    const timer = setTimeout(() => {
	  try {
		fireCenterBurst();
	  } catch (e) {
		console.log('Confetti failed to run early');
	  }
    }, 1200);

    return () => {
      clearTimeout(timer);
      if (audioSynthRef.current) {
        audioSynthRef.current.stop();
      }
    };
  }, []);

  const handleToggleAudio = () => {
    if (!audioSynthRef.current) return;
    if (isAudioPlaying) {
      audioSynthRef.current.stop();
      setIsAudioPlaying(false);
      showToast("Ambiance sonore désactivée 🔇");
    } else {
      audioSynthRef.current.start(audioMode);
      setIsAudioPlaying(true);
      showToast(audioMode === 'kora' 
        ? "🪕 Mélodie festive traditionnelle (Balafon & Kora) activée !" 
        : "🎸 Douce mélodie de Guitare Folk Mandingue activée !"
      );
    }
  };

  const handleSwitchAudioMode = (mode: 'meditation' | 'kora') => {
    setAudioMode(mode);
    if (!audioSynthRef.current) return;
    
    // Switch on the fly
    audioSynthRef.current.start(mode);
    setIsAudioPlaying(true);
    showToast(mode === 'kora'
      ? "🪕 Style : Balafon & Kora traditionnel"
      : "🎸 Style : Guitare Folk Mandingue"
    );
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setIsToastOpen(true);
    setTimeout(() => setIsToastOpen(false), 3500);
  };

  const handleCelebrate = () => {
    fireGoldConfetti();
    fireCenterBurst();
    showToast("🎉 Bonne Fête de Tabaski ! Que des bénédictions !");
  };

  // Generate and copy shareable custom link
  const handleCopyLink = () => {
    const defaultUrl = window.location.origin + window.location.pathname;
    const nameToEncode = customInputName.trim();
    const finalUrl = nameToEncode 
      ? `${defaultUrl}?name=${encodeURIComponent(nameToEncode)}` 
      : defaultUrl;

    navigator.clipboard.writeText(finalUrl)
      .then(() => {
        fireCenterBurst();
        showToast(nameToEncode 
          ? `Lien personnalisé créé pour "${nameToEncode}" et copié !` 
          : "Lien général copié avec succès !"
        );
      })
      .catch(() => {
        showToast("Impossible d'accéder au presse-papiers.");
      });
  };

  // Get customized shareable link URL
  const getCustomizedUrl = () => {
    const defaultUrl = window.location.origin + window.location.pathname;
    const nameToEncode = customInputName.trim();
    return nameToEncode 
      ? `${defaultUrl}?name=${encodeURIComponent(nameToEncode)}` 
      : defaultUrl;
  };

  // Social share formats
  const getShareText = () => {
    const blessingQuote = activeBlessing.text;
    const currentSender = customInputName.trim() || urlSenderName.trim();
    const intro = currentSender 
      ? `*${currentSender}* vous souhaite une excellente fête de Tabaski ! ✨` 
      : `✨ *Bonne Fête de Tabaski 2026 !* ✨`;
    return `${intro}\n\n"${blessingQuote}"\n\nCréer et personnaliser votre carte de vœux ici :`;
  };

  const handleShareWhatsApp = () => {
    const shareUrl = getCustomizedUrl();
    const shareText = `${getShareText()}\n${shareUrl}`;
    const encodedText = encodeURIComponent(shareText);
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, '_blank');
  };

  const handleShareFacebook = () => {
    const shareUrl = getCustomizedUrl();
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(fbUrl, '_blank');
  };

  const handleShareX = () => {
    const shareUrl = getCustomizedUrl();
    const text = `Bonne Fête de Tabaski 2026 ! Paix et bénédictions à tous. ☪️✨ @ALL_GRAPHICS`;
    const xUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
    window.open(xUrl, '_blank');
  };

  // Helper to resolve Lucide React Icons
  const renderServiceIcon = (name: string) => {
    switch (name) {
      case 'Palette': return <Palette className="w-6 h-6 text-gold-400 group-hover:text-gold-300 transition-colors" />;
      case 'Globe': return <Globe className="w-6 h-6 text-gold-400 group-hover:text-gold-300 transition-colors" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-gold-400 group-hover:text-gold-300 transition-colors" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-gold-400 group-hover:text-gold-300 transition-colors" />;
      default: return <Sparkles className="w-6 h-6 text-gold-400" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="relative min-h-screen w-full bg-[#0A0A0A] text-white/90 overflow-x-hidden font-sans selection:bg-gold-500 selection:text-black">
      {/* Real-time interactive backgrounds and premium grid patterns */}
      <div className="pattern-bg absolute inset-0 z-0 pointer-events-none" />
      <ParticleBackground />
      <FloatingLanterns />

      {/* Floating Header Audio Control Widget */}
      <div className="absolute top-4 right-4 z-50 flex items-center bg-black/85 backdrop-blur-md rounded-full border border-gold-400/20 p-1 pl-3.5 shadow-xl select-none text-xs gap-1.5 sm:gap-2">
        <span className="text-zinc-500 font-mono text-[9px] tracking-wider hidden md:inline">MUSIQUE:</span>
        <button
          onClick={() => handleSwitchAudioMode('meditation')}
          className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold transition-all ${
            audioMode === 'meditation' && isAudioPlaying
              ? 'bg-[#C5A028] text-black shadow-md shadow-gold-500/10'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          🎸 Guitare Folk
        </button>
        <button
          onClick={() => handleSwitchAudioMode('kora')}
          className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold transition-all ${
            audioMode === 'kora' && isAudioPlaying
              ? 'bg-[#C5A028] text-black shadow-md shadow-gold-500/10'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          🪕 Balafon & Kora
        </button>
        <span className="w-[1px] h-3.5 bg-zinc-800" />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleToggleAudio}
          className="p-1 px-3 bg-zinc-900/90 hover:bg-zinc-800 border border-white/10 text-white rounded-full flex items-center gap-1 font-medium transition-all"
        >
          {isAudioPlaying ? (
            <>
              <Volume2 className="w-3 h-3 animate-bounce text-gold-400" />
              <span className="text-[10px] font-bold">On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3 h-3 text-zinc-500" />
              <span className="text-[10px] text-zinc-400 font-bold">Off</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Body Core Content wrapper */}
      <div id="landing-container" className="relative z-20 w-full flex flex-col items-center px-4 pt-10 pb-24 max-w-5xl mx-auto">
        
        {/* Visual Header / Brand Crest Accent matching the Professional Polish exact layout */}
        <header className="relative z-30 w-full flex flex-col md:flex-row justify-between items-center gap-4 mb-10 border-b border-white/10 pb-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center md:items-start text-center md:text-left"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-semibold leading-normal">Excellence par</span>
            <span className="font-serif text-2xl tracking-tighter gold-gradient-text font-bold">ALL GRAPHICS</span>
          </motion.div>
          
          <motion.nav 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex gap-4 sm:gap-6 text-[11px] uppercase tracking-widest text-[#C5A028] font-bold"
          >
            <span className="hover:text-gold-200 transition-colors">Design</span>
            <span className="text-zinc-700">/</span>
            <span className="hover:text-gold-200 transition-colors">Web</span>
            <span className="text-zinc-700">/</span>
            <span className="hover:text-gold-200 transition-colors">Mobile</span>
            <span className="text-zinc-700">/</span>
            <span className="hover:text-gold-200 transition-colors">Branding</span>
          </motion.nav>
        </header>

        {/* Dynamic customized sender label if loaded via query param */}
        {urlSenderName && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
            className="mb-8 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-950/80 via-gold-900/40 to-gold-950/80 border border-gold-500/40 shadow-[0_0_20px_rgba(223,178,33,0.15)] backdrop-blur text-center max-w-md"
          >
            <p className="text-sm font-medium text-gold-250 flex items-center justify-center gap-2">
              <User className="w-4 h-4 text-gold-400" />
              <span className="gold-gradient-text font-serif font-semibold tracking-wider text-base">{urlSenderName}</span> vous envoie ces vœux pieux
            </p>
          </motion.div>
        )}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl w-full flex flex-col gap-8"
        >
          {/* Main Landmark Card (Gold Grid & Dark Luxury Theme) */}
          <motion.div
            variants={itemVariants}
            className="relative bg-[#141414] rounded-[28px] border-2 border-gold-400/60 p-6 md:p-8 flex flex-col items-center shadow-[0_15px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(197,160,40,0.12)] backdrop-blur"
          >
            {/* Top Corners Luxury Ornaments */}
            <div className="absolute top-2.5 left-2.5 text-gold-450/30 font-serif text-lg leading-none select-none">✦ ┈</div>
            <div className="absolute top-2.5 right-2.5 text-gold-450/30 font-serif text-lg leading-none select-none">┈ ✦</div>
            <div className="absolute bottom-2.5 left-2.5 text-gold-450/30 font-serif text-lg leading-none select-none">✦ ┈</div>
            <div className="absolute bottom-2.5 right-2.5 text-gold-450/30 font-serif text-lg leading-none select-none">┈ ✦</div>

            {/* Title Block */}
            <div className="text-center w-full mb-5">
              <div className="mb-4 px-4 py-1.5 border border-[#C5A028]/30 bg-[#C5A028]/10 rounded-full inline-block">
                <span className="text-[10px] uppercase tracking-[0.3em] gold-gradient-text font-bold">Aujourd'hui c'est Tabaski</span>
              </div>
              <motion.h1 
                className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-center tracking-normal drop-shadow-md py-1"
                animate={{ scale: [1, 1.01, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-white block">Bonne Fête de</span>
                <span className="gold-gradient-text font-black block mt-1">Tabaski 2026</span>
              </motion.h1>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-gold-400" />
                <span className="text-amber-400 text-xs">☪</span>
                <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-gold-400" />
              </div>
            </div>

            {/* 'Aujourd'hui c'est Tabaski' Premium Medallion replacing Countdown */}
            <div className="w-full flex justify-center mb-6">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden w-full max-w-md rounded-2xl p-4 bg-gradient-to-b from-[#18150f] to-[#0d0c09] border border-gold-400/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.4)] text-center group"
              >
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
                
                {/* Glowing gold backwaves */}
                <span className="absolute -right-10 -top-10 w-24 h-24 bg-gradient-to-r from-gold-400 to-amber-700 opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity" />
                <span className="absolute -left-10 -bottom-10 w-24 h-24 bg-gradient-to-r from-amber-700 to-gold-400 opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity" />

                <div className="relative flex flex-col items-center">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C5A028] flex items-center gap-1.5 mb-1 font-bold">
                    <Clock className="w-3 h-3 animate-spin duration-3000 text-gold-400" /> CELEBRATION SOLENNELLE
                  </span>
                  <p className="text-lg font-bold font-serif gold-gradient-text tracking-wide mb-1">
                    Aujourd'hui c'est Tabaski !
                  </p>
                  <div className="flex items-center gap-1 text-xs text-gold-200/80 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#C5A028]" />
                    <span>Mercredi 27 Mai 2026</span>
                    <span className="mx-1 text-gold-700/60">•</span>
                    <span className="text-gray-400">10 Dhou al-Hijjah 1447 AH</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Centerpiece: Beautiful Ram/Sheep illustration in a premium glowing ring frame */}
            <div className="relative w-full max-w-xs aspect-square p-2 flex items-center justify-center mb-6 group">
              {/* Rotating geometric patterns around image container */}
              <div className="absolute inset-0 border border-dashed border-gold-500/40 rounded-full animate-spin [animation-duration:40s]" />
              <div className="absolute inset-2 border border-double border-gold-600/30 rounded-full animate-spin [animation-duration:25s] [animation-direction:reverse]" />
              
              {/* Core glow background of ram */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-b from-gold-950/45 to-black border border-gold-400/30 shadow-[0_0_50px_rgba(223,178,33,0.12)] overflow-hidden" />

              {/* Real Artwork Sheep Illustration with custom glow from design instructions */}
              <div className="relative z-10 w-[82%] h-[82%] rounded-full overflow-hidden border border-gold-400/40 p-1 flex items-center justify-center bg-black/45">
                {/* Fallback Vector background design visible while loading or if image fails */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#15120e] p-4 text-center">
                  <span className="text-4xl filter drop-shadow-[0_0_8px_rgba(239,186,41,0.6)] animate-pulse">🐑</span>
                  <p className="text-[10px] text-gold-400 uppercase tracking-widest mt-1.5 font-sans font-semibold">ALL GRAPHICS</p>
                  <p className="text-[9px] text-zinc-500 font-serif italic">Mouton Premium</p>
                </div>

                <img
                  src={sheepSrc}
                  onError={() => {
                    if (sheepSrc !== '/tabaski_sheep_1779822617267.png') {
                      setSheepSrc('/tabaski_sheep_1779822617267.png');
                    } else if (sheepSrc !== '/src/assets/images/tabaski_sheep_1779822617267.png') {
                      setSheepSrc('/src/assets/images/tabaski_sheep_1779822617267.png');
                    }
                  }}
                  alt="Illustration Premium Ram Mouton de Tabaski ALL GRAPHICS"
                  className="absolute inset-1 w-[calc(100%-8px)] h-[calc(100%-8px)] object-cover rounded-full select-none transform transition-transform duration-700 group-hover:scale-105 sheep-glow z-10"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Mini Golden Badges */}
              <div className="absolute bottom-2 right-6 z-20 w-8 h-8 rounded-full bg-zinc-900 border border-gold-400 flex items-center justify-center shadow-md select-none">
                <span className="text-gold-400 text-xs">⭐</span>
              </div>
              <div className="absolute top-2 left-6 z-20 w-8 h-8 rounded-full bg-zinc-900 border border-gold-400 flex items-center justify-center shadow-md select-none">
                <span className="text-gold-400 text-xs font-bold">☪</span>
              </div>
            </div>

            {/* Custom Interactive Quotes selection tabs */}
            <div className="w-full mb-6">
              <span className="block text-center text-xs text-zinc-400 uppercase tracking-widest font-mono mb-2.5">
                Choisir une bénédiction :
              </span>
              <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
                {TABASKI_BLESSINGS.map((blessing) => {
                  const isSelected = activeBlessing.id === blessing.id;
                  return (
                    <button
                      key={blessing.id}
                      onClick={() => {
                        setActiveBlessing(blessing);
                        try { fireCenterBurst(); } catch (e) {}
                      }}
                      className={`text-left p-2 px-3 rounded-lg border transition-all text-xs flex flex-col justify-between ${
                        isSelected
                          ? "bg-gold-950/80 border-gold-400 text-gold-200 shadow-md shadow-gold-950/50"
                          : "bg-black/40 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      }`}
                    >
                      <span className="font-semibold block truncate">{blessing.theme}</span>
                      <span className="text-[9px] text-[#bf9212] tracking-wider mt-1">{blessing.tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message Display Area */}
            <div className="relative w-full overflow-hidden p-6 rounded-2xl bg-gradient-to-b from-[#090807] to-black border border-zinc-800 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-gold-300 via-gold-500 to-gold-800" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBlessing.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Quotes Icon decorative */}
                  <span className="font-serif text-4xl text-gold-500/25 absolute right-4 top-2 leading-none">“</span>
                  
                  <p className="font-sans text-sm md:text-base leading-relaxed text-zinc-200 italic font-light tracking-wide pt-1">
                    {activeBlessing.text}
                  </p>
                  
                  <div className="mt-4 pt-3 border-t border-zinc-900 flex justify-between items-center text-xs">
                    <span className="text-gold-500 font-serif tracking-widest font-bold">ALL GRAPHICS</span>
                    <span className="text-zinc-500 text-[10px] font-mono">Voeu de Tabaski 2026</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Confetti celebration triggers */}
            <div className="w-full mt-7">
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(223,178,33,0.3)" }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCelebrate}
                className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-gold-600 via-gold-400 to-gold-700 hover:from-gold-500 hover:to-gold-600 text-black uppercase tracking-wider relative overflow-hidden flex items-center justify-center gap-2 shadow-lg shadow-gold-700/20"
              >
                {/* Visual shine shimmer element */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] animate-[shimmer_3s_infinite]" />
                <span className="text-base">🎉</span>
                <span>Célébrer &amp; Confettis</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Interactive Personalized link generation card */}
          <motion.div
            variants={itemVariants}
            className="w-full bg-zinc-950/80 rounded-[22px] border border-zinc-800/80 p-5 md:p-6 shadow-xl flex flex-col gap-4"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gold-950/70 border border-gold-500/30 flex items-center justify-center text-gold-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gold-300 font-serif">Personnalisez cette carte</h3>
                <p className="text-xs text-zinc-400">Entrez votre nom pour partager des vœux uniques à vos proches</p>
              </div>
            </div>

            <div className="flex gap-2.5">
              <div className="relative flex-1">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Ex: Idrissa, Awa, ... "
                  value={customInputName}
                  onChange={(e) => setCustomInputName(e.target.value)}
                  maxLength={25}
                  className="w-full pl-9 pr-4 py-3 bg-black/60 rounded-xl border border-zinc-800 placeholder-zinc-600 focus:outline-none focus:border-gold-500 text-sm font-medium focus:ring-1 focus:ring-gold-500 transition-all text-white"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCopyLink}
                className="px-5 bg-[#141210] hover:bg-[#1a1714] border border-gold-400/30 text-gold-300 hover:text-gold-200 rounded-xl font-medium text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Créer le lien</span>
                <span className="sm:hidden">Créer</span>
              </motion.button>
            </div>

            {customInputName.trim() && (
              <p className="text-[11px] text-[#bf9212] italic text-center animate-pulse">
                Aperçu : Votre lien personnalisé inclura le nom : &quot;{customInputName.trim()}&quot; !
              </p>
            )}
          </motion.div>

          {/* Sharing Buttons block */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-3"
          >
            <span className="text-center text-xs text-zinc-500 uppercase tracking-widest font-mono">
              Partager les vœux :
            </span>

            {/* Main WhatsApp Button (Green accent) */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleShareWhatsApp}
              className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-black font-semibold rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-green-500/10 transition-colors"
            >
              <MessageCircle className="w-5 h-5 fill-black text-[#25D366]" />
              <span>Partager sur WhatsApp</span>
            </motion.button>

            {/* Premium TikTok Portfolio Follow Button */}
            <motion.a
              whileHover={{ scale: 1.02, boxShadow: "0 0 15px rgba(197, 160, 40, 0.25)" }}
              whileTap={{ scale: 0.98 }}
              href="https://www.tiktok.com/@all_graphics70?_r=1&_t=ZS-96gthLjoLBo"
              target="_blank"
              rel="noreferrer"
              className="w-full mt-1.5 py-3 px-4 bg-black/80 hover:bg-black border border-gold-400 text-gold-200 font-semibold rounded-xl flex items-center justify-center gap-2.5 shadow-md transition-all text-xs uppercase tracking-widest font-mono"
            >
              <Music className="w-4 h-4 text-gold-400 animate-pulse" />
              <span>Suivre notre portfolio sur TikTok ✨</span>
            </motion.a>
          </motion.div>

          {/* ALL GRAPHICS Developer / Creative Showcase Area */}
          <motion.div
            variants={itemVariants}
            className="w-full bg-gradient-to-b from-[#0e0c0a] to-[#000000] rounded-[24px] border border-gold-500/30 p-6 md:p-8 mt-4 shadow-xl flex flex-col items-center"
          >
            {/* Elegant Header for ALL GRAPHICS Showcase */}
            <div className="flex flex-col items-center text-center mb-6">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#a88220]">STUDIO CRÉATIF DIGITAL</span>
              <h2 className="font-serif font-bold text-2xl text-center gold-gradient-text tracking-wide mt-1">
                ALL GRAPHICS
              </h2>
              <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mt-2" />
              <p className="text-zinc-400 text-xs mt-3 max-w-sm leading-relaxed font-light">
                Nous fusionnons technologie de pointe et art graphique haut de gamme pour concevoir des expériences mémorables et propulser vos marques.
              </p>
            </div>

            {/* List of services requested: Graphic Design, Web Development, Mobile Apps, Branding */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
              {SERVICE_ITEMS.map((service) => (
                <div
                  key={service.id}
                  className="group bg-black/40 p-4 border border-zinc-800/60 hover:border-gold-500/40 rounded-xl transition-all duration-300 flex gap-3.5 hover:bg-gradient-to-tr hover:from-zinc-950 hover:to-[#17140f] hover:translate-y-[-2px] shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold-950/65 border border-gold-400/20 flex items-center justify-center shrink-0 group-hover:border-gold-400/40 group-hover:bg-gold-950/90 transition-all">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gold-200 group-hover:text-gold-300 transition-colors font-serif uppercase tracking-wider">
                      {service.title}
                    </h4>
                    <p className="text-xs text-zinc-400 group-hover:text-zinc-300 leading-relaxed font-light mt-1">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact ALL GRAPHICS Action Line */}
            <div className="w-full mt-6 pt-5 border-t border-zinc-900 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-zinc-400">
              <a 
                href="https://wa.me/22375511005"
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center sm:justify-start gap-1.5 hover:text-gold-300 transition-colors text-zinc-300"
              >
                <Phone className="w-4 h-4 text-gold-400 animate-pulse shrink-0" />
                <span>+223 75511005</span>
              </a>
              <a 
                href="mailto:mohamedberthe422@gmail.com" 
                className="flex items-center justify-center sm:justify-start gap-1.5 hover:text-gold-300 transition-colors text-zinc-300"
              >
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="truncate">mohamedberthe422@gmail.com</span>
              </a>
              <span className="flex items-center justify-center sm:justify-start gap-1.5 text-zinc-300">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Kalaban coro, Bamako</span>
              </span>
              <a 
                href="https://www.tiktok.com/@all_graphics70?_r=1&_t=ZS-96gthLjoLBo"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center sm:justify-start gap-1.5 hover:text-gold-300 transition-colors text-zinc-300 font-semibold"
              >
                <Music className="w-4 h-4 text-gold-400 shrink-0 animate-bounce [animation-duration:3s]" />
                <span>TikTok : @all_graphics70</span>
              </a>
            </div>
          </motion.div>

        </motion.div>

        {/* Elegant design credentials footer */}
        <footer className="mt-16 text-center select-none text-xs">
          <p className="text-zinc-500 tracking-wider">
            © 2026 Bonne Fête de Tabaski • Tous droits réservés.
          </p>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="inline-flex items-center gap-1.5 mt-2.5 px-4 py-1.5 bg-zinc-900/60 backdrop-blur rounded-full border border-zinc-850"
          >
            <span className="text-zinc-500">Développé par</span>
            <span className="gold-gradient-text font-serif font-black tracking-widest text-sm">ALL GRAPHICS</span>
          </motion.div>
          <div className="flex justify-center gap-4 mt-4 font-mono text-[10px] text-[#bf9212] tracking-wider">
            <span>DESIGN PREMIUM</span>
            <span>•</span>
            <span>GRAPHISME 3D</span>
            <span>•</span>
            <span>WEB INNOVANT</span>
          </div>
        </footer>
      </div>

      {/* Elegant Toast Notifications overlay */}
      <AnimatePresence>
        {isToastOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 p-4 px-6 bg-[#161411] border-2 border-gold-400 rounded-xl shadow-2xl shadow-gold-500/10 flex items-center gap-3 backdrop-blur-md max-w-sm select-none"
          >
            <CheckCircle className="w-5 h-5 text-gold-400 shrink-0" />
            <p className="text-xs font-semibold text-gold-100 uppercase tracking-wide leading-normal">
              {toastMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
