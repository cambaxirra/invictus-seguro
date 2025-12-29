import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Lock, Eye, FileCheck, Camera, AlertTriangle, Users, CheckCircle2 } from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "Criptografia de Dados",
    description: "Todas as informações relacionadas às suas cargas são protegidas com criptografia AES-256, o mesmo padrão utilizado por bancos e instituições financeiras. Seus dados estão sempre seguros.",
  },
  {
    icon: Eye,
    title: "Monitoramento 24/7",
    description: "Nossa central de monitoramento opera 24 horas por dia, 7 dias por semana, com equipe especializada acompanhando cada movimento das cargas em tempo real.",
  },
  {
    icon: Camera,
    title: "Sistema de Câmeras",
    description: "Todos os veículos são equipados com câmeras internas e externas de alta definição, permitindo monitoramento visual completo durante todo o trajeto.",
  },
  {
    icon: AlertTriangle,
    title: "Resposta a Emergências",
    description: "Protocolos de emergência são ativados automaticamente em caso de qualquer ocorrência, com tempo médio de resposta inferior a 5 minutos.",
  },
  {
    icon: FileCheck,
    title: "Seguro Completo",
    description: "Todas as cargas são cobertas por seguro completo que inclui roubo, furto, acidentes e danos. Tranquilidade total para você e seu negócio.",
  },
  {
    icon: Users,
    title: "Motoristas Certificados",
    description: "Nossa equipe de motoristas passa por rigoroso processo de seleção, incluindo verificação de antecedentes, treinamentos de segurança e certificações específicas.",
  },
];

const certifications = [
  "ISO 9001 - Gestão da Qualidade",
  "ISO 14001 - Gestão Ambiental",
  "SASSMAQ - Sistema de Avaliação de Segurança",
  "ANTT - Agência Nacional de Transportes Terrestres",
  "ABRESI - Associação Brasileira de Segurança Integrada",
];

const SecurityPage = () => {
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
              <Shield className="w-4 h-4 text-cyan" />
              <span className="text-sm text-cyan font-medium">Segurança</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Proteção <span className="text-gradient-cyan">Absoluta</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Na INVICTUS, segurança é nossa obsessão. Implementamos múltiplas camadas de proteção 
              combinando tecnologia de ponta com protocolos rigorosos, garantindo que sua carga 
              chegue ao destino com total integridade.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
            {[
              { value: "99.8%", label: "Taxa de Entregas Seguras" },
              { value: "<5min", label: "Tempo de Resposta" },
              { value: "24/7", label: "Monitoramento Contínuo" },
              { value: "100%", label: "Cobertura de Seguro" },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-6 text-center">
                <p className="font-display font-bold text-3xl md:text-4xl text-cyan mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="mb-24">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Nossos <span className="text-gradient-cyan">Pilares</span> de Segurança
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {securityFeatures.map((feature) => (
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

          {/* Certifications */}
          <div className="max-w-3xl mx-auto mb-24">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
              Certificações e <span className="text-gradient-cyan">Conformidade</span>
            </h2>

            <div className="glass-card rounded-2xl p-8">
              <p className="text-muted-foreground mb-6 text-center">
                A INVICTUS é certificada pelos principais órgãos reguladores e associações do setor, 
                garantindo que todas as operações seguem os mais altos padrões de qualidade e segurança.
              </p>
              
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Sua carga em mãos seguras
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

export default SecurityPage;
