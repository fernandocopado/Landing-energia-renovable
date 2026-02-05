import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "¡Hola! Soy Alex, tu estratega de marketing para energías renovables. ¿En qué puedo ayudarte hoy? Puedo resolver dudas sobre generación de leads, estrategias de publicidad o cualquier tema de marketing solar/EV.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await axios.post(`${API}/chat`, {
        message: userMessage,
        session_id: sessionId,
      });
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response.data.response },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Lo siento, ha ocurrido un error. Por favor, intenta de nuevo o completa nuestro formulario para que te contactemos directamente.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window bg-[#0A0A0A] border border-[#27272A] flex flex-col" data-testid="chat-window">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#27272A]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#00FF94]/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#00FF94]" />
              </div>
              <div>
                <p className="font-bold text-sm">Alex</p>
                <p className="text-xs text-[#A1A1AA]">Estratega de Marketing</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#52525B] hover:text-white transition-colors"
              data-testid="btn-close-chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-[#00FF94]/20 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-[#00FF94]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] p-3 text-sm ${
                      msg.role === "user"
                        ? "bg-[#00FF94] text-black rounded-tl-xl rounded-tr-sm rounded-bl-xl rounded-br-xl"
                        : "bg-[#121212] text-white rounded-tl-sm rounded-tr-xl rounded-bl-xl rounded-br-xl"
                    }`}
                    data-testid={`chat-message-${index}`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-[#27272A] flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-[#A1A1AA]" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-[#00FF94]/20 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-[#00FF94]" />
                  </div>
                  <div className="bg-[#121212] p-3 rounded-tl-sm rounded-tr-xl rounded-bl-xl rounded-br-xl">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-[#52525B] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-[#52525B] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-[#52525B] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-[#27272A]">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe tu pregunta..."
                disabled={isLoading}
                className="bg-[#121212] border-[#27272A] focus:border-[#00FF94] text-sm"
                data-testid="chat-input"
              />
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-[#00FF94] text-black hover:bg-[#00CC76] px-3"
                data-testid="btn-send-message"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`chat-bubble bg-[#00FF94] text-black btn-glow ${
          isOpen ? "scale-90" : ""
        }`}
        data-testid="btn-toggle-chat"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}
