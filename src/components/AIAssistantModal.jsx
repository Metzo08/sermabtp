import React, { useState, useRef, useEffect } from 'react';
import { X, Send, User, Minimize2, ArrowRight, Clock, Cpu, ExternalLink } from 'lucide-react';
import DottedGlobeIcon from './DottedGlobeIcon';
import { getTemporalContext, generateIntelligentAnswer } from '../data/aiAssistantBrain';
import { useRouter } from '../context/RouterContext';

const quickQuestions = [
  'Domaines Béton armé (BA)',
  'Catégories Charpente métallique (CM)',
  'Types de prestations SERMA BTP',
  'Estimer un devis en ligne',
  'Prendre un RDV technique',
  'Vos horaires et coordonnées',
];

export default function AIAssistantModal({ isOpen, onClose }) {
  const { navigate } = useRouter();
  const [temporalState, setTemporalState] = useState(getTemporalContext());

  const [messages, setMessages] = useState(() => {
    const t = getTemporalContext();
    return [
      {
        sender: 'bot',
        text: `${t.greeting} ! Nous sommes le ${t.fullDate} (${t.timeString} à Dakar).\n\nJe suis l'assistant technique de SERMA BTP (RC : SN DKR-2012-B-2619, HLM Hann Mariste Lot Z/22). ${t.statusText}\n\nComment puis-je vous aider ?`,
        actionLinks: [
          { label: 'Services & prestations', path: '/services' },
          { label: 'Réalisations classées', path: '/realisations' },
          { label: 'Devis en ligne', path: '/devis' },
        ],
      },
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTemporalState(getTemporalContext());
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, isTyping]);

  if (!isOpen) return null;

  const handleActionClick = (action) => {
    if (action.isExternal || action.path.startsWith('tel:') || action.path.startsWith('http')) {
      window.location.href = action.path;
    } else {
      navigate(action.path);
      onClose();
    }
  };

  const handleSendMessage = async (text) => {
    const questionText = text || inputValue;
    if (!questionText.trim()) return;

    setMessages((prev) => [...prev, { sender: 'user', text: questionText }]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: questionText }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data && data.reply) {
          const localAi = generateIntelligentAnswer(questionText);
          setMessages((prev) => [
            ...prev,
            {
              sender: 'bot',
              text: data.reply,
              actionLinks: localAi.actionLinks || [],
            },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch {
      // Fallback local
    }

    setTimeout(() => {
      const intelligentResponse = generateIntelligentAnswer(questionText);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: intelligentResponse.text,
          actionLinks: intelligentResponse.actionLinks || [],
        },
      ]);
      setIsTyping(false);
    }, 320);
  };

  return (
    <aside
      aria-label="Assistant technique SERMA BTP"
      className="fixed inset-x-2 bottom-2 sm:inset-x-auto sm:right-6 sm:bottom-6 z-50 w-auto sm:w-[420px] max-w-[calc(100vw-1rem)] h-[560px] max-h-[86vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-globe-modal-open"
    >
      {/* En-tête Rouge & Blanc SERMA BTP */}
      <div className="bg-red-700 text-white p-3.5 px-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm overflow-hidden flex-shrink-0">
            <DottedGlobeIcon size={34} isAnimating={isTyping} isTriggering={isTyping} color="#dc2626" secondaryColor="#0f172a" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-xs sm:text-sm">Assistant SERMA BTP</h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 text-white">
                <span className={`h-1.5 w-1.5 rounded-full ${temporalState.isOpenNow ? 'bg-emerald-300' : 'bg-white'}`} />
                <span>{temporalState.isOpenNow ? 'Ouvert' : '24/7'}</span>
              </span>
            </div>
            <p className="text-[10px] text-red-100 flex items-center gap-1 mt-0.5">
              <Clock className="w-3 h-3" />
              <span>Dakar : {temporalState.timeString} • {temporalState.dayName}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-red-100 hover:text-white hover:bg-red-800 transition-colors cursor-pointer"
            aria-label="Réduire"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-red-100 hover:text-white hover:bg-red-800 transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs sm:text-sm">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[86%] p-3.5 rounded-xl text-xs leading-relaxed space-y-2.5 ${
                msg.sender === 'user'
                  ? 'bg-red-600 text-white rounded-tr-none shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-800 shadow-xs rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-line">{msg.text}</div>

              {msg.actionLinks && msg.actionLinks.length > 0 && (
                <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {msg.actionLinks.map((action, aIdx) => (
                    <button
                      key={aIdx}
                      type="button"
                      onClick={() => handleActionClick(action)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      <span>{action.label}</span>
                      {action.isExternal ? <ExternalLink className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-slate-500 text-[11px] pl-2 font-medium">
            <Cpu className="w-3.5 h-3.5 text-red-600 animate-pulse" />
            <span>Analyse en cours...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions rapides */}
      <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto text-[11px] whitespace-nowrap flex-shrink-0">
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSendMessage(q)}
            className="flex-shrink-0 px-2.5 py-1 rounded-full bg-slate-50 hover:bg-red-600 hover:text-white text-slate-700 border border-slate-200 transition-colors font-semibold cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Saisie */}
      <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 flex-shrink-0">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Posez votre question technique..."
          className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-red-600"
        />
        <button
          type="button"
          onClick={() => handleSendMessage()}
          disabled={!inputValue.trim()}
          className="p-2.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white transition-all flex-shrink-0 cursor-pointer"
          aria-label="Envoyer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
