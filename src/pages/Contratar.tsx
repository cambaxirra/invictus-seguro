import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { toast } from "sonner";
import { ArrowLeft, Truck, Package, MapPin, Calendar, User, Mail, Phone, CreditCard, Send } from "lucide-react";

const Contratar = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    // Dados pessoais
    name: "",
    email: "",
    phone: "",
    cpf: "",
    // Dados da carga
    cargoType: "",
    weight: "",
    dimensions: "",
    value: "",
    // Origem e destino
    originCity: "",
    originState: "",
    destCity: "",
    destState: "",
    pickupDate: "",
    // Observações
    observations: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    let value = e.target.value;
    
    if (e.target.name === "cpf") {
      value = value.replace(/\D/g, "");
      if (value.length > 11) value = value.slice(0, 11);
      if (value.length > 9) {
        value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
      } else if (value.length > 6) {
        value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");
      } else if (value.length > 3) {
        value = value.replace(/(\d{3})(\d{1,3})/, "$1.$2");
      }
    }

    if (e.target.name === "phone") {
      value = value.replace(/\D/g, "");
      if (value.length > 11) value = value.slice(0, 11);
      if (value.length > 10) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
      } else if (value.length > 6) {
        value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
      } else if (value.length > 2) {
        value = value.replace(/(\d{2})(\d{0,5})/, "($1) $2");
      }
    }

    setFormData((prev) => ({
      ...prev,
      [e.target.name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast.success("Solicitação enviada com sucesso! Entraremos em contato em até 24 horas.");
    setIsLoading(false);
    navigate("/");
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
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

          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Contratar <span className="text-gradient-gold">Serviço</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Preencha o formulário abaixo e receba um orçamento personalizado
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-12">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      s === step
                        ? "bg-gradient-to-r from-[hsl(45,90%,55%)] to-[hsl(45,90%,70%)] text-[hsl(220,20%,4%)]"
                        : s < step
                        ? "bg-[hsl(45,90%,55%)] text-[hsl(220,20%,4%)]"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`w-12 md:w-24 h-1 transition-all ${
                        s < step ? "bg-[hsl(45,90%,55%)]" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
              {/* Step 1: Dados Pessoais */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(45,90%,55%)]/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-[hsl(45,90%,55%)]" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl">Dados Pessoais</h2>
                      <p className="text-sm text-muted-foreground">Informações de contato</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Nome completo</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="h-12 bg-muted/50 border-border/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">CPF/CNPJ</label>
                      <Input
                        name="cpf"
                        value={formData.cpf}
                        onChange={handleChange}
                        required
                        className="h-12 bg-muted/50 border-border/50"
                      />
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
                </div>
              )}

              {/* Step 2: Dados da Carga */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(195,90%,50%)]/20 flex items-center justify-center">
                      <Package className="w-6 h-6 text-[hsl(195,90%,50%)]" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl">Dados da Carga</h2>
                      <p className="text-sm text-muted-foreground">Informações sobre o transporte</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Tipo de carga</label>
                      <Input
                        name="cargoType"
                        placeholder="Ex: Eletrônicos, Móveis, etc."
                        value={formData.cargoType}
                        onChange={handleChange}
                        required
                        className="h-12 bg-muted/50 border-border/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Peso estimado (kg)</label>
                      <Input
                        name="weight"
                        type="number"
                        value={formData.weight}
                        onChange={handleChange}
                        required
                        className="h-12 bg-muted/50 border-border/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Dimensões (AxLxC em cm)</label>
                      <Input
                        name="dimensions"
                        placeholder="Ex: 100x50x80"
                        value={formData.dimensions}
                        onChange={handleChange}
                        required
                        className="h-12 bg-muted/50 border-border/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Valor declarado (R$)</label>
                      <Input
                        name="value"
                        type="number"
                        value={formData.value}
                        onChange={handleChange}
                        required
                        className="h-12 bg-muted/50 border-border/50"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Origem e Destino */}
              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl">Origem e Destino</h2>
                      <p className="text-sm text-muted-foreground">Locais de coleta e entrega</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Origem</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Cidade</label>
                          <Input
                            name="originCity"
                            value={formData.originCity}
                            onChange={handleChange}
                            required
                            className="h-12 bg-muted/50 border-border/50"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Estado</label>
                          <select
                            name="originState"
                            value={formData.originState}
                            onChange={handleChange}
                            required
                            className="w-full h-12 rounded-lg bg-muted/50 border border-border/50 px-3"
                          >
                            <option value="">Selecione</option>
                            <option value="MG">Minas Gerais</option>
                            <option value="RJ">Rio de Janeiro</option>
                            <option value="SP">São Paulo</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Destino</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Cidade</label>
                          <Input
                            name="destCity"
                            value={formData.destCity}
                            onChange={handleChange}
                            required
                            className="h-12 bg-muted/50 border-border/50"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Estado</label>
                          <select
                            name="destState"
                            value={formData.destState}
                            onChange={handleChange}
                            required
                            className="w-full h-12 rounded-lg bg-muted/50 border border-border/50 px-3"
                          >
                            <option value="">Selecione</option>
                            <option value="MG">Minas Gerais</option>
                            <option value="RJ">Rio de Janeiro</option>
                            <option value="SP">São Paulo</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Data desejada do transporte</label>
                      <Input
                        name="pickupDate"
                        type="date"
                        value={formData.pickupDate}
                        onChange={handleChange}
                        required
                        className="h-12 bg-muted/50 border-border/50"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Observações */}
              {step === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(45,90%,55%)]/20 flex items-center justify-center">
                      <Send className="w-6 h-6 text-[hsl(45,90%,55%)]" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl">Finalizar</h2>
                      <p className="text-sm text-muted-foreground">Observações adicionais</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Observações (opcional)</label>
                    <Textarea
                      name="observations"
                      placeholder="Descreva informações adicionais sobre a carga ou entrega..."
                      value={formData.observations}
                      onChange={handleChange}
                      rows={15}
                      className="bg-muted/50 border-border/50 resize-none"
                    />
                  </div>

                  {/* Summary */}
                  <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
                    <h3 className="font-semibold mb-3">Resumo da solicitação</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="text-muted-foreground">Nome:</span>
                      <span>{formData.name}</span>
                      <span className="text-muted-foreground">Carga:</span>
                      <span>{formData.cargoType}</span>
                      <span className="text-muted-foreground">Rota:</span>
                      <span>{formData.originCity}/{formData.originState} → {formData.destCity}/{formData.destState}</span>
                      <span className="text-muted-foreground">Data:</span>
                      <span>{formData.pickupDate}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={prevStep}>
                    Voltar
                  </Button>
                )}
                {step < 4 ? (
                  <Button type="button" variant="gold" onClick={nextStep} className="ml-auto">
                    Próximo
                  </Button>
                ) : (
                  <Button type="submit" variant="gold" className="ml-auto" disabled={isLoading}>
                    {isLoading ? "Enviando..." : "Enviar Solicitação"}
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contratar;
