import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, ChevronDown } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const WHATSAPP_NUMBER = '5521988886692';

const serviceOptions = [
  'Instalação Split',
  'Instalação ACJ',
  'Manutenção Preventiva',
  'Limpeza & Higienização',
  'Reparo / Conserto',
  'Recarga de Gás',
  'Outro',
];

const timeOptions = [
  'Manhã (10h - 12h)',
  'Tarde (14h - 18h)',
  'Noite (18h - 19h)',
];

interface Message {
  from: 'bot' | 'user';
  text: string;
}

type Step =
  | 'service'
  | 'name'
  | 'phone'
  | 'address'
  | 'date'
  | 'time'
  | 'done';

interface Data {
  service?: string;
  name?: string;
  phone?: string;
  address?: string;
  date?: string;
  time?: string;
}

const botMessages: Record<Step, string> = {
  service: 'Olá! Sou o assistente do Seu Brother Refrigeração 😊\n\nQual serviço você precisa?',
  name: 'Ótimo! Qual é o seu nome completo?',
  phone: 'Perfeito! Agora me informe seu WhatsApp para contato:',
  address: 'Qual é o endereço para atendimento?\n(Rua, número, bairro e cidade)',
  date: 'Qual data você prefere para o atendimento?\n(ex: 10/03/2026)',
  time: 'Qual horário prefere?',
  done: 'Obrigado! Clique no botão abaixo para enviar o agendamento pelo WhatsApp. 🔧❄️',
};

export default function ChatScheduler() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState<Step>('service');
  const [input, setInput] = useState('');
  const [data, setData] = useState<Data>({});
  const [started, setStarted] = useState(false);
  const [unread, setUnread] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const addMessage = (msg: Message) =>
    setMessages((prev) => [...prev, msg]);

  const botSay = (text: string) =>
    addMessage({ from: 'bot', text });

  const userSay = (text: string) =>
    addMessage({ from: 'user', text });

  const startChat = () => {
    if (!started) {
      setStarted(true);
      setTimeout(() => botSay(botMessages['service']), 300);
    }
  };

  const handleOpen = () => {
    setOpen(true);
    setUnread(false);
    startChat();
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  useEffect(() => {
    if (!open && started && messages.length > 0) {
      setUnread(true);
    }
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const nextStep = (current: Step): Step => {
    const flow: Step[] = ['service', 'name', 'phone', 'address', 'date', 'time', 'done'];
    const idx = flow.indexOf(current);
    return flow[idx + 1] ?? 'done';
  };

  const handleServiceSelect = (service: string) => {
    userSay(service);
    setData({ ...data, service });
    const next = nextStep(step);
    setStep(next);
    setTimeout(() => botSay(botMessages[next]), 400);
  };

  const handleTimeSelect = (time: string) => {
    userSay(time);
    setData({ ...data, time });
    setStep('done');
    setTimeout(() => botSay(botMessages['done']), 400);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    setInput('');
    userSay(text);

    let newData = { ...data };
    if (step === 'name') newData.name = text;
    else if (step === 'phone') newData.phone = text;
    else if (step === 'address') newData.address = text;
    else if (step === 'date') newData.date = text;

    setData(newData);

    const next = nextStep(step);
    setStep(next);
    setTimeout(() => botSay(botMessages[next]), 400);
  };

  const handleWhatsApp = () => {
    const msg = `
Olá! Gostaria de agendar um serviço.

Serviço: ${data.service}
Nome: ${data.name}
Telefone: ${data.phone}
Endereço: ${data.address}
Data: ${data.date}
Horário: ${data.time}
`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const showTextInput = ['name', 'phone', 'address'].includes(step);

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 flex flex-col bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
          style={{ maxHeight: '520px' }}>
          
          <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-sm">Seu Brother</p>
              <p className="text-blue-100 text-xs">Refrigeração</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white">
              <ChevronDown size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm whitespace-pre-line ${
                  msg.from === 'bot'
                    ? 'bg-white border border-gray-200 text-gray-800'
                    : 'bg-blue-600 text-white'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {step === 'service' && started && (
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleServiceSelect(s)}
                    className="bg-white border border-blue-200 hover:bg-blue-50 text-blue-700 text-xs px-3 py-1.5 rounded-full"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {step === 'time' && (
              <div className="flex flex-col gap-2">
                {timeOptions.map((t) => (
                  <button
                    key={t}
                    onClick={() => handleTimeSelect(t)}
                    className="bg-white border border-blue-200 hover:bg-blue-50 text-blue-700 text-sm px-4 py-2 rounded-xl text-left"
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
{step === 'date' && (
  <div className="flex justify-center mt-2">
    <DatePicker
      selected={selectedDate}
      onChange={(date: Date | null) => {
        if (!date) return;

        setSelectedDate(date);

        const formatted = date.toLocaleDateString('pt-BR');

        userSay(formatted);
        setData({ ...data, date: formatted });

        const next = nextStep('date');
        setStep(next);

        setTimeout(() => botSay(botMessages[next]), 400);
      }}
      minDate={new Date()}
      inline
    />
  </div>
)}
            {step === 'done' && (
              <div className="flex justify-center">
                <button
                  onClick={handleWhatsApp}
                  className="bg-green-500 hover:bg-green-400 text-white font-semibold text-sm px-5 py-2.5 rounded-xl"
                >
                  Enviar via WhatsApp
                </button>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {showTextInput && (
            <div className="p-3 border-t bg-white flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Digite sua resposta..."
                className="flex-1 border rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-200 text-white p-2.5 rounded-xl"
              >
                <Send size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      {!open && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
          <a
            href="https://www.instagram.com/seubrotherrefrigera/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-purple-600 to-pink-500 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg"
          >
            IG
          </a>

          <button
            id="open-chat-button"
            onClick={handleOpen}
            className="relative bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg"
          >
            <MessageCircle size={26} />
            {unread && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
            )}
          </button>
        </div>
      )}
    </>
  );
}