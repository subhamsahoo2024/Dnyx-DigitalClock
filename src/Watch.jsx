import { useState, useEffect } from 'react';
import { Clock, Calendar, Sun, Moon } from 'lucide-react';

export default function App() {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Timer effect to update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Helper to pad numbers with leading zeros
  const formatNumber = (num) => {
    return num.toString().padStart(2, '0');
  };

  // Get time parts
  const getHours = () => {
    let hours = time.getHours();
    if (!is24Hour) {
      hours = hours % 12 || 12;
    }
    return formatNumber(hours);
  };

  const getAmPm = () => {
    return time.getHours() >= 12 ? 'PM' : 'AM';
  };

  // Format Date (e.g., "Wednesday, November 24, 2025")
  const formatDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return time.toLocaleDateString(undefined, options);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-700 ${isDark ? 'bg-slate-900' : 'bg-cyan-200'}`}>
      
      <div className={`relative p-10 rounded-3xl shadow-2xl backdrop-blur-xl border transition-all duration-500
        ${isDark 
          ? 'bg-cyan-600/50 border-slate-700 shadow-cyan-500/10' 
          : 'bg-white/70 border-white/50 shadow-xl'
        }
      `}>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex w-full justify-between items-center mb-8 opacity-60">
            <div className="flex items-center gap-2">
              <Clock className={`w-4 h-4 ${isDark ? 'text-cyan-200' : 'text-blue-600'}`} />
              <span className={`text-xs font-bold tracking-widest uppercase ${isDark ? 'text-cyan-200' : 'text-blue-600'}`}>
                Digital Chrono
              </span>
            </div>
            
            <div className="flex gap-3">
               {/* Theme Toggle */}
               <button 
                onClick={() => setIsDark(!isDark)}
                className={`p-2 rounded-full transition-all ${isDark ? 'hover:bg-white/30 text-white' : 'hover:bg-black/10 text-slate-800'}`}
                title="Toggle Theme"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              
              {/* 12/24h Toggle */}
              <button 
                onClick={() => setIs24Hour(!is24Hour)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-all
                  ${(isDark ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300' : 'bg-blue-100 border-blue-500 text-blue-700')
                  }`}
              >
                {is24Hour ? '24H' : '12H'}
              </button>
            </div>
          </div>

          {/* TIME DISPLAY */}
          <div className="flex items-baseline gap-2 sm:gap-4 font-mono select-none">
            
            <div className="relative group">
              <div className={`text-6xl sm:text-9xl font-bold tracking-tighter transition-colors duration-300
                ${isDark ? 'text-white drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'text-slate-800'}
              `}>
                {getHours()}
              </div>
              <div className={`absolute -bottom-4 left-0 right-0 text-center text-xs uppercase tracking-widest opacity-0 group-hover:opacity-40 transition-opacity ${isDark ? 'text-cyan-200' : 'text-blue-700'}`}>
                Hours
              </div>
            </div>

            <div className={`text-6xl sm:text-9xl font-light
              ${isDark ? 'text-cyan-500/80' : 'text-blue-400'}
            `}>
              :
            </div>

            <div className="relative group">
              <div className={`text-6xl sm:text-9xl font-bold tracking-tighter transition-colors duration-300
                ${isDark ? 'text-white drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'text-slate-800'}
              `}>
                {formatNumber(time.getMinutes())}
              </div>
              <div className={`absolute -bottom-4 left-0 right-0 text-center text-xs uppercase tracking-widest opacity-0 group-hover:opacity-40 transition-opacity ${isDark ? 'text-cyan-200' : 'text-blue-700'}`}>
                Minutes
              </div>
            </div>

            <div className="flex flex-col justify-end pb-4 sm:pb-6 ml-2">
              <div className={`text-2xl sm:text-4xl font-medium tabular-nums
                ${isDark ? 'text-cyan-400' : 'text-blue-500'}
              `}>
                {formatNumber(time.getSeconds())}
                <span className='text-xl'>s</span>
              </div>
            </div>

            {!is24Hour && (
              <div className={`text-lg sm:text-2xl font-bold mt-4 ml-2
                ${isDark ? 'text-slate-400' : 'text-slate-600'}
              `}>
                {getAmPm()}
              </div>
            )}
          </div>

          <div className={`mt-8 flex items-center gap-2 px-6 py-2 rounded-full transition-colors duration-300
            ${isDark ? 'bg-slate-900/50 text-cyan-100 border border-white/50' : 'bg-white/80 text-slate-600 border border-slate-200'}
          `}>
            <Calendar className={`w-4 h-4 ${isDark ? 'text-cyan-400' : 'text-blue-500'}`} />
            <span className="text-sm sm:text-base font-medium tracking-wide">
              {formatDate()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}