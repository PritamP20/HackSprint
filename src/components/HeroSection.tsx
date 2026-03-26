import { ChevronDown, MapPin, Calendar } from "lucide-react";
import qrImage from "@/assets/qr.jpeg";

const HeroSection = () => {
  return (
    <section className="min-h-screen font-squid text-white relative overflow-hidden flex items-center justify-center antialiased">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Red gradient vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, rgba(120,0,0,0.3) 0%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      {/* Corner glows */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-red-800/20 rounded-full blur-[160px]" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-red-900/15 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Event badge */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/60 text-xs tracking-wider">
            <Calendar size={12} className="text-squidPink" />
            March 23–25, 2026
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/60 text-xs tracking-wider">
            <MapPin size={12} className="text-squidPink" />
            Reva University, Bangalore
          </span>
        </div>

        {/* Title */}
        <div className="mb-8">
          <h1
            className="text-6xl md:text-8xl font-bold mb-4 font-orbitron tracking-tight leading-none select-none"
            style={{
              background: "linear-gradient(135deg, #FF4444 0%, #E01010 40%, #8B0000 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
              WebkitFontSmoothing: "antialiased",
            }}
          >
            HACKSPRINT 2025
          </h1>

          <p className="text-xl md:text-2xl text-white/75 mb-2 tracking-wide">
            A three-day tech extravaganza — code, compete, conquer
          </p>
          <p className="text-sm text-white/40 tracking-widest uppercase">
            ₹30,000 Prize Pool · Teams of 2 · ₹100 Registration
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-white/50 text-xs tracking-[0.2em] uppercase">Read the official challenge brief</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/problem-statements"
              className="group relative bg-squidPink text-white px-7 py-3 rounded-lg transition-all duration-300 font-medium tracking-wider text-sm hover:bg-red-600 hover:shadow-[0_0_24px_rgba(224,16,16,0.6)] hover:-translate-y-0.5"
            >
              PROBLEM STATEMENTS
            </a>
            <a
              href="#events"
              className="border border-white/20 text-white/80 px-7 py-3 rounded-lg hover:bg-white/10 hover:text-white hover:border-white/40 transition-all duration-300 font-medium tracking-wider text-sm"
            >
              EXPLORE EVENTS
            </a>
          </div>

          <div className="mt-4 bg-black/40 border border-red-700/30 rounded-2xl p-3 sm:p-4 backdrop-blur-sm">
            <p className="text-[10px] sm:text-xs text-white/60 tracking-[0.2em] uppercase mb-3">Scan QR</p>
            <img
              src={qrImage}
              alt="HackSprint QR code"
              className="w-36 h-36 sm:w-40 sm:h-40 object-cover rounded-lg border border-white/15 mx-auto"
            />
          </div>
        </div>

        {/* Scroll Down */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-white/40 hover:text-white/80 transition-colors duration-300 flex flex-col items-center gap-1">
            <span className="text-[10px] tracking-widest uppercase">Scroll</span>
            <ChevronDown size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
