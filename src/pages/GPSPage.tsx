import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GPS3DVisualization } from "@/components/GPS3DVisualization";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Satellite, Clock, Bell, MapPin, Shield, Smartphone, BarChart3, Globe, Radio } from "lucide-react";

const features = [
  {
    icon: Satellite,
    title: "Conexão com Satélites",
    description: "Utilizamos uma constelação de satélites GPS de última geração que garantem precisão milimétrica na localização da sua carga. Nossos dispositivos conectam-se a até 4 satélites simultaneamente, proporcionando redundância e confiabilidade em qualquer condição.",
  },
  {
    icon: Globe,
    title: "Cobertura Global",
    description: "Nossa rede de satélites cobre 100% do território nacional, incluindo áreas remotas onde não há sinal de celular. A comunicação direta com satélites em órbita a 20.200 km garante rastreamento ininterrupto.",
  },
  {
    icon: Clock,
    title: "Atualização em Tempo Real",
    description: "As informações de localização são atualizadas a cada 30 segundos, permitindo que você acompanhe o trajeto da sua carga com total precisão e em tempo real.",
  },
  {
    icon: Bell,
    title: "Sistema de Alertas",
    description: "Receba notificações automáticas sobre status da entrega, desvios de rota, paradas não programadas e previsão de chegada diretamente no seu celular ou e-mail.",
  },
  {
    icon: MapPin,
    title: "Histórico Completo",
    description: "Acesse o histórico completo de todas as suas entregas, incluindo trajeto percorrido, paradas realizadas, tempo de viagem e velocidade média.",
  },
  {
    icon: Shield,
    title: "Geofencing Avançado",
    description: "Configure áreas de interesse e receba alertas quando sua carga entrar ou sair de regiões específicas, garantindo total controle sobre a rota.",
  },
  {
    icon: Smartphone,
    title: "Acesso Multi-plataforma",
    description: "Acompanhe sua carga de qualquer lugar através do nosso aplicativo mobile ou plataforma web. Disponível para iOS, Android e navegadores.",
  },
  {
    icon: BarChart3,
    title: "Relatórios Detalhados",
    description: "Gere relatórios personalizados com dados de todas as suas entregas, incluindo métricas de desempenho, pontualidade e eficiência.",
  },
];

const GPSPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Voltar ao início
          </Link>

          {/* Hero */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 mb-6">
              <Satellite className="w-4 h-4 text-cyan" />
              <span className="text-sm text-cyan font-medium">Tecnologia GPS via Satélite</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Rastreamento <span className="text-gradient-cyan">Inteligente</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Nossa tecnologia de rastreamento GPS representa o que há de mais moderno no mercado. 
              Com conexão direta a satélites em órbita e atualizações em tempo real, você tem total visibilidade 
              e controle sobre suas cargas.
            </p>
          </div>

          {/* 3D Visualization */}
          <div className="mb-24">
            <GPS3DVisualization />
          </div>

          {/* Features */}
          <div className="mb-24">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Funcionalidades <span className="text-gradient-cyan">Avançadas</span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="glass-card rounded-2xl p-6 hover-lift"
                >
                  <div className="w-14 h-14 rounded-xl bg-cyan/20 flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-cyan" />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Como <span className="text-gradient-cyan">Funciona</span>
            </h2>

            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Instalação do Rastreador",
                  description: "Nossos técnicos instalam um dispositivo GPS discreto e resistente em cada veículo da frota, garantindo rastreamento preciso e ininterrupto.",
                },
                {
                  step: "02",
                  title: "Comunicação via Satélite",
                  description: "O rastreador captura sinais de múltiplos satélites GPS em órbita, calculando a posição exata com precisão inferior a 1 metro através de triangulação.",
                },
                {
                  step: "03",
                  title: "Transmissão de Dados",
                  description: "Os dados são transmitidos para nossa central de monitoramento através de uma rede segura e criptografada, garantindo a integridade das informações.",
                },
                {
                  step: "04",
                  title: "Visualização e Alertas",
                  description: "Você acessa as informações através da nossa plataforma e recebe alertas automáticos sobre qualquer evento relevante durante o transporte.",
                },
              ].map((item, index) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan to-cyan-light flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-bold text-xl text-primary-foreground">{item.step}</span>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-xl mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-24">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Pronto para ter controle total sobre suas cargas?
            </h2>
            <Link to="/contratar">
              <Button variant="cyan" size="xl">
                Solicitar Orçamento
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default GPSPage;
