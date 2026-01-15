import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Truck, Package, Clock, Warehouse, RefreshCw, FileText } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Monitoramento Dedicado",
    description: "Tecnologia avançada para sua carga, garantindo agilidade e segurança máxima da frota.",
    features: ["Tecnologia avançada", "Rota direta", "Prioridade total"],
  },
  {
    icon: Package,
    title: "Botão de pânico",
    description: "Dispositivo oculto que envia um alerta silencioso à central para socorro imediato e proteção do motorista em situações de risco",
    features: ["Alerta imediato", "Protocolo de produção", " Segurança do Motorista"],
  },
  {
    icon: Clock,
    title: "Entrega Expressa",
    description: "Para quando o tempo é crucial. Entregas urgentes com prazos reduzidos.",
    features: ["Coleta imediata", "Entrega no mesmo dia", "Prioridade máxima"],
  },
  {
    icon: Warehouse,
    title: "Armazenagem",
    description: "Centros de distribuição estratégicos para armazenar sua carga com segurança.",
    features: ["Locais seguros", "Controle de estoque", "Distribuição ágil"],
  },
  {
    icon: RefreshCw,
    title: "Logística Reversa",
    description: "Gestão completa de devoluções e retorno de mercadorias ao ponto de origem.",
    features: ["Coleta de devoluções", "Triagem", "Relatórios detalhados"],
  },
  {
    icon: FileText,
    title: "Consultoria Logística",
    description: "Análise e otimização de toda a cadeia logística do seu negócio.",
    features: ["Análise de rotas", "Redução de custos", "Planejamento estratégico"],
  },
];

export const ServicesSection = () => {
  const navigate = useNavigate();

  return (
    <section id="servicos" className="py-24 relative overflow-hidden bg-muted/20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Truck className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Serviços</span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Soluções <span className="text-gradient-cyan">Completas</span>
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Oferecemos uma gama completa de serviços logísticos, desde monitoramento 
            dedicado até consultoria especializada. Cada solução é pensada para 
            atender às necessidades específicas do seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="glass-card rounded-2xl p-6 hover-lift group cursor-pointer"
              onClick={() => navigate("/servicos")}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="font-display font-semibold text-xl mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-2 py-1 rounded-md text-xs bg-muted text-muted-foreground"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="cyan"
            size="lg"
            onClick={() => navigate("/servicos")}
            className="group"
          >
            Ver Todos os Serviços
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};
