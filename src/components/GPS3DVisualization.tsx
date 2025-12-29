import { useEffect, useRef, useState } from "react";

export const GPS3DVisualization = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-[600px] flex items-center justify-center perspective-1000">
      {/* Deep space background */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at center, hsl(220 30% 8%) 0%, hsl(220 25% 3%) 100%)
            `,
          }}
        />
        
        {/* Stars */}
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.8 + 0.2,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}

        {/* Nebula effects */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(circle at 30% 40%, hsl(195 100% 50% / 0.15) 0%, transparent 40%),
              radial-gradient(circle at 70% 60%, hsl(220 100% 60% / 0.1) 0%, transparent 40%),
              radial-gradient(circle at 50% 50%, hsl(195 80% 40% / 0.2) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      {/* Main 3D Scene */}
      <div 
        ref={containerRef}
        className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Earth */}
        <div className="relative">
          <div 
            className="w-40 h-40 rounded-full relative animate-spin"
            style={{
              background: `
                radial-gradient(circle at 30% 30%, hsl(195 60% 45%) 0%, hsl(210 50% 25%) 50%, hsl(220 40% 15%) 100%)
              `,
              boxShadow: `
                inset -20px -20px 60px hsl(220 50% 5%),
                inset 10px 10px 40px hsl(195 100% 60% / 0.3),
                0 0 60px hsl(195 100% 50% / 0.4),
                0 0 120px hsl(195 100% 50% / 0.2)
              `,
              animationDuration: '60s',
            }}
          >
            {/* Continents simulation */}
            <div 
              className="absolute inset-2 rounded-full opacity-60"
              style={{
                background: `
                  radial-gradient(ellipse 30% 20% at 25% 40%, hsl(120 30% 35%) 0%, transparent 100%),
                  radial-gradient(ellipse 40% 30% at 60% 30%, hsl(120 30% 35%) 0%, transparent 100%),
                  radial-gradient(ellipse 25% 40% at 75% 60%, hsl(120 30% 35%) 0%, transparent 100%),
                  radial-gradient(ellipse 20% 15% at 35% 70%, hsl(120 30% 35%) 0%, transparent 100%)
                `,
              }}
            />
            {/* Cloud layer */}
            <div 
              className="absolute inset-0 rounded-full opacity-30 animate-spin"
              style={{
                background: `
                  radial-gradient(ellipse 20% 10% at 40% 30%, white 0%, transparent 100%),
                  radial-gradient(ellipse 15% 8% at 70% 50%, white 0%, transparent 100%),
                  radial-gradient(ellipse 25% 12% at 30% 60%, white 0%, transparent 100%)
                `,
                animationDuration: '90s',
              }}
            />
          </div>

          {/* Atmosphere glow */}
          <div 
            className="absolute inset-0 w-40 h-40 rounded-full"
            style={{
              background: 'transparent',
              boxShadow: `
                0 0 40px hsl(195 100% 50% / 0.5),
                0 0 80px hsl(195 100% 50% / 0.3),
                0 0 120px hsl(195 100% 50% / 0.2)
              `,
            }}
          />

          {/* Satellite orbits */}
          {[
            { size: 220, duration: 8, delay: 0, tilt: 20 },
            { size: 280, duration: 12, delay: 2, tilt: -15 },
            { size: 340, duration: 16, delay: 4, tilt: 35 },
            { size: 400, duration: 20, delay: 1, tilt: -25 },
          ].map((orbit, index) => (
            <div
              key={index}
              className="absolute left-1/2 top-1/2"
              style={{
                width: `${orbit.size}px`,
                height: `${orbit.size}px`,
                marginLeft: `-${orbit.size / 2}px`,
                marginTop: `-${orbit.size / 2}px`,
                transform: `rotateX(60deg) rotateZ(${orbit.tilt}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Orbit ring */}
              <div 
                className="absolute inset-0 rounded-full border"
                style={{
                  borderColor: `hsl(195 100% 50% / ${0.15 - index * 0.03})`,
                }}
              />
              
              {/* Satellite */}
              <div
                className="absolute w-full h-full"
                style={{
                  animation: `orbit-satellite ${orbit.duration}s linear infinite`,
                  animationDelay: `${orbit.delay}s`,
                }}
              >
                <div 
                  className="absolute -top-1 left-1/2 -translate-x-1/2"
                  style={{
                    transform: `rotateX(-60deg) rotateZ(${-orbit.tilt}deg)`,
                  }}
                >
                  {/* Satellite body */}
                  <div className="relative">
                    <div 
                      className="w-4 h-3 bg-gradient-to-br from-[hsl(195,100%,70%)] to-[hsl(195,80%,50%)] rounded-sm shadow-lg"
                      style={{
                        boxShadow: `0 0 20px hsl(195 100% 50% / 0.8)`,
                      }}
                    />
                    {/* Solar panels */}
                    <div className="absolute top-1/2 -translate-y-1/2 -left-5 w-5 h-1.5 bg-gradient-to-r from-[hsl(220,80%,30%)] to-[hsl(220,60%,50%)]" />
                    <div className="absolute top-1/2 -translate-y-1/2 -right-5 w-5 h-1.5 bg-gradient-to-l from-[hsl(220,80%,30%)] to-[hsl(220,60%,50%)]" />
                    {/* Signal beam */}
                    <div 
                      className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-24 opacity-60"
                      style={{
                        background: `linear-gradient(to bottom, hsl(195 100% 50%), transparent)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* GPS Signal waves */}
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[hsl(195,100%,50%)]"
              style={{
                width: '80px',
                height: '80px',
                animation: `signal-wave 3s ease-out infinite`,
                animationDelay: `${i * 0.75}s`,
                opacity: 0,
              }}
            />
          ))}

          {/* Center GPS marker */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div 
              className="w-8 h-8 rounded-full bg-gradient-to-br from-[hsl(195,100%,60%)] to-[hsl(195,80%,40%)] flex items-center justify-center animate-pulse"
              style={{
                boxShadow: `
                  0 0 20px hsl(195 100% 50% / 0.8),
                  0 0 40px hsl(195 100% 50% / 0.5)
                `,
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Location tracking cards */}
      <div 
        className={`absolute top-8 left-8 glass-card px-4 py-3 rounded-xl transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-500 animate-ping" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Satélite Ativo</p>
            <p className="text-sm font-semibold text-foreground">GPS-SAT-01</p>
          </div>
        </div>
      </div>

      <div 
        className={`absolute top-8 right-8 glass-card px-4 py-3 rounded-xl transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[hsl(195,100%,50%)]/20 flex items-center justify-center">
            <span className="text-lg font-bold text-[hsl(195,100%,50%)]">4</span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Satélites Conectados</p>
            <p className="text-sm font-semibold text-[hsl(195,100%,50%)]">Precisão: 99.9%</p>
          </div>
        </div>
      </div>

      <div 
        className={`absolute bottom-8 left-8 glass-card px-4 py-3 rounded-xl transition-all duration-700 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[hsl(195,100%,50%)] animate-pulse" />
          <span className="text-sm text-muted-foreground">São Paulo</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[hsl(195,100%,50%)]/20 text-[hsl(195,100%,50%)]">
            Em trânsito
          </span>
        </div>
      </div>

      <div 
        className={`absolute bottom-8 right-8 glass-card px-4 py-3 rounded-xl transition-all duration-700 delay-1100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-muted-foreground">Rio de Janeiro</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">
            Entregue
          </span>
        </div>
      </div>

      {/* Animated connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(195 100% 50%)" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(195 100% 50%)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(195 100% 50%)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* CSS Animations */}
      <style>{`
        @keyframes orbit-satellite {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes signal-wave {
          0% { 
            transform: translate(-50%, -50%) scale(1); 
            opacity: 0.8; 
          }
          100% { 
            transform: translate(-50%, -50%) scale(5); 
            opacity: 0; 
          }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
};
