import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Send, ArrowRight } from "lucide-react";

export const ContactSection = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contato" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, hsl(195 90% 50% / 0.05) 0%, transparent 50%)`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 mb-6">
              <Phone className="w-4 h-4 text-cyan" />
              <span className="text-sm text-cyan font-medium">Contato</span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Fale <span className="text-gradient-cyan">Conosco</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Estamos prontos para atender você. Entre em contato para tirar dúvidas, 
              solicitar orçamentos ou conhecer mais sobre nossos serviços.
            </p>

            {/* Contact info cards */}
            <div className="space-y-4 mb-8">
              <div className="glass-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan/20 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Telefone</p>
                  <p className="font-semibold">(11) 99999-9999</p>
                </div>
              </div>

              <div className="glass-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan/20 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">E-mail</p>
                  <p className="font-semibold">contato@invictus.com.br</p>
                </div>
              </div>

              <div className="glass-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan/20 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Atuação</p>
                  <p className="font-semibold">MG, RJ e SP</p>
                </div>
              </div>
            </div>

            <Button
              variant="glass"
              size="lg"
              onClick={() => navigate("/contato")}
              className="group"
            >
              Ver Mais Informações
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Form */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-2xl mb-6">Envie uma mensagem</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  name="name"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-muted/50 border-border/50 focus:border-cyan"
                />
              </div>
              
              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Seu e-mail"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-muted/50 border-border/50 focus:border-cyan"
                />
              </div>
              
              <div>
                <Input
                  name="phone"
                  placeholder="Seu telefone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="bg-muted/50 border-border/50 focus:border-cyan"
                />
              </div>
              
              <div>
                <Textarea
                  name="message"
                  placeholder="Sua mensagem"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="bg-muted/50 border-border/50 focus:border-cyan resize-none"
                />
              </div>
              
              <Button
                type="submit"
                variant="cyan"
                size="lg"
                className="w-full group"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar Mensagem
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
