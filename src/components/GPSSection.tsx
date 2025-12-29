import { Button } from "@/components/ui/button";
import { GPS3DVisualization } from "@/components/GPS3DVisualization";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Satellite, Clock, Bell, MapPin, Radio, Globe } from "lucide-react";

const features = [
  {
    icon: Satellite,
    title: "Conexão com Satélites",
    description: "Nossa tecnologia conecta-se a até 4 satélites simultaneamente para máxima precisão.",
  },
  {
    icon: Clock,
    title: "Atualização em Tempo Real",
    description: "Informações atualizadas a cada 30 segundos, garantindo total controle da sua entrega.",
  },
  {
    icon: Bell,
    title: "Alertas Inteligentes",
    description: "Notificações automáticas sobre status, desvios de rota e previsão de chegada.",
  },
  {
    icon: MapPin,
    title: "Precisão Milimétrica",
    description: "Localização com margem de erro inferior a 1 metro em todo território nacional.",
  },
];

export const GPSSection = () => {
  const navigate = useNavigate();

  return (
    <section id="gps" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, hsl(195 100% 50% / 0.1) 0%, transparent 70%)`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 mb-6">
              <Satellite className="w-4 h-4 text-cyan" />
              <span className="text-sm text-cyan font-medium">Tecnologia GPS via Satélite</span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Rastreamento <span className="text-gradient-cyan">Inteligente</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Nossa tecnologia de rastreamento GPS utiliza uma <strong className="text-foreground">rede de satélites de alta precisão</strong> em órbita terrestre, 
              permitindo que você acompanhe cada movimento da sua carga em tempo real.
            </p>

            <div className="glass-card rounded-xl p-4 mb-6 border-l-4 border-cyan">
              <div className="flex items-start gap-3">
                <Globe className="w-6 h-6 text-cyan flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Conexão Global via Satélite</h4>
                  <p className="text-sm text-muted-foreground">
                    Nossos rastreadores comunicam-se diretamente com satélites GPS em órbita a 20.200 km de altitude, 
                    garantindo cobertura em 100% do território brasileiro, incluindo áreas remotas sem sinal de celular.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">{feature.title}</h4>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="cyan"
              size="lg"
              onClick={() => navigate("/gps")}
              className="group"
            >
              Saiba Mais
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* 3D Visualization */}
          <div className="order-1 lg:order-2">
            <GPS3DVisualization />
          </div>
        </div>
      </div>
    </section>
  );
};
