import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Eye, EyeOff, ArrowLeft, Mail, Lock, User, CreditCard } from "lucide-react";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">(
    searchParams.get("mode") === "register" ? "register" : "login"
  );
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cpf: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    const modeParam = searchParams.get("mode");
    if (modeParam === "register") {
      setMode("register");
    } else {
      setMode("login");
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    
    // Format CPF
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

    setFormData((prev) => ({
      ...prev,
      [e.target.name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    if (mode === "register") {
      if (formData.password !== formData.confirmPassword) {
        toast.error("As senhas não coincidem");
        setIsLoading(false);
        return;
      }
      if (formData.password.length < 6) {
        toast.error("A senha deve ter pelo menos 6 caracteres");
        setIsLoading(false);
        return;
      }
      const cpfClean = formData.cpf.replace(/\D/g, "");
      if (cpfClean.length !== 11) {
        toast.error("CPF inválido");
        setIsLoading(false);
        return;
      }
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (mode === "login") {
      toast.success("Login realizado com sucesso!");
    } else {
      toast.success("Cadastro realizado com sucesso! Faça login para continuar.");
      setMode("login");
    }
    
    setIsLoading(false);
    
    // Redirect after login
    if (mode === "login") {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 xl:px-24">
        <div className="max-w-md w-full mx-auto">
          {/* Back button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Voltar ao início
          </Link>

          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(45,90%,55%)] to-[hsl(45,90%,70%)] flex items-center justify-center font-display font-bold text-[hsl(220,20%,4%)] text-2xl">
              I
            </div>
            <span className="font-display font-bold text-2xl">INVICTUS</span>
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl font-bold mb-2">
            {mode === "login" ? "Bem-vindo de volta" : "Crie sua conta"}
          </h1>
          <p className="text-muted-foreground mb-8">
            {mode === "login"
              ? "Entre com suas credenciais para acessar sua conta"
              : "Preencha os dados abaixo para se cadastrar"}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    name="name"
                    placeholder="Nome completo"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="pl-10 h-12 bg-muted/50 border-border/50 focus:border-[hsl(45,90%,55%)]"
                  />
                </div>

                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    name="cpf"
                    placeholder="CPF/CNPJ"
                    value={formData.cpf}
                    onChange={handleChange}
                    required
                    className="pl-10 h-12 bg-muted/50 border-border/50 focus:border-[hsl(45,90%,55%)]"
                  />
                </div>
              </>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                name="email"
                type="email"
                placeholder="E-mail"
                value={formData.email}
                onChange={handleChange}
                required
                className="pl-10 h-12 bg-muted/50 border-border/50 focus:border-[hsl(45,90%,55%)]"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Senha"
                value={formData.password}
                onChange={handleChange}
                required
                className="pl-10 pr-10 h-12 bg-muted/50 border-border/50 focus:border-[hsl(45,90%,55%)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {mode === "register" && (
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirmar senha"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="pl-10 h-12 bg-muted/50 border-border/50 focus:border-[hsl(45,90%,55%)]"
                />
              </div>
            )}

            {mode === "login" && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-[hsl(45,90%,55%)] hover:underline"
                >
                  Esqueceu a senha?
                </button>
              </div>
            )}

            <Button
              type="submit"
              variant="gold"
              size="lg"
              className="w-full h-12"
              disabled={isLoading}
            >
              {isLoading
                ? "Carregando..."
                : mode === "login"
                ? "Entrar"
                : "Cadastrar"}
            </Button>
          </form>

          {/* Toggle mode */}
          <p className="text-center mt-6 text-muted-foreground">
            {mode === "login" ? "Não tem uma conta?" : "Já tem uma conta?"}{" "}
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="text-[hsl(45,90%,55%)] font-semibold hover:underline"
            >
              {mode === "login" ? "Cadastre-se" : "Entrar"}
            </button>
          </p>
        </div>
      </div>

      {/* Right side - Visual */}
      <div className="hidden lg:flex flex-1 bg-muted/30 items-center justify-center relative overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, hsl(45 90% 55% / 0.1) 0%, transparent 70%)`,
          }}
        />
        
        {/* Decorative elements */}
        <div className="relative z-10 text-center px-8">
          <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[hsl(45,90%,55%)] to-[hsl(45,90%,70%)] flex items-center justify-center mx-auto mb-8 animate-float" style={{ boxShadow: '0 0 60px hsl(45 90% 55% / 0.4)' }}>
            <span className="font-display font-bold text-6xl text-[hsl(220,20%,4%)]">I</span>
          </div>
          <h2 className="font-display text-4xl font-bold mb-4">INVICTUS</h2>
          <p className="text-muted-foreground text-lg max-w-sm">
            Tecnologia de ponta em rastreamento e monitoramento de cargas
          </p>
        </div>

        {/* Animated grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(hsl(45 90% 55% / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(45 90% 55% / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>
    </div>
  );
};

export default Auth;
