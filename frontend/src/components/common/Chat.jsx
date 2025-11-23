import { useState, useEffect, useRef } from "react";
import { HiChatBubbleLeftRight, HiXMark } from "react-icons/hi2";
import { IoSend } from "react-icons/io5";

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll automático
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {

      const response = await fetch("http://localhost:4000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensaje: userMsg.content }),
      });

      if (!response.ok) throw new Error("Error en la respuesta");

      const data = await response.json();
      const botMsg = { role: "bot", content: data.respuesta };
      setMessages((prev) => [...prev, botMsg]);

    } catch (error) {
      console.error("Error:", error);

      const errorMsg = { role: "bot", content: "Ups, tuve una interferencia en la señal. 🎚️ Inténtalo de nuevo en unos segundos." };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-50 flex flex-col items-end font-sans">
      
      {open && (
        <div className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden mb-4 animate-fade-in-up origin-bottom-right">
          
          {/* Header */}
          <div className="bg-black text-white p-4 flex items-center justify-between rounded-t-2xl">
            <div className="flex items-center gap-2">
              <div className="bg-[#ebb208] p-1.5 rounded-full text-black">
                <HiChatBubbleLeftRight size={20} />
              </div>
              <span className="font-bold tracking-wide">ÁguilaBot AI</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition">
              <HiXMark size={24} />
            </button>
          </div>

          {/* Área de Mensajes */}
          <div className="p-4 h-80 overflow-y-auto bg-gray-50 space-y-3 custom-scrollbar">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm space-y-3 text-center px-6">
                <div className="bg-gray-100 p-4 rounded-full">
                   <HiChatBubbleLeftRight size={32} className="text-[#ebb208]" />
                </div>
                <p className="font-medium text-gray-600">¡Hola! Soy ÁguilaBot. 🦅</p>
                <p>Estoy aquí para ayudarte a profesionalizar tu sonido. Pregúntame por mezcla, producción o grabación.</p>
              </div>
            )}
            
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`p-3 rounded-xl max-w-[85%] text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${
                    m.role === "user" 
                    ? "bg-black text-white rounded-br-none" 
                    : "bg-[#ebb208] text-black rounded-bl-none font-medium"
                  }`}>
                  {m.content}
                </div>
              </div>
            ))}

            {/* Indicador de carga */}
            {isLoading && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-[#ebb208] p-3 rounded-xl rounded-bl-none text-black flex gap-1 items-center shadow-sm">
                  <div className="w-2 h-2 bg-black rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-black rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-black rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex items-center bg-gray-100 rounded-full px-2 py-1 border border-transparent focus-within:border-[#ebb208] focus-within:bg-white transition-all">
              <input
                className="flex-1 bg-transparent px-3 py-2 focus:outline-none text-black placeholder-gray-500 text-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu consulta..."
                disabled={isLoading}
                onKeyDown={(e) => e.key === "Enter" && !isLoading && handleSend()}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={`p-2 rounded-full transition ${
                  input.trim() && !isLoading
                    ? "bg-black text-[#ebb208] hover:scale-105 shadow-md" 
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                <IoSend size={18} className={input.trim() ? "pl-0.5" : ""} /> 
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botón Flotante */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="group bg-[#ebb208] text-black font-bold py-3 px-6 rounded-full shadow-[0_0_20px_rgba(235,178,8,0.4)] hover:shadow-[0_0_30px_rgba(235,178,8,0.6)] hover:scale-105 transition-all duration-300 flex items-center gap-3"
        >

          <span className="hidden sm:block text-sm sm:text-base whitespace-nowrap">¿Hablamos de tu música?</span>
          <div className="bg-black/10 p-1 rounded-full group-hover:rotate-12 transition-transform">
            <HiChatBubbleLeftRight size={24} />
          </div>
        </button>
      )}
    </div>
  );
}