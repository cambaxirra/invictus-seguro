import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Users, Award, TrendingUp, MapPin, Target, Heart, Zap } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Compromisso",
    description: "Cada entrega é um compromisso que assumimos com responsabilidade total.",
  },
  {
    icon: Heart,
    title: "Dedicação",
    description: "Tratamos cada carga como se fosse nossa própria, com cuidado e atenção.",
  },
  {
    icon: Zap,
    title: "Inovação",
    description: "Buscamos constantemente novas tecnologias para melhorar nossos serviços.",
  },
];

const timeline = [
  {
    year: "2014",
    title: "Fundação",
    description: "A INVICTUS nasce em Belo Horizonte com a missão de revolucionar o transporte de cargas.",
  },
  {
    year: "2016",
    title: "Expansão para SP",
    description: "Abrimos nossa primeira filial em São Paulo, ampliando nossa área de atuação.",
  },
  {
    year: "2018",
    title: "Implementação GPS",
    description: "Toda a frota passa a contar com sistema de rastreamento GPS de última geração.",
  },
  {
    year: "2020",
    title: "Chegada ao RJ",
    description: "Expandimos nossas operações para o Rio de Janeiro, consolidando presença no Sudeste.",
  },
  {
    year: "2023",
    title: "50 mil entregas",
    description: "Marco histórico: ultrapassamos 50 mil entregas realizadas com sucesso.",
  },
];

const AboutPage = () => {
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[hsl(45,90%,55%)]/10 border border-[hsl(45,90%,55%)]/20 mb-6">
              <Users className="w-4 h-4 text-[hsl(45,90%,55%)]" />
              <span className="text-sm text-[hsl(45,90%,55%)] font-medium">Sobre Nós</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Nossa <span className="text-gradient-gold">História</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              A INVICTUS nasceu da visão de criar uma empresa de transporte diferente: 
              onde tecnologia, segurança e atendimento humanizado caminham juntos para 
              oferecer a melhor experiência aos nossos clientes.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
            {[
              { value: "10+", label: "Anos de Experiência", icon: Award },
              { value: "50K+", label: "Entregas Realizadas", icon: TrendingUp },
              { value: "500+", label: "Clientes Satisfeitos", icon: Users },
              { value: "3", label: "Estados Atendidos", icon: MapPin },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-6 text-center">
                <stat.icon className="w-8 h-8 text-[hsl(45,90%,55%)] mx-auto mb-3" />
                <p className="font-display font-bold text-3xl md:text-4xl mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Mission */}
          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <div className="glass-card rounded-2xl p-8">
              <h2 className="font-display text-2xl font-bold mb-4">Nossa Missão</h2>
              <p className="text-muted-foreground leading-relaxed">
                Conectar empresas e pessoas através de soluções logísticas inovadoras, 
                seguras e eficientes, contribuindo para o desenvolvimento do Brasil 
                e a satisfação dos nossos clientes.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-8">
              <h2 className="font-display text-2xl font-bold mb-4">Nossa Visão</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ser reconhecida como a empresa de transporte de cargas mais confiável 
                e tecnológica do Brasil, expandindo nossa atuação para todo o território 
                nacional até 2030.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mb-24">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Nossos <span className="text-gradient-gold">Valores</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="glass-card rounded-2xl p-8 text-center hover-lift"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[hsl(45,90%,55%)]/20 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-[hsl(45,90%,55%)]" />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto mb-24">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Nossa <span className="text-gradient-gold">Trajetória</span>
            </h2>

            <div className="relative">
              {/* Line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />

              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={item.year} className="flex gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[hsl(45,90%,55%)] to-[hsl(45,90%,70%)] flex items-center justify-center flex-shrink-0 z-10">
                      <span className="font-display font-bold text-sm text-[hsl(220,20%,4%)]">{item.year}</span>
                    </div>
                    <div className="glass-card rounded-xl p-6 flex-1">
                      <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Faça parte da nossa história
            </h2>
            <Link to="/contratar">
              <Button variant="gold" size="xl">
                Seja um Cliente
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
