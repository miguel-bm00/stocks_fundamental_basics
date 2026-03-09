import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const PREDEFINED_QUESTIONS = [
  "¿Cómo afecta un aumento de $10M en depreciación a los 3 estados asumiendo un 20% de impuestos?",
  "¿Cómo calculo el WACC de una empresa muy endeudada?",
  "¿Por qué el Net Income no es igual al Cash Flow Operativo?"
];

export const FinBotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: '¡Hola! Soy tu CFO Copilot. Estoy aquí para ayudarte a entender la interconexión entre la contabilidad y la valoración. ¿Qué duda financiera tienes hoy?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "Entendido. La mecánica contable de esto es la siguiente: El impacto empieza en la cuenta de resultados, modificando el beneficio antes de impuestos. Luego, su efecto neto viaja al balance vía 'Retained Earnings', y finalmente conciliamos el cambio no-monetario en el Estado de Flujos de Efectivo para llegar al impacto real en liquidez.";
      
      if (text.includes("depreciación")) {
        botResponse = "1) Income Statement: El EBIT baja $10M. Con impuestos al 20%, pagas $2M menos en impuestos. Net Income baja $8M.\n\n2) Cash Flow: Empiezas con Net Income de -$8M, pero sumas la depreciación (+$10M, porque es gasto no monetario). El Cash Flow Operativo SUBE $2M.\n\n3) Balance: Cash sube $2M, PP&E baja $10M. Total Activos baja $8M. En Pasivos/Equidad: Retained Earnings baja $8M. ¡El balance cuadra perfectly!";
      } else if (text.includes("WACC")) {
        botResponse = "El WACC (Coste Promedio Ponderado de Capital) es: (Coste de Deuda * %Deuda * (1-Tax Rate)) + (Coste de Equity * %Equity). Si la empresa está muy endeudada, el escudo fiscal (Tax Shield) de la deuda abarata su WACC inicial, pero si el riesgo de quiebra sube, los inversores exigirán un Coste de Equity mucho mayor, anulando el beneficio. Usa el CAPM para estimar Coste de Equity.";
      } else if (text.includes("Net Income")) {
        botResponse = "Porque el Net Income incluye partidas contables devengadas (Accruals) donde no ha habido movimiento real de dinero físico (ej: Depreciación y Amortización, Compensación en Acciones, Ventas a crédito no cobradas aún). El Cash Flow elimina todo ese 'ruido' contable para mostrar los billetes puros generados.";
      }

      const botMsg: Message = { id: (Date.now() + 1).toString(), sender: 'bot', text: botResponse };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Botón Flotante */}
      {!isOpen && (
        <button
           onClick={() => setIsOpen(true)}
           className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center group"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="absolute right-full mr-4 bg-slate-800 text-white text-xs py-1 px-3 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Pregunta al CFO
          </span>
        </button>
      )}

      {/* Ventana de Chat */}
      {isOpen && (
        <div className="bg-white w-[350px] sm:w-[400px] h-[550px] max-h-[80vh] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 fade-in duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 p-4 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-sm">CFO Copilot</h3>
                <p className="text-xs text-indigo-200 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Online
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`mt-auto shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                    msg.sender === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user' 
                      ? 'bg-indigo-600 text-white rounded-br-none' 
                      : 'bg-white border border-slate-200 text-slate-700 shadow-sm rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 text-slate-400 p-3 rounded-2xl rounded-bl-none max-w-[75%] flex gap-1 items-center h-10 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sugerencias Clikceables */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 bg-slate-50 flex flex-col gap-2 shrink-0">
              <p className="text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Sugerencias:</p>
              {PREDEFINED_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="text-left text-xs bg-white border border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50 text-slate-600 p-2 rounded-lg transition-colors leading-tight"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 border-t border-slate-200 bg-white shrink-0">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
              className="flex items-center gap-2 bg-slate-100 p-1 pl-3 rounded-full border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-300 transition-all"
            >
              <input 
                type="text"
                placeholder="Escribe tu duda financiera..."
                className="flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-700 placeholder:text-slate-400"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button 
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0"
              >
                <Send size={14} className={inputValue.trim() ? 'translate-x-[-1px] translate-y-[1px]' : ''} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
