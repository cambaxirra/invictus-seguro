import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Users, Award, TrendingUp, MapPin } from "lucide-react";

const stats = [
  { value: "5", label: "Anos de Experiência", icon: Award },
  { value: "50K+", label: "Cargas Monitoradas", icon: TrendingUp },
  { value: "500+", label: "Clientes Satisfeitos", icon: Users },
  { value: "3", label: "Estados Atendidos", icon: MapPin },
];

export const AboutSection = () => {
  const navigate = useNavigate();

  return (
    <section id="sobre" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, hsl(195 100% 50% / 0.05) 0%, transparent 50%)`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square max-w-lg mx-auto relative">
              {/* Decorative elements */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan/20 to-transparent rotate-6 scale-95" />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue/10 to-transparent -rotate-3 scale-90" />
              
              {/* Main content box */}
              <div className="relative glass-card rounded-3xl p-8 h-full flex flex-col justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan to-cyan-light flex items-center justify-center mx-auto mb-6 glow-cyan">
                    <span className="font-display font-bold text-4xl text-primary-foreground">I</span>
                  </div>
                  <h3 className="font-display text-3xl font-bold text-gradient-cyan mb-4">INVICTUS</h3>
                  <p className="text-muted-foreground mb-6">
                    Somos mais do que monitoramento. Somos parceiros do seu negócio.
                  </p>
                  
                  {/* Location badges */}
                  <div className="flex flex-wrap justify-center gap-2">
                    {["Minas Gerais", "Rio de Janeiro", "São Paulo"].map((state) => (
                      <span 
                        key={state}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-muted border border-border"
                      >
                        {state}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 mb-6">
              <Users className="w-4 h-4 text-cyan" />
              <span className="text-sm text-cyan font-medium">Sobre Nós</span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Uma História de <span className="text-gradient-cyan">Excelência</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Fundada com a missão de revolucionar a segurança no transporte de cargas no Brasil, 
              a INVICTUS nasceu da visão de empreendedores que acreditavam que era possível 
              unir tecnologia de ponta com um atendimento humanizado e eficiente.
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Hoje, somos referência nos estados de Minas Gerais, Rio de Janeiro e São Paulo, 
              atendendo empresas de todos os portes com soluções personalizadas de logística. 
              Nosso monitoramento moderno, combinado com sistemas de rastreamento GPS de última geração, 
              garante que cada entrega seja realizada com máxima segurança e pontualidade.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-cyan" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-2xl text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="cyan"
              size="lg"
              onClick={() => navigate("/sobre")}
              className="group"
            >
              Conheça Nossa História
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
