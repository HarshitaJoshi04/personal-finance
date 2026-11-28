import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, WalletMinimal } from 'lucide-react';
import heroWoman from '../assets/hero-woman.webp';

const Home = () => {
  return (
    <div className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#050c1f] text-white">

      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_16%,#1d4fa8_0%,#0c255c_38%,#050c1f_78%)]" />

        <div className="absolute left-1/2 top-[18%] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,110,246,0.42),transparent_65%)] blur-3xl animate-light-drift" />

        <div className="absolute -left-44 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(29,78,180,0.45),transparent_70%)] blur-3xl animate-light-drift [animation-delay:2s]" />

        <div className="absolute -right-44 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(76,99,235,0.32),transparent_70%)] blur-3xl animate-light-drift [animation-delay:4s]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,8,23,0.05),rgba(2,8,23,0.6))]" />
      </div>

      {/* Header */}
      <header className="relative z-30 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">

        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-sm">
            <WalletMinimal className="h-4 w-4 text-white" />
          </span>

          <span className="text-sm font-bold tracking-tight text-white sm:text-base">
           Personal Expense Tracker<span className="text-blue-300">.</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            to="/login"
            className="text-xs font-medium text-white/60 transition-colors duration-300 hover:text-white sm:text-sm"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:border-white/70 hover:bg-white/10 sm:px-5 sm:text-sm"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Main Hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-5 pb-10 sm:px-8 lg:pb-10">

        <h1
          className="animate-hero-in mt-2 max-w-4xl text-center text-[2.55rem] font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          style={{ animationDelay: '120ms' }}
        >
          Modern Tools for
          <span className="block">Modern Finance</span>
        </h1>

        {/* Hero Image */}
        <div className="relative flex w-full flex-1 items-end justify-center pt-3 sm:pt-5">

          <div className="absolute bottom-[5%] left-1/2 h-24 w-[min(90%,32rem)] -translate-x-1/2 rounded-[100%] bg-blue-400/25 blur-3xl" />

          <img
            src={heroWoman}
            alt="Woman in a flowing white outfit raising her arm"
            className="animate-hero-reveal relative z-10 h-[42svh] min-h-[280px] w-auto max-w-full select-none object-contain object-bottom drop-shadow-[0_25px_55px_rgba(0,0,0,0.6)] sm:h-[50svh] lg:h-[52svh] lg:max-h-[560px]"
            style={{ animationDelay: '360ms' }}
          />

          {/* Payment Card */}
          <div className="absolute bottom-[13%] left-1/2 z-20 w-[240px] -translate-x-1/2 sm:bottom-[16%] sm:w-[300px] lg:bottom-[18%] lg:w-[360px]">

            <div className="animate-card-float" style={{ animationDelay: '1100ms' }}>

              <div className="relative aspect-[1.58/1] overflow-hidden rounded-[18px] border border-white/20 bg-gradient-to-br from-[#1b1d22] via-[#08090c] to-[#15171c] shadow-[0_35px_70px_-18px_rgba(0,0,0,0.95)]">

                <svg viewBox="0 0 320 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                  <defs>
                    <linearGradient id="cardDiagonal" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#8fa9ff" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  <path d="M205 -20 L345 -20 L185 220 L45 220 Z" fill="url(#cardDiagonal)" />
                  <path d="M255 -20 L395 -20 L235 220 L95 220 Z" fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth="1" />
                  <path d="M290 -20 L430 -20 L270 220 L130 220 Z" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                </svg>

                {/* Card Chip */}
                <div className="absolute left-[9%] top-[28%] h-[24%] w-[17%] overflow-hidden rounded-[5px] bg-gradient-to-br from-[#f8e9bd] via-[#c9a464] to-[#8a6a34] shadow-inner">
                  <div className="absolute inset-x-[18%] top-0 h-full border-x border-[#795b2c]/60" />
                  <div className="absolute inset-y-[24%] left-0 w-full border-y border-[#795b2c]/60" />
                </div>

                {/* Card Branding */}
                <span className="absolute left-[9%] top-[10%] text-[6px] font-bold uppercase tracking-[0.24em] text-white/70 sm:text-[8px]">
                  Personal Expense Tracker
                </span>

                <span className="absolute bottom-[12%] left-[9%] font-mono text-[8px] tracking-[0.18em] text-white/60 sm:text-[11px]">
                  4829&nbsp;••••&nbsp;0104
                </span>

                <span className="absolute bottom-[11%] right-[9%] text-[6px] font-semibold uppercase tracking-[0.16em] text-white/40 sm:text-[8px]">
                  Premium
                </span>

              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="animate-hero-in relative z-20 mt-6" style={{ animationDelay: '850ms' }}>

          <Link
            to="/register"
            className="group flex items-center gap-5 rounded-full bg-white py-2 pl-6 pr-2 text-slate-950 shadow-[0_18px_45px_-12px_rgba(255,255,255,0.45)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-10px_rgba(255,255,255,0.65)] sm:gap-7 sm:pl-8"
          >
            <span className="text-sm font-bold tracking-tight sm:text-base">
              Learn More
            </span>

            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0b2a6b] text-white transition-all duration-500 group-hover:scale-110 group-hover:bg-[#123a8c] sm:h-11 sm:w-11">
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
            </span>
          </Link>

        </div>
      </main>
    </div>
  );
};

export default Home;