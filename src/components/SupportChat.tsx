import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Send, Bot, User, ChevronDown } from "lucide-react";

interface Message {
  id: string;
  type: "bot" | "user";
  content: string;
  timestamp: Date;
}

interface QuickQuestion {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const quickQuestions: QuickQuestion[] = [
  {
    id: "1",
    category: "Entregas",
    question: "Qual o prazo de entrega?",
    answer: "O prazo de entrega varia de acordo com a origem e destino da carga. Para entregas dentro do mesmo estado, o prazo médio é de 1 a 3 dias úteis. Para entregas interestaduais (MG, RJ, SP), o prazo é de 3 a 7 dias úteis. Oferecemos também o serviço de entrega expressa com coleta e entrega no mesmo dia para casos urgentes.",
  },
  {
    id: "2",
    category: "Entregas",
    question: "Como rastrear minha carga?",
    answer: "Você pode rastrear sua carga em tempo real através da nossa plataforma online ou aplicativo mobile. Basta acessar com seu login e senha, ou utilizar o código de rastreamento enviado por e-mail no momento da coleta. Nosso sistema GPS atualiza a localização a cada 30 segundos, garantindo precisão total.",
  },
  {
    id: "3",
    category: "Preços",
    question: "Como funciona a cotação de frete?",
    answer: "A cotação é calculada com base em diversos fatores: peso da carga, dimensões, distância, tipo de transporte (dedicado ou fracionado) e urgência da entrega. Você pode solicitar uma cotação gratuita através do nosso site ou entrando em contato pelo WhatsApp. Respondemos em até 2 horas em horário comercial.",
  },
  {
    id: "4",
    category: "Preços",
    question: "Vocês oferecem desconto para grandes volumes?",
    answer: "Sim! Oferecemos condições especiais e descontos progressivos para clientes com grande volume de entregas ou contratos mensais. Entre em contato com nossa equipe comercial para negociarmos uma proposta personalizada para sua empresa.",
  },
  {
    id: "5",
    category: "Cargas",
    question: "Quais tipos de carga vocês transportam?",
    answer: "Transportamos diversos tipos de carga: produtos industriais, eletrônicos, móveis, alimentos não perecíveis, e-commerce, documentos, entre outros. Temos veículos adequados para cada tipo de carga, incluindo baús refrigerados. Não transportamos cargas perigosas, inflamáveis ou ilícitas.",
  },
  {
    id: "6",
    category: "Cargas",
    question: "Minha carga está segurada?",
    answer: "Sim! Todas as cargas transportadas pela INVICTUS possuem cobertura de seguro completa contra roubo, furto, acidentes e avarias. O seguro está incluso no valor do frete. Para cargas de alto valor, oferecemos opções de seguro adicional com cobertura estendida.",
  },
  {
    id: "7",
    category: "Segurança",
    question: "Como vocês garantem a segurança da carga?",
    answer: "Nossa segurança é baseada em múltiplas camadas: rastreamento GPS 24/7, monitoramento em tempo real por equipe especializada, veículos com câmeras internas e externas, motoristas certificados e verificados, seguros completos, e protocolos de emergência com tempo de resposta inferior a 5 minutos.",
  },
  {
    id: "8",
    category: "GPS",
    question: "Como funciona o rastreamento por satélite?",
    answer: "Nosso sistema de rastreamento utiliza uma rede de satélites GPS de última geração, garantindo cobertura em todo o território nacional, inclusive em áreas remotas. Os dispositivos instalados em nossos veículos comunicam-se com até 4 satélites simultaneamente, proporcionando precisão de localização inferior a 1 metro.",
  },
  {
    id: "9",
    category: "Contato",
    question: "Quais são os horários de atendimento?",
    answer: "Nossa central de atendimento funciona de segunda a sexta, das 8h às 18h. O suporte de rastreamento e emergências opera 24 horas, 7 dias por semana. Você pode nos contatar por telefone, WhatsApp, e-mail ou chat online.",
  },
  {
    id: "10",
    category: "Serviços",
    question: "Vocês fazem coleta no local?",
    answer: "Sim! Realizamos coleta diretamente no endereço de origem, seja residência, empresa ou indústria. Basta agendar a coleta com pelo menos 24 horas de antecedência. Para serviços expressos, a coleta pode ser realizada em até 2 horas após a confirmação.",
  },
];

const categories = ["Todos", "Entregas", "Preços", "Cargas", "Segurança", "GPS", "Contato", "Serviços"];

export const SupportChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "bot",
      content: "Olá! 👋 Sou o assistente virtual da INVICTUS. Como posso ajudar você hoje? Selecione uma das perguntas frequentes abaixo ou digite sua dúvida.",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const filteredQuestions = selectedCategory === "Todos" 
    ? quickQuestions 
    : quickQuestions.filter(q => q.category === selectedCategory);

  const handleQuestionClick = (question: QuickQuestion) => {
    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: "user",
      content: question.question,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);

    // Show typing indicator
    setIsTyping(true);

    // Simulate bot typing and respond
    setTimeout(() => {
      setIsTyping(false);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        type: "bot",
        content: question.answer,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000 + Math.random() * 500);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Show typing indicator
    setIsTyping(true);

    // Find matching question or give default response
    const lowerInput = inputValue.toLowerCase();
    const matchingQuestion = quickQuestions.find(q => 
      q.question.toLowerCase().includes(lowerInput) || 
      lowerInput.includes(q.question.toLowerCase().split(" ").slice(0, 3).join(" "))
    );

    setTimeout(() => {
      setIsTyping(false);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        type: "bot",
        content: matchingQuestion 
          ? matchingQuestion.answer 
          : "Obrigado pela sua pergunta! Para um atendimento mais personalizado, recomendo entrar em contato com nossa equipe através do WhatsApp (11) 99999-9999 ou e-mail contato@invictus.com.br. Você também pode selecionar uma das perguntas frequentes acima para obter informações rápidas.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1500);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
          isOpen 
            ? "bg-[hsl(220,20%,15%)] rotate-0" 
            : "bg-gradient-to-br from-[hsl(195,100%,50%)] to-[hsl(195,80%,40%)] hover:scale-110"
        }`}
        style={{
          boxShadow: isOpen 
            ? "0 10px 40px hsl(220 20% 0% / 0.5)" 
            : "0 10px 40px hsl(195 100% 50% / 0.4)",
        }}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-foreground" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white" />
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] transition-all duration-500 ${
          isOpen 
            ? "opacity-100 translate-y-0 pointer-events-auto" 
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        <div 
          className="rounded-2xl overflow-hidden border border-border shadow-2xl"
          style={{
            background: "hsl(220 20% 6%)",
            boxShadow: "0 25px 80px hsl(220 20% 0% / 0.6)",
          }}
        >
          {/* Header */}
          <div 
            className="p-4 flex items-center gap-3"
            style={{
              background: "linear-gradient(135deg, hsl(195 100% 45%) 0%, hsl(195 80% 35%) 100%)",
            }}
          >
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Suporte INVICTUS</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-white/80">Online agora</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[350px] overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.type === "user" ? "flex-row-reverse" : ""}`}
              >
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === "bot" 
                      ? "bg-[hsl(195,100%,50%)]/20" 
                      : "bg-muted"
                  }`}
                >
                  {message.type === "bot" ? (
                    <Bot className="w-4 h-4 text-[hsl(195,100%,50%)]" />
                  ) : (
                    <User className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div 
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.type === "bot" 
                      ? "bg-muted rounded-tl-none" 
                      : "bg-[hsl(195,100%,50%)] text-[hsl(220,20%,4%)] rounded-tr-none"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[hsl(195,100%,50%)]/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[hsl(195,100%,50%)]" />
                </div>
                <div className="bg-muted rounded-2xl rounded-tl-none px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="border-t border-border p-3">
            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-2 scrollbar-none">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? "bg-[hsl(195,100%,50%)] text-[hsl(220,20%,4%)]"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Questions */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {filteredQuestions.slice(0, 4).map((q) => (
                <button
                  key={q.id}
                  onClick={() => handleQuestionClick(q)}
                  className="px-3 py-2 rounded-xl text-xs font-medium bg-muted/50 text-foreground hover:bg-[hsl(195,100%,50%)]/20 hover:text-[hsl(195,100%,50%)] transition-all whitespace-nowrap border border-transparent hover:border-[hsl(195,100%,50%)]/30"
                >
                  {q.question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[hsl(195,100%,50%)]/50"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(195,100%,50%)] to-[hsl(195,80%,40%)] flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[hsl(195,100%,50%)]/30 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
