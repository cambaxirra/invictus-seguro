import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Truck, Package, Clock, Warehouse, RefreshCw, FileText, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Transporte Dedicado",
    description: "Veículos exclusivos para sua carga, garantindo agilidade e segurança máxima no transporte. Ideal para cargas especiais ou urgentes que necessitam de atenção exclusiva.",
    features: [
      "Veículo exclusivo para sua carga",
      "Rota direta sem paradas intermediárias",
      "Prioridade total no atendimento",
      "Monitoramento em tempo real",
      "Motorista dedicado durante toda a viagem",
    ],
  },
  {
    icon: Package,
    title: "Carga Fracionada",
    description: "Solução econômica para volumes menores, compartilhando o transporte com outras cargas. Perfeito para entregas regulares que não necessitam de veículo exclusivo.",
    features: [
      "Custo-benefício otimizado",
      "Entregas regulares e programadas",
      "Cobertura ampla em MG, RJ e SP",
      "Rastreamento individual da carga",
      "Seguro incluso",
    ],
  },
  {
    icon: Clock,
    title: "Entrega Expressa",
    description: "Para quando o tempo é crucial. Entregas urgentes com prazos reduzidos e prioridade máxima em toda a operação.",
    features: [
      "Coleta imediata após confirmação",
      "Entrega no mesmo dia (quando possível)",
      "Prioridade máxima na rota",
      "Comunicação direta com motorista",
      "Confirmação de entrega em tempo real",
    ],
  },
  {
    icon: Warehouse,
    title: "Armazenagem",
    description: "Centros de distribuição estratégicos para armazenar sua carga com segurança. Solução completa para gestão de estoque e distribuição.",
    features: [
      "Armazéns seguros e monitorados",
      "Controle de estoque em tempo real",
      "Cross-docking disponível",
      "Picking e packing",
      "Integração com sistemas ERP",
    ],
  },
  {
    icon: RefreshCw,
    title: "Logística Reversa",
    description: "Gestão completa de devoluções e retorno de mercadorias ao ponto de origem. Solução sustentável e eficiente.",
    features: [
      "Coleta de produtos devolvidos",
      "Triagem e classificação",
      "Relatórios detalhados",
      "Destinação adequada",
      "Conformidade com legislação",
    ],
  },
  {
    icon: FileText,
    title: "Consultoria Logística",
    description: "Análise e otimização de toda a cadeia logística do seu negócio. Nossos especialistas identificam oportunidades de melhoria.",
    features: [
      "Análise completa de rotas",
      "Identificação de gargalos",
      "Redução de custos operacionais",
      "Planejamento estratégico",
      "Implementação de melhorias",
    ],
  },
];

const ServicesPage = () => {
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
              <Truck className="w-4 h-4 text-[hsl(45,90%,55%)]" />
              <span className="text-sm text-[hsl(45,90%,55%)] font-medium">Serviços</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Soluções <span className="text-gradient-gold">Completas</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Oferecemos uma gama completa de serviços logísticos para atender todas as 
              necessidades do seu negócio. Desde transporte dedicado até consultoria 
              especializada, temos a solução ideal para você.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-8 mb-24">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`glass-card rounded-2xl p-8 md:p-12 ${
                  index % 2 === 0 ? "" : "md:ml-12"
                }`}
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className={index % 2 === 0 ? "" : "md:order-2"}>
                    <div className="w-16 h-16 rounded-2xl bg-[hsl(45,90%,55%)]/20 flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-[hsl(45,90%,55%)]" />
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <Link to="/contratar">
                      <Button variant="gold">
                        Solicitar Orçamento
                      </Button>
                    </Link>
                  </div>
                  <div className={index % 2 === 0 ? "" : "md:order-1"}>
                    <div className="bg-muted/30 rounded-xl p-6">
                      <h3 className="font-semibold mb-4">O que está incluso:</h3>
                      <div className="space-y-3">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center glass-card rounded-2xl p-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Não encontrou o que precisa?
            </h2>
            <p className="text-muted-foreground mb-6">
              Entre em contato conosco para uma solução personalizada para o seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contratar">
                <Button variant="gold" size="lg">
                  Solicitar Orçamento
                </Button>
              </Link>
              <Link to="/contato">
                <Button variant="glass" size="lg">
                  Falar com Especialista
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
