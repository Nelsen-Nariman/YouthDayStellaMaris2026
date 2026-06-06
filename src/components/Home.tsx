import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const oO = new Date("2026-08-01T00:00:00");
const rO = "/assets/poster_calling_all_sponsor.jpeg";
const ux = "/assets/ilustrasi_senara.png";

export default function Home() {
  const [activeUser, setActiveUser] = useState<string>(() => {
    return localStorage.getItem("smyd_user") || "";
  });
  const [tempName, setTempName] = useState<string>(() => {
    return localStorage.getItem("smyd_user") || "";
  });
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(() => {
    return !localStorage.getItem("smyd_user");
  });
  const [activeDetailSection, setActiveDetailSection] = useState<string | null>(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [stage1Done, setStage1Done] = useState(
    () => localStorage.getItem("smyd_seed_stage1") === "done"
  );
  const [stage2Done, setStage2Done] = useState(
    () => localStorage.getItem("smyd_seed_stage2") === "done"
  );

  const isAfterStageDate = new Date() >= oO;

  const completeStage1 = () => {
    localStorage.setItem("smyd_seed_stage1", "done");
    setStage1Done(true);
  };

  const completeStage2 = () => {
    localStorage.setItem("smyd_seed_stage2", "done");
    setStage2Done(true);
  };

  useEffect(() => {
    const targetDate = new Date("2026-08-21T00:00:00");
    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCloseWelcome = () => {
    const trimmed = tempName.trim();
    if (trimmed) {
      localStorage.setItem("smyd_user", trimmed);
      setActiveUser(trimmed);
    } else {
      localStorage.removeItem("smyd_user");
      setActiveUser("");
    }
    setIsWelcomeOpen(false);
  };

  const handleClearUser = () => {
    localStorage.removeItem("smyd_user");
    setActiveUser("");
    setTempName("");
    setIsWelcomeOpen(true);
  };

  const closeDetail = () => setActiveDetailSection(null);

  const bounceAnim = { animation: "bounce2 2s infinite" };
  const cloudAnim = { animation: "cloudMove 10s infinite ease-in-out" };
  const leafAnim = { animation: "leafFloat 4s infinite ease-in-out" };

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans">
      {/* GLOBAL BACKGROUND IMAGE WITH TRANSPARENCY */}
      <div 
        className="fixed inset-0 -z-10 pointer-events-none opacity-[0.65] bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: "url('/assets/Background.png')" }}
      />
      {/* HEADER NAVIGATION (ELEGANT NAVY AND GREEN BAR) */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-[var(--navy)] to-[#153e62] px-4 md:px-8 py-3.5 shadow-md select-none text-white border-b-2 border-[var(--green-light)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          
          {/* Logo and Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="bg-white p-1 rounded-full border border-[var(--gold)] transition-all group-hover:scale-105 w-9 h-9 flex items-center justify-center overflow-hidden shadow">
              <img src={ux} alt="Senara Mascot" className="w-8 h-8 object-contain" />
            </div>
            <div className="text-left">
              <div className="font-heading font-black text-white text-xs md:text-sm leading-none tracking-wider">
                STELLA MARIS
              </div>
              <span className="text-[8px] font-mono font-extrabold text-[var(--gold)] tracking-widest uppercase block mt-1">
                // YOUTH DAY 2026 //
              </span>
            </div>
          </a>

          {/* Nav list */}
          <nav className="hidden lg:flex items-center gap-6 text-slate-200 text-xs font-black tracking-widest uppercase">
            <a href="#acara" className="hover:text-[var(--gold)] transition-colors">// PILAR ACARA</a>
            <a href="#mascot" className="hover:text-[var(--gold)] transition-colors">// MASCOT</a>
            <a href="#timeline" className="hover:text-[var(--gold)] transition-colors">// TIMELINE</a>
            <a href="#register" className="hover:text-[var(--gold)] transition-colors">// DAFTAR</a>
            <a href="#sponsor" className="hover:text-[var(--gold)] transition-colors">// SPONSOR</a>
          </nav>

          {/* Personalized badge / Greeting */}
          <div className="flex items-center gap-2">
            {activeUser ? (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase text-gray-200 font-mono hidden sm:inline">
                  Hai, : <strong className="text-[var(--gold)] bg-black/20 px-2.5 py-1 border border-[var(--gold)] ml-1 max-w-[120px] inline-block truncate align-bottom">{activeUser}</strong> 🌱
                </span>
                <span className="text-[10px] sm:hidden font-extrabold text-[var(--gold)] font-mono bg-black/20 px-2 py-0.5 border border-[var(--gold)] rounded">
                  {activeUser}
                </span>
                <button
                  onClick={handleClearUser}
                  title="Ganti Nama User"
                  className="bg-white/10 hover:bg-white/20 border border-[var(--gold)] text-white font-extrabold text-[9px] px-2.5 py-1.5 rounded cursor-pointer transition uppercase font-mono tracking-widest"
                >
                  RESET
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setTempName("");
                  setIsWelcomeOpen(true);
                }}
                className="bg-gradient-to-r from-[var(--orange)] to-[var(--gold)] hover:scale-105 text-white font-extrabold px-3.5 py-2 text-[10px] tracking-widest uppercase rounded-full cursor-pointer transition-all shadow-sm"
              >
                MASUK / SET NAMA 👋
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Welcome Modal */}
      <AnimatePresence>
        {isWelcomeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-[520px] bg-white rounded-3xl shadow-2xl overflow-y-auto max-h-[90vh]"
              data-testid="welcome-modal"
            >
              <div className="bg-gradient-to-b from-[var(--navy)] to-[var(--green-dark)] p-8 text-center text-white relative">
                <div style={bounceAnim} className="text-6xl mb-4">🌱</div>
                <h2 className="text-3xl font-bold font-heading mb-2">Hei! Selamat Datang! ✨</h2>
                <p className="text-white/80">Sebelum memulai, yuk kenalan dulu dengan Stella Maris Youth Day 2026!</p>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[var(--navy)] mb-3 font-heading">🌊 Apa itu Stella Maris Youth Day?</h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Youth Day adalah kegiatan pembinaan iman, kreativitas, dan kepedulian lingkungan bagi remaja Katolik melalui seminar, games, workshop, dan aksi nyata.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-gradient-to-br from-[#e8f5e9] to-[#e0f3ff] p-3 rounded-xl">
                    <div className="text-xs font-bold text-[var(--green-dark)] mb-1">📅 TANGGAL</div>
                    <div className="font-semibold text-sm">21 Agustus - 23 Agustus 2026</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#e8f5e9] to-[#e0f3ff] p-3 rounded-xl">
                    <div className="text-xs font-bold text-[var(--green-dark)] mb-1">📍 LOKASI</div>
                    <div className="font-semibold text-sm">Gereja Stella Maris, Pluit</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#e8f5e9] to-[#e0f3ff] p-3 rounded-xl">
                    <div className="text-xs font-bold text-[var(--green-dark)] mb-1">👥 PESERTA</div>
                    <div className="font-semibold text-sm">Remaja Kelas 7-12</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#e8f5e9] to-[#e0f3ff] p-3 rounded-xl">
                    <div className="text-xs font-bold text-[var(--green-dark)] mb-1">🎟️ COMMITMENT FEE</div>
                    <div className="font-semibold text-sm">Rp 30.000 - Rp 50.000</div>
                  </div>
                </div>
                <div className="border-l-4 border-[var(--green)] pl-4 py-2 mb-6 bg-gray-50 rounded-r-lg">
                  <p className="italic text-sm text-gray-600">
                    "Jangan seorang pun menganggap engkau rendah karena engkau muda. Jadilah teladan bagi orang-orang percaya, dalam perkataanmu, dalam tingkah lakumu, dalam kasihmu, dalam kesetiaanmu dan dalam kesucianmu." <br />
                    <span className="font-bold mt-1 block">– 1 Timotius 4:12</span>
                  </p>
                </div>

                <div className="mb-6 bg-gradient-to-br from-green-50 to-[#e0f3ff] border border-[var(--green-light)] p-5 rounded-2xl">
                  <label className="block text-xs font-bold text-[var(--navy)] uppercase mb-2 tracking-wider">
                    ✍️ TULISKAN NAMA PANGGILANMU:
                  </label>
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    placeholder="Yuk masukkan namamu..."
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl outline-none focus:border-[var(--green)] font-semibold text-[var(--navy)] transition-all placeholder-gray-400 shadow-inner"
                    data-testid="input-welcome-name"
                  />
                  <p className="text-[10px] text-gray-500 mt-1.5 italic">Nama ini akan digunakan untuk menyapamu di sepanjang website ini! ✨</p>
                </div>

                <button
                  onClick={handleCloseWelcome}
                  className="w-full py-4 bg-gradient-to-r from-[var(--green)] to-[var(--green-light)] text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-transform hover:-translate-y-1 cursor-pointer"
                  data-testid="btn-close-welcome"
                >
                  {tempName.trim() ? `🌱 Mulai Jelajahi, ${tempName.trim()}!` : "🌱 Ayo Mulai Jelajahi!"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative flex items-center justify-center pt-24 pb-14 overflow-hidden bg-gradient-to-b from-[#c8e8f5]/60 via-[#d0f0ff]/60 to-[#f5f0e0]/60 backdrop-blur-xs">
        <div style={cloudAnim} className="absolute top-20 left-10 text-6xl opacity-70">☁️</div>
        <div style={{ ...cloudAnim, animationDelay: "2s" }} className="absolute top-40 right-20 text-8xl opacity-60">☁️</div>
        <div style={{ ...cloudAnim, animationDelay: "4s" }} className="absolute top-1/2 left-1/4 text-7xl opacity-50">☁️</div>
        
        <div style={leafAnim} className="absolute top-32 left-1/3 text-4xl">🍃</div>
        <div style={{ ...leafAnim, animationDelay: "1s" }} className="absolute bottom-1/3 right-1/4 text-3xl">🍃</div>
        <div style={{ ...leafAnim, animationDelay: "2s" }} className="absolute top-1/4 right-1/3 text-5xl">🍃</div>
        <div style={{ ...leafAnim, animationDelay: "3s" }} className="absolute bottom-1/4 left-1/5 text-4xl">🍃</div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 flex flex-col items-center text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-white/85 backdrop-blur-sm border-2 border-[var(--green)] text-[var(--green-dark)] font-bold rounded-full shadow-sm text-sm tracking-widest">
            STELLA MARIS YOUTH DAY 2026
          </div>
          <h1 className="font-heading text-6xl md:text-8xl font-black text-[var(--navy)] mb-2 drop-shadow-sm leading-tight animate-fadeIn">
            SMYD 2026
          </h1>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-[var(--green-dark)] mb-8 animate-fadeIn">
            Bangga jadi Muda, Bangga jadi Katolik
          </h2>
          {activeUser && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/85 text-[var(--navy)] font-bold text-base px-6 py-2.5 rounded-full shadow-md mb-8 inline-flex items-center gap-2 border border-[var(--green-light)]"
            >
              <span>👋 Halo, <span className="text-[var(--green-dark)] font-black">{activeUser}</span>! Selamat menjelajahi SMYD 2026! 🌱</span>
            </motion.div>
          )}
          <div className="bg-white/80 backdrop-blur-md px-8 py-4 rounded-xl shadow-sm mb-12 max-w-2xl w-full border border-white/50">
            <p className="italic text-[var(--navy)] text-lg">"Bukan kamu yang memilih Aku, tetapi Akulah yang memilih kamu. Dan Aku telah menetapkan kamu, supaya kamu pergi dan menghasilkan buah dan buahmu itu tetap, supaya apa yang kamu minta kepada Bapa dalam nama-Ku, diberikan-Nya kepadamu."</p>
            <p className="font-bold text-[var(--green-dark)] mt-1">– Yohanes 15:16</p>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-4 mb-10 w-full max-w-3xl flex flex-col md:flex-row items-center justify-between gap-4 md:divide-x divide-gray-200">
            <div className="flex-1 text-center px-4 w-full">
              <div className="text-xs font-bold text-gray-500 mb-1">📅 TANGGAL</div>
              <div className="font-bold text-[var(--navy)] text-sm">21 - 23 Agustus 2026</div>
            </div>
            <div className="flex-1 text-center px-4 w-full border-t md:border-t-0 pt-4 md:pt-0">
              <div className="text-xs font-bold text-gray-500 mb-1">📍 LOKASI</div>
              <div className="font-bold text-[var(--navy)] text-sm">Gereja Stella Maris</div>
            </div>
            <div className="flex-1 text-center px-4 w-full border-t md:border-t-0 pt-4 md:pt-0">
              <div className="text-xs font-bold text-gray-500 mb-1">🕖 WAKTU</div>
              <div className="font-bold text-[var(--navy)] text-sm">07.00 – 17.00 WIB</div>
            </div>
            <div className="flex-1 text-center px-4 w-full border-t md:border-t-0 pt-4 md:pt-0">
              <div className="text-xs font-bold text-gray-500 mb-1">👥 PESERTA</div>
              <div className="font-bold text-[var(--navy)] text-sm">Umur 13 – 35 Tahun</div>
            </div>
          </div>

          <a
            href="#register"
            className="inline-block py-4 px-10 bg-gradient-to-r from-[var(--orange)] to-[var(--gold)] text-white font-bold rounded-full shadow-[0_8px_20px_rgba(232,114,42,0.4)] hover:shadow-[0_12px_25px_rgba(232,114,42,0.6)] transition-all hover:-translate-y-1 text-lg cursor-pointer"
          >
            🌱 Daftar Sekarang
          </a>
        </div>
      </section>

      {/* Mascot Section */}
      <section id="mascot" className="py-14 md:py-16 bg-gradient-to-b from-[#e8f5e9]/60 to-[#e0f3ff]/60 relative z-20 backdrop-blur-xs">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-sm font-bold text-[var(--green)] tracking-widest uppercase mb-2 block">MASKOT SMYD 2026</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--navy)]">Kenalan dengan Senara!</h2>
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
            <div className="w-full md:w-[46%] flex justify-center items-center">
              <img
                src={ux}
                alt="Senara - Maskot SMYD 2026"
                style={bounceAnim}
                className="w-full max-w-[320px] md:max-w-[380px] lg:max-w-[440px] drop-shadow-[0_25px_40px_rgba(74,140,63,0.4)] rounded-2xl object-contain transition-transform duration-500 hover:scale-[1.03]"
                data-testid="img-senara-mascot"
              />
            </div>
            <div className="w-full md:w-[54%]">
              <h3 className="text-3xl font-heading font-bold text-[var(--navy)] mb-6">Senara, si Benih Harapan</h3>
              <div className="bg-[var(--cream)] border-2 border-[var(--green)] p-6 rounded-tr-3xl rounded-bl-3xl rounded-br-3xl relative mb-6">
                <div className="absolute -left-3 top-0 w-0 h-0 border-t-[15px] border-t-[var(--cream)] border-l-[15px] border-l-transparent border-r-[15px] border-r-[var(--green)] z-10" />
                <p className="font-medium text-gray-800 italic">
                  {activeUser
                    ? `"Hei ${activeUser}! Aku Senara, si benih kecil yang penuh semangat! Aku akan menemani kamu sepanjang perjalanan SMYD 2026. Siap bertumbuh bersama? 🌱"`
                    : `"Hei! Aku Senara, si benih kecil yang penuh semangat! Aku akan menemani kamu sepanjang perjalanan SMYD 2026. Siap bertumbuh bersama? 🌱"`
                  }
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Senara berasal dari kata 'Sena' (bijak/semangat) dan 'Ara' (bumi/alam). Ia melambangkan semangat remaja Katolik yang bertumbuh dalam iman dan cinta lingkungan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Sections */}
      <section id="acara" className="py-14 md:py-16 bg-white/60 relative z-20 backdrop-blur-md">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-[var(--green)] tracking-widest uppercase mb-2 block">RANGKAIAN ACARA</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--navy)] mb-4">3 Pengalaman Seru Menantimu!</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami telah merancang berbagai kegiatan yang tidak hanya menyenangkan, tapi juga bermakna bagi pertumbuhan iman dan karaktermu.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-[var(--green-dark)] to-[var(--green)] p-6 text-white min-h-[176px] flex flex-col justify-between">
                <div>
                  <div className="text-4xl mb-4 bg-white/20 w-16 h-16 flex items-center justify-center rounded-2xl">🌱</div>
                  <h3 className="font-heading text-2xl font-bold mb-1">Seed of Faith</h3>
                </div>
                <p className="text-green-100 text-sm font-medium">Day 1</p>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <ul className="space-y-3 mb-6 text-gray-600 flex-1">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green)] mt-1">✓</span> Misa Pembukaan & Doa Bersama
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green)] mt-1">✓</span> Sesi Inspirasi dengan Pembicara Muda
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green)] mt-1">✓</span> Sharing Iman dalam Kelompok Kecil
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green)] mt-1">✓</span> Ice Breaking & Games Seru
                  </li>
                </ul>
                <div className="bg-gray-50 rounded-xl p-3 mb-6 flex items-center gap-3">
                  <span className="text-2xl">👨‍💼</span>
                  <div>
                    <div className="text-xs text-gray-500 font-bold">PEMANDU</div>
                    <div className="text-sm font-bold text-[var(--navy)]">Panitia SMYD 2026</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDetailSection("seed")}
                  className="w-full py-3 bg-[var(--cream)] text-[var(--green-dark)] font-bold rounded-xl hover:bg-[var(--green-dark)] hover:text-white transition-colors cursor-pointer"
                  data-testid="btn-detail-seed"
                >
                  Lihat Detail
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl shadow-lg border-t-8 border-t-blue-600 border-x border-b border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-[var(--navy)] to-blue-600 p-6 text-white min-h-[176px] flex flex-col justify-between">
                <div>
                  <div className="text-4xl mb-4 bg-white/20 w-16 h-16 flex items-center justify-center rounded-2xl">🌿</div>
                  <h3 className="font-heading text-2xl font-bold mb-1">Growth in Action</h3>
                </div>
                <p className="text-blue-200 text-sm font-medium">Day 2</p>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <ul className="space-y-3 mb-6 text-gray-600 flex-1">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span> Workshop Kreativitas & Seni
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span> Lomba Antar Komunitas
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span> Aksi Peduli Lingkungan
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span> Performance & Talents Show
                  </li>
                </ul>
                <div className="bg-gray-50 rounded-xl p-3 mb-6 flex items-center gap-3">
                  <span className="text-2xl">🎨</span>
                  <div>
                    <div className="text-xs text-gray-500 font-bold">PEMANDU</div>
                    <div className="text-sm font-bold text-[var(--navy)]">Tim Kreatif SMYD</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDetailSection("growth")}
                  className="w-full py-3 bg-[var(--cream)] text-[var(--navy)] font-bold rounded-xl hover:bg-[var(--navy)] hover:text-white transition-colors cursor-pointer"
                  data-testid="btn-detail-growth"
                >
                  Lihat Detail
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-[var(--green)] to-[var(--green-light)] p-6 text-white min-h-[176px] flex flex-col justify-between">
                <div>
                  <div className="text-4xl mb-4 bg-white/20 w-16 h-16 flex items-center justify-center rounded-2xl">🌎</div>
                  <h3 className="font-heading text-2xl font-bold mb-1 text-white leading-tight">Eco Warriors Challenge</h3>
                </div>
                <p className="text-green-100 text-sm font-medium">Day 3</p>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <ul className="space-y-3 mb-6 text-gray-600 flex-1">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green-dark)] mt-1">✓</span> Edukasi Lingkungan Hidup
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green-dark)] mt-1">✓</span> Tantangan Daur Ulang Kreatif
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green-dark)] mt-1">✓</span> Penanaman Pohon Bersama
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--green-dark)] mt-1">✓</span> Sertifikat Eco Warrior
                  </li>
                </ul>
                <div className="bg-gray-50 rounded-xl p-3 mb-6 flex items-center gap-3">
                  <span className="text-2xl">🌍</span>
                  <div>
                    <div className="text-xs text-gray-500 font-bold">PEMANDU</div>
                    <div className="text-sm font-bold text-[var(--navy)]">Tim Lingkungan SMYD</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDetailSection("eco")}
                  className="w-full py-3 bg-[var(--cream)] text-[var(--green)] font-bold rounded-xl hover:bg-[var(--green)] hover:text-white transition-colors cursor-pointer"
                  data-testid="btn-detail-eco"
                >
                  Lihat Detail
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {activeDetailSection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
              data-testid="detail-modal"
            >
              <div className={`p-6 text-white relative ${
                activeDetailSection === "seed"
                  ? "bg-gradient-to-r from-[var(--green-dark)] to-[var(--green)]"
                  : activeDetailSection === "growth"
                    ? "bg-gradient-to-r from-[var(--navy)] to-blue-600"
                    : "bg-gradient-to-r from-[var(--green)] to-[var(--green-light)]"
              }`}>
                <button
                  onClick={closeDetail}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/20 rounded-full hover:bg-white/40 transition-colors text-xl font-bold cursor-pointer"
                >
                  ×
                </button>
                <div className="flex items-center gap-4">
                  <div className="text-5xl" style={bounceAnim}>🌱</div>
                  <div>
                    <div className="text-xs font-bold tracking-widest text-white/80 mb-1 uppercase">
                      {activeDetailSection === "seed"
                        ? "DAY 1"
                        : activeDetailSection === "growth"
                          ? "DAY 2"
                          : "DAY 3"
                      }
                    </div>
                    <h2 className="font-heading text-3xl font-bold">
                      {activeDetailSection === "seed"
                        ? "Seed of Faith"
                        : activeDetailSection === "growth"
                          ? "Growth in Action"
                          : "Eco Warriors Challenge"
                      }
                    </h2>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto">
                {activeDetailSection === "seed" ? (
                  <div>
                    <div className="border-l-4 border-[var(--green)] bg-green-50 pl-4 py-3 mb-6 rounded-r-xl">
                      <p className="italic text-gray-700 text-sm">
                        "Iman sebesar biji sesawi pun dapat memindahkan gunung." – Matius 17:20
                      </p>
                    </div>
                    <div className="bg-[var(--cream)] p-4 rounded-xl mb-6 flex items-start gap-3">
                      <img
                        src={ux}
                        alt="Senara"
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <p className="text-sm text-[var(--navy)]">
                        <span className="font-bold">Senara bilang:</span>{" "}
                        "Yuk ikut perjalanan 3 tahap Claim Tanaman! Setiap tahap membutuhkan aksi nyata dari kamu. Siap? 🌱"
                      </p>
                    </div>

                    <p className="text-xs font-bold text-[var(--green)] tracking-widest uppercase mb-4">
                      Perjalanan Claim Tanaman
                    </p>

                    {/* Stage 1 */}
                    <div className="rounded-2xl border-2 border-[var(--green)] overflow-hidden mb-4">
                      <div className="bg-gradient-to-r from-[var(--green-dark)] to-[var(--green)] px-5 py-3 flex items-center gap-3">
                        <span className="text-xl">{stage1Done ? "✅" : "🌱"}</span>
                        <div>
                          <p className="text-xs text-green-100 font-bold tracking-widest uppercase">Tahap 1</p>
                          <p className="text-white font-bold text-sm">Buat Postingan Instagram</p>
                        </div>
                        {stage1Done && (
                          <span className="ml-auto bg-white text-[var(--green)] text-xs font-black px-3 py-1 rounded-full">
                            SELESAI ✓
                          </span>
                        )}
                      </div>
                      <div className="p-5 bg-white">
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                          Kunjungi highlight Instagram SMYD 2026, buat postingan <strong className="text-gray-800">"Add Yours"</strong> dan sertakan foto momen kamu saat claim tanaman!
                        </p>
                        <div className="bg-green-50 rounded-xl p-4 mb-4 space-y-2 text-sm text-gray-700 border border-green-100">
                          <p className="flex items-center gap-2"><span>📸</span> Buka link Instagram di bawah ini</p>
                          <p className="flex items-center gap-2"><span>➕</span> Tap <strong>"Add Yours"</strong> untuk bergabung</p>
                          <p className="flex items-center gap-2"><span>🌿</span> Upload foto momen claim tanaman kamu</p>
                          <p className="flex items-center gap-2"><span>🏷️</span> Tag <strong>@youthday.stellamaris</strong></p>
                        </div>
                        <a
                          href="https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MDkxMzUwMDY4MjQ4MzQy?story_media_id=3908636173631149942&igsh=MXczdjZibXBoMjBmNw=="
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white mb-4 cursor-pointer"
                          style={{
                            background: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
                          }}
                          data-testid="btn-seed-instagram-cta"
                        >
                          📸 Buka Instagram – Add Yours
                        </a>
                        {stage1Done ? (
                          <div className="flex items-center gap-2 text-[var(--green)] font-bold text-sm bg-green-50 p-3 rounded-xl border border-green-100">
                            <span>✅</span> Tahap 1 sudah selesai! Lanjut ke Tahap 2.
                          </div>
                        ) : (
                          <label
                            className="flex items-start gap-3 cursor-pointer bg-green-50 p-3 rounded-xl border border-green-200"
                            data-testid="checkbox-stage1"
                          >
                            <input
                              type="checkbox"
                              className="mt-1 w-5 h-5 flex-shrink-0 accent-[var(--green)] cursor-pointer"
                              onChange={(e) => {
                                e.target.checked && completeStage1();
                              }}
                            />
                            <span className="text-sm text-gray-700 leading-snug">
                              Saya sudah membuat postingan Instagram "Add Yours" dan siap lanjut ke Tahap 2!
                            </span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Stage 2 */}
                    {(() => {
                      const isUnlockingStage2 = stage1Done && isAfterStageDate;
                      return (
                        <div className={`rounded-2xl border-2 overflow-hidden mb-4 ${isUnlockingStage2 ? "border-[var(--orange)]" : "border-gray-200"}`}>
                          <div className={`px-5 py-3 flex items-center gap-3 ${isUnlockingStage2 ? "bg-gradient-to-r from-[var(--orange)] to-[var(--gold)]" : "bg-gray-200"}`}>
                            <span className="text-xl">{stage2Done ? "✅" : isUnlockingStage2 ? "🔥" : "🔒"}</span>
                            <div>
                              <p className={`text-xs font-bold tracking-widest uppercase ${isUnlockingStage2 ? "text-orange-100" : "text-gray-500"}`}>Tahap 2</p>
                              <p className={`font-bold text-sm ${isUnlockingStage2 ? "text-white" : "text-gray-400"}`}>Konfirmasi & Dokumentasi</p>
                            </div>
                            {stage2Done && (
                              <span className="ml-auto bg-white text-[var(--orange)] text-xs font-black px-3 py-1 rounded-full">
                                SELESAI ✓
                              </span>
                            )}
                          </div>
                          <div className="p-5 bg-white">
                            {isUnlockingStage2 ? (
                              stage2Done ? (
                                <div className="flex items-center gap-2 text-[var(--orange)] font-bold text-sm bg-orange-50 p-3 rounded-xl border border-orange-100">
                                  <span>✅</span> Tahap 2 sudah selesai! Lanjut ke Tahap 3.
                                </div>
                              ) : (
                                <div>
                                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                                    Konfirmasi kehadiranmu dan unggah dokumentasi momen spesial bersama tanamanmu!
                                  </p>
                                  <label
                                    className="flex items-start gap-3 cursor-pointer bg-orange-50 p-3 rounded-xl border border-orange-200"
                                    data-testid="checkbox-stage2"
                                  >
                                    <input
                                      type="checkbox"
                                      className="mt-1 w-5 h-5 flex-shrink-0 accent-orange-500 cursor-pointer"
                                      onChange={(e) => {
                                        e.target.checked && completeStage2();
                                      }}
                                    />
                                    <span className="text-sm text-gray-700 leading-snug">
                                      Saya sudah mendokumentasikan momen bersama tanaman dan siap lanjut ke Tahap 3!
                                    </span>
                                  </label>
                                </div>
                              )
                            ) : (
                              <div className="text-center py-4 text-gray-400">
                                <p className="text-3xl mb-2">🔒</p>
                                <p className="text-sm font-bold text-gray-500">Belum Terbuka</p>
                                <div className="mt-3 space-y-1 text-xs text-gray-400">
                                  {!stage1Done && <p>• Selesaikan <strong>Tahap 1</strong> terlebih dahulu</p>}
                                  {!isAfterStageDate && <p>• Tersedia setelah <strong>31 Juli 2026</strong></p>}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Stage 3 */}
                    {(() => {
                      const isUnlockingStage3 = stage2Done && isAfterStageDate;
                      return (
                        <div className={`rounded-2xl border-2 overflow-hidden mb-6 ${isUnlockingStage3 ? "border-[#7C3AED]" : "border-gray-200"}`}>
                          <div className={`px-5 py-3 flex items-center gap-3 ${isUnlockingStage3 ? "bg-gradient-to-r from-[#7C3AED] to-[#EC4899]" : "bg-gray-200"}`}>
                            <span className="text-xl">{isUnlockingStage3 ? "🎉" : "🔒"}</span>
                            <div>
                              <p className={`text-xs font-bold tracking-widest uppercase ${isUnlockingStage3 ? "text-purple-100" : "text-gray-500"}`}>Tahap 3</p>
                              <p className={`font-bold text-sm ${isUnlockingStage3 ? "text-white" : "text-gray-400"}`}>Panen & Sertifikasi</p>
                            </div>
                          </div>
                          <div className="p-5 bg-white">
                            {isUnlockingStage3 ? (
                              <div>
                                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                                  Selamat! Kamu telah menyelesaikan perjalanan Claim Tanaman. Datang ke SMYD 2026 untuk menerima sertifikat Eco Warrior-mu! 🌱
                                </p>
                                <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-100">
                                  <p className="text-2xl mb-1">🏅</p>
                                  <p className="font-bold text-purple-700 text-sm">Kamu adalah Eco Warrior SMYD 2026!</p>
                                  <p className="text-xs text-gray-500 mt-1">Tunjukkan halaman ini kepada panitia saat event.</p>
                                </div>
                              </div>
                            ) : (
                              <div className="text-center py-4 text-gray-400">
                                <p className="text-3xl mb-2">🔒</p>
                                <p className="text-sm font-bold text-gray-500">Belum Terbuka</p>
                                <div className="mt-3 space-y-1 text-xs text-gray-400">
                                  {!stage2Done && <p>• Selesaikan <strong>Tahap 2</strong> terlebih dahulu</p>}
                                  {!isAfterStageDate && <p>• Tersedia setelah <strong>31 Juli 2026</strong></p>}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    <button
                      onClick={() => {
                        closeDetail();
                        document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full py-4 bg-gradient-to-r from-[var(--green)] to-[var(--green-light)] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
                      data-testid="btn-seed-daftar"
                    >
                      🌱 Daftar SMYD 2026 Sekarang
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="border-l-4 border-[var(--green)] bg-blue-50/50 pl-4 py-3 mb-8 rounded-r-xl border-green-500">
                      {activeDetailSection === "growth" && (
                        <p className="italic text-gray-700 text-sm">"Iman tanpa perbuatan adalah mati." – Yakobus 2:26</p>
                      )}
                      {activeDetailSection === "eco" && (
                        <p className="italic text-gray-700 text-sm">
                          "Tuhan Allah mengambil manusia itu dan menempatkannya dalam taman Eden untuk mengusahakan dan memelihara taman itu." – Kejadian 2:15
                        </p>
                      )}
                    </div>

                    <div className="bg-[var(--cream)] p-4 rounded-xl mb-8 relative border border-amber-100">
                      <p className="text-sm font-medium text-[var(--navy)]">
                        <span className="font-bold">Senara bilang:</span>{" "}
                        {activeDetailSection === "growth" &&
                          "Waktunya bersinar! Tunjukkan bakatmu dan bagaimana kamu bisa membawa dampak positif bagi orang lain."}
                        {activeDetailSection === "eco" &&
                          "Bumi adalah rumah kita bersama. Yuk, belajar cara merawatnya dengan aksi-aksi kecil yang berarti!"}
                      </p>
                    </div>

                    <h4 className="font-bold text-[var(--navy)] mb-4">Kegiatan Detail:</h4>
                    <ul className="space-y-4 mb-8">
                      {activeDetailSection === "growth" && (
                        <>
                          <li className="flex gap-3">
                            <span className="text-xl">🎭</span>
                            <p>
                              <strong className="text-gray-800">Workshop & Seni:</strong> Kelas singkat tentang berbagai skill kreatif.
                            </p>
                          </li>
                          <li className="flex gap-3">
                            <span className="text-xl">🏆</span>
                            <p>
                              <strong className="text-gray-800">Lomba Komunitas:</strong> Tantangan seru antar wilayah/paroki.
                            </p>
                          </li>
                          <li className="flex gap-3">
                            <span className="text-xl">🎤</span>
                            <p>
                              <strong className="text-gray-800">Talent Show:</strong> Penampilan bakat dari peserta SMYD.
                            </p>
                          </li>
                          <div className="mt-6 bg-gradient-to-r from-blue-500 via-indigo-500 to-[#1e40af] p-[2px] rounded-2xl">
                            <div className="bg-white rounded-[14px] p-5">
                              <h5 className="font-bold flex items-center gap-2 mb-2 text-[var(--navy)]">
                                <span className="text-blue-500">📸</span> Instagram Challenge
                              </h5>
                              <p className="text-sm text-gray-600 mb-4">
                                Post karya kreatifmu dan tag @youthday.stellamaris untuk memenangkan doorprize menarik!
                              </p>
                              <a
                                href="https://www.instagram.com/youthday.stellamaris?igsh=Mjg3Z2Zqczd4a2th"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block py-2 px-6 bg-gray-100 text-gray-800 font-bold rounded-lg hover:bg-gray-200 transition-colors text-sm cursor-pointer"
                              >
                                Kunjungi Instagram
                              </a>
                            </div>
                          </div>
                        </>
                      )}

                      {activeDetailSection === "eco" && (
                        <>
                          <li className="flex gap-3">
                            <span className="text-xl">♻️</span>
                            <p>
                              <strong className="text-gray-800">Daur Ulang Kreatif:</strong> Mengubah barang bekas menjadi benda berharga.
                            </p>
                          </li>
                          <li className="flex gap-3">
                            <span className="text-xl">🌳</span>
                            <p>
                              <strong className="text-gray-800">Aksi Tanam Pohon:</strong> Secara simbolis menanam bibit harapan untuk bumi.
                            </p>
                          </li>
                          <li className="flex gap-3">
                            <span className="text-xl">📜</span>
                            <p>
                              <strong className="text-gray-800">Sertifikasi:</strong> Mendapat gelar kehormatan 'SMYD Eco Warrior'.
                            </p>
                          </li>
                        </>
                      )}
                    </ul>

                    <button
                      onClick={() => {
                        closeDetail();
                        document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full py-4 bg-gradient-to-r from-[var(--green)] to-[var(--green-light)] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
                    >
                      Daftar Sekarang
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timeline Section */}
      <section id="timeline" className="py-14 md:py-16 bg-gradient-to-b from-[#e8f5e9]/60 to-[#f5f0e0]/60 relative z-20 backdrop-blur-xs">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-[var(--green)] tracking-widest uppercase mb-2 block">PERJALANAN SMYD 2026</span>
            <h2 className="text-4xl font-heading font-bold text-[var(--navy)] mb-4">Catat Tanggal Pentingnya!</h2>
            <p className="text-gray-600">Jangan sampai terlewat momen berharga ini.</p>
          </div>
          <div className="relative border-l-4 border-[var(--green)] ml-4 md:ml-12 space-y-12 pb-8">
            {/* Early Bird */}
            <div className="relative pl-8 md:pl-10">
              <div className="absolute -left-[22px] top-1 w-10 h-10 rounded-full bg-gradient-to-r from-[var(--gold)] to-yellow-300 border-4 border-white shadow-md flex items-center justify-center text-sm">
                🌟
              </div>
              <h3 className="text-2xl font-bold font-heading text-[var(--navy)]">Early Bird</h3>
              <p className="text-[var(--orange)] font-bold text-sm mb-2">06 Juni - 21 Juni 2026</p>
              <p className="text-gray-600 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                Pendaftaran Early Bird! Daftar lebih awal, dapat harga spesial.
              </p>
            </div>

            {/* Regular */}
            <div className="relative pl-8 md:pl-10">
              <div className="absolute -left-[22px] top-1 w-10 h-10 rounded-full bg-gradient-to-r from-[var(--green)] to-[var(--green-light)] border-4 border-white shadow-md flex items-center justify-center text-sm">
                🌱
              </div>
              <h3 className="text-2xl font-bold font-heading text-[var(--navy)]">Regular</h3>
              <p className="text-[var(--green)] font-bold text-sm mb-2">26 Juni - 26 Juli 2026</p>
              <p className="text-gray-600 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                Pendaftaran umum dibuka secara resmi bagi seluruh peserta.
              </p>
            </div>

            {/* Preparation */}
            <div className="relative pl-8 md:pl-10">
              <div className="absolute -left-[22px] top-1 w-10 h-10 rounded-full bg-gradient-to-r from-[var(--orange)] to-[var(--gold)] border-4 border-white shadow-md flex items-center justify-center text-sm">
                🔥
              </div>
              <h3 className="text-2xl font-bold font-heading text-[var(--navy)]">Inkubasi</h3>
              <p className="text-[var(--orange)] font-bold text-sm mb-2">31 Juli - Agustus 2026</p>
              <p className="text-gray-600 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                Masa Persiapan, briefing peserta & persiapan materi pra-event di komunitas masing-masing.
              </p>
            </div>

            {/* Event */}
            <div className="relative pl-8 md:pl-10">
              <div className="absolute -left-[26px] top-0 w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-4 border-white shadow-lg flex items-center justify-center text-lg animate-pulse">
                🎉
              </div>
              <h3 className="text-3xl font-bold font-heading text-purple-600 drop-shadow-sm">EVENT SMYD 2026!</h3>
              <p className="text-pink-600 font-bold text-sm mb-2">21 Agustus - 23 Agustus 2026</p>
              <p className="text-gray-800 font-medium bg-white border-2 border-purple-200 p-5 rounded-xl shadow-md">
                Hari yang kita tunggu-tunggu! Mari berkumpul, berbagi, dan bertumbuh bersama.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-14 md:py-16 bg-white/60 relative z-20 backdrop-blur-md">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-[var(--green)] tracking-widest uppercase mb-2 block">INFORMASI PRAKTIS</span>
            <h2 className="text-4xl font-heading font-bold text-[var(--navy)]">Semua yang Perlu Kamu Tahu</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-gradient-to-br from-[#f0f9ff] to-[#e8f5e9] p-6 rounded-2xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(33%-16px)] shadow-sm border border-blue-50 hover:-translate-y-1 transition-transform">
              <div className="text-4xl mb-4">📅</div>
              <h4 className="font-bold text-[var(--navy)] text-lg mb-2">Tanggal</h4>
              <p className="text-gray-600 text-sm">21 - 23 Agustus 2026</p>
            </div>
            <div className="bg-gradient-to-br from-[#f0f9ff] to-[#e8f5e9] p-6 rounded-2xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(33%-16px)] shadow-sm border border-blue-50 hover:-translate-y-1 transition-transform">
              <div className="text-4xl mb-4">📍</div>
              <h4 className="font-bold text-[var(--navy)] text-lg mb-2">Lokasi</h4>
              <p className="text-gray-600 text-sm">Gereja Stella Maris, Jl. Pluit Selatan Raya, Jakarta Utara</p>
            </div>
            <div className="bg-gradient-to-br from-[#f0f9ff] to-[#e8f5e9] p-6 rounded-2xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(33%-16px)] shadow-sm border border-blue-50 hover:-translate-y-1 transition-transform">
              <div className="text-4xl mb-4">⏰</div>
              <h4 className="font-bold text-[var(--navy)] text-lg mb-2">Waktu</h4>
              <p className="text-gray-600 text-sm">
                07.00 – 17.00 WIB <br />
                <span className="text-xs text-gray-500">(Check-in mulai 06.30)</span>
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#f0f9ff] to-[#e8f5e9] p-6 rounded-2xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(33%-16px)] shadow-sm border border-blue-50 hover:-translate-y-1 transition-transform">
              <div className="text-4xl mb-4">💰</div>
              <h4 className="font-bold text-[var(--navy)] text-lg mb-2">Commitment Fee</h4>
              <p className="text-gray-600 text-sm font-bold text-[var(--green-dark)]">
                Rp 30.000 <span className="text-xs font-normal text-gray-500">(Early Bird)</span>
              </p>
              <p className="text-gray-600 text-sm font-bold text-[var(--navy)] mt-1">
                Rp 50.000 <span className="text-xs font-normal text-gray-500">(Regular)</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps/Axioms Section */}
      <section className="py-14 md:py-16 bg-gradient-to-br from-[#1b4e7a]/85 to-[#2d6a2d]/85 text-white relative z-20 overflow-hidden backdrop-blur-xs">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--green-light)] opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-[var(--gold)] tracking-widest uppercase mb-2 block">THOUGHT TO ACTION</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Dari Pikiran ke Aksi Nyata</h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              SMYD 2026 bukan sekadar acara 1 hari, melainkan titik awal untuk sebuah perubahan yang berkelanjutan.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-sm">
              <div className="text-4xl mb-4">💭</div>
              <div className="text-[var(--gold)] font-bold text-sm mb-2">STEP 1</div>
              <h3 className="text-xl font-bold mb-2">Renungkan</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Refleksi mendalam tentang iman dan tanggung jawabmu sebagai orang muda Katolik di tengah dunia modern.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-sm">
              <div className="text-4xl mb-4">📝</div>
              <div className="text-[var(--sky2)] font-bold text-sm mb-2">STEP 2</div>
              <h3 className="text-xl font-bold mb-2">Rencanakan</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Buat rencana aksi konkret untuk perubahan nyata, mulai dari diri sendiri, keluarga, hingga paroki.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-sm">
              <div className="text-4xl mb-4">🤝</div>
              <div className="text-[var(--orange)] font-bold text-sm mb-2">STEP 3</div>
              <h3 className="text-xl font-bold mb-2">Bertindak</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Lakukan aksi nyata bersama komunitas. Jangan biarkan rencanamu hanya menjadi wacana di atas kertas.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-sm">
              <div className="text-4xl mb-4">🌱</div>
              <div className="text-[var(--green-light)] font-bold text-sm mb-2">STEP 4</div>
              <h3 className="text-xl font-bold mb-2">Tumbuh</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Evaluasi dan terus berkembang dalam iman & karya. Jadilah terang yang menginspirasi lebih banyak orang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-14 md:py-16 bg-gradient-to-b from-[#e0f3ff]/60 to-white/60 relative z-20 backdrop-blur-xs">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="text-sm font-bold text-[var(--navy)] tracking-widest uppercase mb-2 block">MUNDUR KE HARI H!</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--navy)] mb-12">SMYD 2026 Tinggal...</h2>
          <div className="flex justify-center items-center gap-2 md:gap-6 flex-wrap">
            <div className="bg-[var(--navy)] text-white w-20 h-24 md:w-32 md:h-36 flex flex-col items-center justify-center rounded-2xl shadow-xl">
              <span className="text-3xl md:text-6xl font-heading font-bold text-[var(--gold)]">
                {countdown.days.toString().padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-sm font-bold tracking-wider mt-1 md:mt-2">HARI</span>
            </div>
            <div className="text-2xl md:text-4xl font-bold text-[var(--navy)]">:</div>
            <div className="bg-[var(--navy)] text-white w-20 h-24 md:w-32 md:h-36 flex flex-col items-center justify-center rounded-2xl shadow-xl">
              <span className="text-3xl md:text-6xl font-heading font-bold text-[var(--gold)]">
                {countdown.hours.toString().padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-sm font-bold tracking-wider mt-1 md:mt-2">JAM</span>
            </div>
            <div className="text-2xl md:text-4xl font-bold text-[var(--navy)]">:</div>
            <div className="bg-[var(--navy)] text-white w-20 h-24 md:w-32 md:h-36 flex flex-col items-center justify-center rounded-2xl shadow-xl">
              <span className="text-3xl md:text-6xl font-heading font-bold text-[var(--gold)]">
                {countdown.minutes.toString().padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-sm font-bold tracking-wider mt-1 md:mt-2">MENIT</span>
            </div>
            <div className="text-2xl md:text-4xl font-bold text-[var(--navy)]">:</div>
            <div className="bg-[var(--navy)] text-white w-20 h-24 md:w-32 md:h-36 flex flex-col items-center justify-center rounded-2xl shadow-xl">
              <span className="text-3xl md:text-6xl font-heading font-bold text-[var(--gold)]">
                {countdown.seconds.toString().padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-sm font-bold tracking-wider mt-1 md:mt-2">DETIK</span>
            </div>
          </div>
        </div>
      </section>

      {/* Register Section */}
      <section id="register" className="py-14 md:py-16 bg-gradient-to-br from-[#e0f3ff]/60 to-[#e8f5e9]/60 relative z-20 backdrop-blur-md">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="text-sm font-bold text-[var(--green)] tracking-widest uppercase mb-2 block">DAFTAR SEKARANG</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--navy)] mb-12">Bergabunglah dalam Perjalanan Ini!</h2>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-white">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--navy)] mb-6">Siap Bertumbuh Bersama?</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Jangan lewatkan kesempatan untuk bertemu teman-teman baru, belajar hal baru, dan mengalami kasih Tuhan dengan cara yang fresh dan menyenangkan. Kuota terbatas, jadi pastikan kamu mengamankan tempatmu sekarang juga!
            </p>
            <a
              href="https://wa.me/6285157549442?text=Halo%20Panitia%20SMYD%202026!%20Saya%20ingin%20mendaftar%20sebagai%20peserta."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full md:w-auto py-5 px-12 bg-gradient-to-r from-[var(--orange)] to-[var(--gold)] text-white font-bold rounded-full shadow-[0_10px_25px_rgba(232,114,42,0.3)] hover:shadow-[0_15px_35px_rgba(232,114,42,0.4)] transition-all hover:-translate-y-1 text-xl mb-10 cursor-pointer"
              data-testid="btn-register-whatsapp"
            >
              🌱 Daftar via WhatsApp
            </a>
            <div className="pt-8 border-t border-gray-100 flex flex-wrap justify-center gap-3">
              <div className="bg-gray-50 px-4 py-2 rounded-full text-sm text-gray-700 font-medium flex items-center gap-2 border border-gray-100">
                <span className="text-lg">📱</span> WhatsApp: 0851-5754-9442
              </div>
              <div className="bg-gray-50 px-4 py-2 rounded-full text-sm text-gray-700 font-medium flex items-center gap-2 border border-gray-100">
                <span className="text-lg">📸</span> Instagram: @youthday.stellamaris
              </div>
              <div className="bg-gray-50 px-4 py-2 rounded-full text-sm text-gray-700 font-medium flex items-center gap-2 border border-gray-100">
                <span className="text-lg">📧</span> Email: smyd2026@gmail.com
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsor" className="py-14 md:py-16 bg-white/60 relative z-20 backdrop-blur-md">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <span className="text-sm font-bold text-[var(--green)] tracking-widest uppercase mb-2 block">DUKUNGAN</span>
          <h2 className="font-heading text-3xl md:text-4xl font-black text-[var(--navy)] mb-4">Sponsors & Media Partners</h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto mb-12">
            Jadilah bagian dari pergerakan iman dan kepedulian generasi muda Katolik Jakarta.
          </p>
          <div className="flex flex-col md:flex-row gap-10 items-center justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-72 md:w-[320px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100"
            >
              <img
                src={rO}
                alt="Calling Out Sponsors & Media Partners - SMYD 2026"
                className="w-full h-auto object-cover"
                data-testid="img-sponsor-flyer" 
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 text-left w-full"
            >
              <div className="bg-gradient-to-br from-[var(--sky)] via-white to-[#e8f5e9] rounded-3xl p-8 shadow-lg border border-[var(--sky)]">
                <h3 className="font-heading text-2xl font-black text-[var(--navy)] mb-4">Calling Out Sponsors!</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Partner with us for Stella Maris Youth Day and maximize your brand's visibility across a dedicated network of dynamic young adults and our vibrant parish community.
                </p>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-[var(--sky)]">
                  <p className="text-xs font-black text-[var(--navy)] tracking-widest uppercase mb-3">Get in touch:</p>
                  <div className="space-y-3">
                    <a
                      href="https://www.instagram.com/youthday.stellamaris?igsh=Mjg3Z2Zqczd4a2th"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm font-semibold text-[var(--navy)] hover:text-pink-600 transition-colors cursor-pointer"
                      data-testid="link-sponsor-instagram"
                    >
                      <span className="text-lg">📸</span>
                      <span>Instagram: <strong>@youthday.stellamaris</strong></span>
                    </a>
                    <a
                      href="https://wa.me/6287889101726?text=Halo%2C%20saya%20tertarik%20menjadi%20sponsor%2Fmedia%20partner%20SMYD%202026"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm font-semibold text-[var(--navy)] hover:text-[var(--green)] transition-colors cursor-pointer"
                      data-testid="link-sponsor-wa"
                    >
                      <span className="text-lg">📱</span>
                      <span>CP: <strong>0878-8910-1726</strong> – Laurentia</span>
                    </a>
                  </div>
                </div>
                <a
                  href="https://wa.me/6287889101726?text=Halo%20Laurentia%2C%20saya%20tertarik%20menjadi%20sponsor%2Fmedia%20partner%20SMYD%202026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-3 px-8 bg-gradient-to-r from-[var(--navy)] to-blue-700 text-white font-bold rounded-full shadow-md hover:shadow-xl transition-all hover:-translate-y-1 text-sm cursor-pointer"
                  data-testid="btn-sponsor-contact"
                >
                  📩 Hubungi Laurentia
                </a>
                <p className="mt-6 text-xs font-black text-[var(--navy)] tracking-wide italic">
                  "BANGGA JADI MUDA, BANGGA JADI KATOLIK!"
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--navy)] pt-16 pb-8 text-white/65 relative z-20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-4xl mb-6 opacity-50">🌱</div>
          <p className="text-sm mb-2">© 2026 Stella Maris Youth Day · Paroki Stella Maris, Pluit</p>
          <p className="text-xs">Dibuat dengan 🌱 oleh Tim Kreatif SMYD</p>
        </div>
      </footer>

      {/* Scroll to Top Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-[58px] h-[58px] bg-gradient-to-br from-[var(--green)] to-[var(--green-light)] rounded-full shadow-[0_5px_15px_rgba(74,140,63,0.5)] flex items-center justify-center text-3xl hover:shadow-[0_8px_25px_rgba(74,140,63,0.6)] transition-shadow cursor-pointer"
            style={bounceAnim}
            data-testid="btn-scroll-top"
          >
            🌱
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
