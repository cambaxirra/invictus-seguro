import { Button } from "@/components/ui/button";
import { TypewriterText } from "@/components/TypewriterText";
import { useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Shield, Truck } from "lucide-react";

const heroTexts = [
  "Sua carga monitorada 24h por dia",
  "Rastreamento em tempo real.",
  "Segurança no transporte de carga.",
  "Tecnologia que move o Brasil.",
  "Confianta total, segurança real.",
];

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20" />
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 20%, hsl(195 100% 50% / 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 70% 80%, hsl(210 100% 60% / 0.1) 0%, transparent 50%)`,
        }}
      />
      
      {/* Animated grid background */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--cyan) / 0.2) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--cyan) / 0.2) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Atuando em MG, RJ e SP
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="text-gradient-cyan">INVICTUS</span>
            <br />
            <span className="text-foreground">Monitoramento de Cargas</span>
          </h1>

          {/* Typewriter effect */}
          <div className="h-16 flex items-center justify-center mb-8">
            <p className="text-xl md:text-2xl text-muted-foreground">
              <TypewriterText phrases={heroTexts} className="text-foreground font-medium" />
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up delay-300">
            <Button
              variant="hero"
              size="xl"
              onClick={() => navigate("/contratar")}
              className="group"
            >
              Contratar Serviço
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="glass"
              size="xl"
              onClick={() => document.querySelector("#gps")?.scrollIntoView({ behavior: "smooth" })}
            >
              Conhecer GPS
            </Button>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up delay-500">
            <div className="glass-card p-6 rounded-2xl hover-lift group cursor-pointer" onClick={() => document.querySelector("#gps")?.scrollIntoView({ behavior: "smooth" })}>
              <div className="w-12 h-12 rounded-xl bg-cyan/20 flex items-center justify-center mb-4 group-hover:bg-cyan/30 transition-colors">
                <MapPin className="w-6 h-6 text-cyan" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">GPS em Tempo Real</h3>
              <p className="text-sm text-muted-foreground">
                Acompanhe sua carga 24/7 com precisão milimétrica
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl hover-lift group cursor-pointer" onClick={() => document.querySelector("#seguranca")?.scrollIntoView({ behavior: "smooth" })}>
              <div className="w-12 h-12 rounded-xl bg-cyan/20 flex items-center justify-center mb-4 group-hover:bg-cyan/30 transition-colors">
                <Shield className="w-6 h-6 text-cyan" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Segurança Total</h3>
              <p className="text-sm text-muted-foreground">
                Proteção completa do início ao fim da entrega
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl hover-lift group cursor-pointer" onClick={() => document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" })}>
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Monitoramento Avançado</h3>
              <p className="text-sm text-muted-foreground">
                Veículos equipados com a mais alta tecnologia
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};
