import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Shield, Lock, Eye, FileCheck, Camera, AlertTriangle } from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "Criptografia de Dados",
    description: "Todas as informações são protegidas com criptografia de ponta a ponta.",
  },
  {
    icon: Eye,
    title: "Monitoramento 24/7",
    description: "Equipe especializada monitorando todas as cargas em tempo integral.",
  },
  {
    icon: Camera,
    title: "Câmeras de Segurança",
    description: "Veículos equipados com sistemas de câmeras internas e externas.",
  },
  {
    icon: AlertTriangle,
    title: "Resposta Rápida",
    description: "Protocolos de emergência ativados em segundos para qualquer ocorrência.",
  },
  {
    icon: FileCheck,
    title: "Seguro Completo",
    description: "Cobertura total para todos os tipos de carga transportada.",
  },
  {
    icon: Shield,
    title: "Certificações",
    description: "Empresa certificada pelos principais órgãos reguladores do setor.",
  },
];

export const SecuritySection = () => {
  const navigate = useNavigate();

  return (
    <section id="seguranca" className="py-24 relative overflow-hidden bg-muted/20">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300d4ff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 mb-6">
            <Shield className="w-4 h-4 text-cyan" />
            <span className="text-sm text-cyan font-medium">Segurança</span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Proteção <span className="text-gradient-cyan">Absoluta</span>
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Na INVICTUS, segurança não é apenas uma prioridade — é nossa obsessão. 
            Implementamos múltiplas camadas de proteção para garantir que sua carga 
            chegue ao destino com total integridade, combinando tecnologia avançada 
            com profissionais altamente treinados.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {securityFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-6 rounded-2xl hover-lift group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan/10 flex items-center justify-center mb-4 group-hover:from-cyan/30 group-hover:to-cyan/20 transition-all">
                <feature.icon className="w-7 h-7 text-cyan" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="cyan"
            size="lg"
            onClick={() => navigate("/seguranca")}
            className="group"
          >
            Saiba Mais Sobre Segurança
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};
