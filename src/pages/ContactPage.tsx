import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ArrowLeft, Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[hsl(195,90%,50%)]/10 border border-[hsl(195,90%,50%)]/20 mb-6">
              <Phone className="w-4 h-4 text-[hsl(195,90%,50%)]" />
              <span className="text-sm text-[hsl(195,90%,50%)] font-medium">Contato</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Fale <span className="text-gradient-cyan">Conosco</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Estamos prontos para atender você. Entre em contato para tirar dúvidas, 
              solicitar orçamentos ou conhecer mais sobre nossos serviços.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Cards */}
            <div className="glass-card rounded-2xl p-6 text-center hover-lift">
              <div className="w-14 h-14 rounded-xl bg-[hsl(195,90%,50%)]/20 flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-[hsl(195,90%,50%)]" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Telefone</h3>
              <p className="text-muted-foreground mb-2">Ligações e WhatsApp</p>
              <p className="font-semibold">(11) 99999-9999</p>
            </div>

            <div className="glass-card rounded-2xl p-6 text-center hover-lift">
              <div className="w-14 h-14 rounded-xl bg-[hsl(195,90%,50%)]/20 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-[hsl(195,90%,50%)]" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">E-mail</h3>
              <p className="text-muted-foreground mb-2">Resposta em até 24h</p>
              <p className="font-semibold">contato@invictus.com.br</p>
            </div>

            <div className="glass-card rounded-2xl p-6 text-center hover-lift">
              <div className="w-14 h-14 rounded-xl bg-[hsl(195,90%,50%)]/20 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-[hsl(195,90%,50%)]" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Horário</h3>
              <p className="text-muted-foreground mb-2">Atendimento comercial</p>
              <p className="font-semibold">Seg-Sex: 8h às 18h</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="glass-card rounded-2xl p-8">
              <h2 className="font-display text-2xl font-bold mb-6">Envie uma mensagem</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Nome</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-12 bg-muted/50 border-border/50"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Telefone</label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="h-12 bg-muted/50 border-border/50"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">E-mail</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="h-12 bg-muted/50 border-border/50"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Assunto</label>
                  <Input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="h-12 bg-muted/50 border-border/50"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Mensagem</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-muted/50 border-border/50 resize-none"
                  />
                </div>
                
                <Button
                  type="submit"
                  variant="cyan"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : (
                    <>
                      Enviar Mensagem
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Locations */}
            <div>
              <h2 className="font-display text-2xl font-bold mb-6">Nossas Unidades</h2>
              
              <div className="space-y-4">
                {[
                  {
                    state: "São Paulo",
                    city: "São Paulo - SP",
                    address: "Av. Paulista, 1000 - Bela Vista",
                    phone: "(11) 99999-9999",
                  },
                  {
                    state: "Rio de Janeiro",
                    city: "Rio de Janeiro - RJ",
                    address: "Av. Rio Branco, 500 - Centro",
                    phone: "(21) 99999-9999",
                  },
                  {
                    state: "Minas Gerais",
                    city: "Belo Horizonte - MG",
                    address: "Av. Afonso Pena, 2000 - Funcionários",
                    phone: "(31) 99999-9999",
                  },
                ].map((location) => (
                  <div key={location.state} className="glass-card rounded-xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[hsl(45,90%,55%)]/20 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-[hsl(45,90%,55%)]" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-lg mb-1">{location.state}</h3>
                        <p className="text-sm text-muted-foreground mb-1">{location.city}</p>
                        <p className="text-sm text-muted-foreground mb-1">{location.address}</p>
                        <p className="text-sm font-medium">{location.phone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* FAQ CTA */}
              <div className="glass-card rounded-xl p-6 mt-6">
                <h3 className="font-display font-semibold text-lg mb-2">Dúvidas frequentes?</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Confira nossa página de perguntas frequentes para respostas rápidas.
                </p>
                <Button variant="glass" className="w-full">
                  Ver FAQ
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
