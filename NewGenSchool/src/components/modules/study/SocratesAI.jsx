import { useState } from 'react';
import Sticker from '../../common/Sticker';
import { Send, Bot, User, HelpCircle } from 'lucide-react';
import LottieBadge from '../../common/LottieBadge';
import { aiBrainAnimation } from '../../../data/lottieAnimations.js';
import { useApp } from '../../../context/AppContext';

function buildSocraticReply(question, stepCount) {
  const q = question.toLowerCase();
  if (q.includes('pifagor') || q.includes('uchburchak') || q.includes('geometriya')) {
    return "Ajoyib savol! Tayyor formulani yozishdan oldin tasavvur qiling: toвЂgвЂri burchakli uchburchakning qaysi tomoni eng uzun boвЂladi va nima uchun uning kvadrati qolgan ikki tomon kvadratlari yigвЂindisiga bogвЂliq deb oвЂylaysiz?";
  }
  if (q.includes('tenglama') || q.includes('x') || q.includes('algebra') || q.includes('kvadrat')) {
    return "Keling, birgalikda tahlil qilaylik: bu tenglamada nomaвЂ™lum qiymatni yolgвЂiz qoldirish uchun avval qaysi amalni bajarish mantiqan toвЂgвЂri boвЂladi? OвЂz fikringizni ayting.";
  }
  if (q.includes('fizika') || q.includes('tezlik') || q.includes('kuch') || q.includes('nyuton')) {
    return "Qiziq holat! Agar jismga tashqi kuch taвЂ™sir qilmasa, uning harakati qanday kechadi deb oвЂylaysiz? Kundalik hayotdan bitta misol keltira olasizmi?";
  }
  if (q.includes('algoritm') || q.includes('dastur') || q.includes('kod') || q.includes('rekursiya')) {
    return "ZoвЂr yoвЂnalish! Agar murakkab vazifani oвЂzidan kichikroq aynan shunday vazifalarga boвЂlsak, jarayon cheksiz davom etmasligi uchun qanday shart (toвЂxtash nuqtasi) qoвЂyishimiz kerak?";
  }
  if (stepCount > 1) {
    return `Fikrlashingiz toвЂgвЂri yoвЂlda! Endi keyingi qadam: siz aytgan вЂњ${question}вЂќ xulosasini amaliy misolda tekshirib koвЂrsak, qanday natija chiqadi?`;
  }
  return `Juda qiziq masala! Tayyor javobni aytishdan koвЂra, keling birga kashf qilamiz: вЂњ${question}вЂќ mavzusida sizga hozir qaysi boshlangвЂich maвЂ™lumotlar aniq maвЂ™lum va birinchi qadamda nimani taqqoslab koвЂrishimiz kerak?`;
}

export default function SocratesAI() {
  const { notify } = useApp();
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Salom! Men Sokrat metodikasi boвЂyicha ishlovchi AI murabbiyman. Men sizga tayyor javob bermayman вЂ” balki yoвЂnaltiruvchi savollar orqali oвЂz aqlingiz bilan yechim topishingizga yordam beraman. Qaysi mavzu yoki misolni koвЂrib chiqamiz?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    "Pifagor teoremasi nimaga kerak?",
    "2x + 6 = 14 tenglamani qanday yechamiz?",
    "Rekursiya algoritmi nima?"
  ];

  const sendQuestion = (textToAsk) => {
    if (!textToAsk.trim()) return;
    const userText = textToAsk.trim();
    const stepCount = messages.filter((m) => m.sender === 'user').length + 1;

    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: 'ai', text: buildSocraticReply(userText, stepCount) }]);
    }, 550);
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="flex flex-col h-[540px] bg-slate-50 dark:bg-slate-900/60 border-2 border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-inner">
      <div className="p-4 bg-purple-50 dark:bg-purple-950/50 border-b border-purple-200 dark:border-purple-800/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border-2 border-purple-300 flex items-center justify-center shadow-sm">
            <LottieBadge animationData={aiBrainAnimation} size={32} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-black text-sm text-slate-900 dark:text-white">
                Sokrat AI Murabbiy
              </h4>
              <Sticker tone="lavender" icon="sparkles" size="sm">
                TAYYOR JAVOB YOвЂQ
              </Sticker>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Bosqichma-bosqich yoвЂnaltiruvchi savollar orqali mustaqil fikrlash
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => notify("Sokrat rejimi: savol yozing va AI bergan savolga javob qaytarib oвЂzingiz yechim toping", 'info')}
          className="p-1.5 text-purple-600 hover:bg-purple-100 rounded-lg"
          title="Qoida"
        >
          <HelpCircle size={18} />
        </button>
      </div>

      {/* Tezkor namuna savollar */}
      <div className="px-4 py-2 bg-white/80 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
        <span className="text-[10px] font-extrabold uppercase text-slate-400 shrink-0">Namuna:</span>
        {quickPrompts.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendQuestion(q)}
            className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:bg-purple-100 shrink-0 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 max-w-[88%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-black ${
                msg.sender === 'user'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-purple-600 border border-purple-200 dark:border-purple-800'
              }`}
            >
              {msg.sender === 'user' ? <User size={15} /> : <Bot size={15} />}
            </div>

            <div
              className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed border ${
                msg.sender === 'user'
                  ? 'bg-purple-600 text-white border-purple-700 shadow-sm rounded-tr-none'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 shadow-sm rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs font-bold text-purple-600 animate-pulse">
            <Bot size={16} />
            <span>Sokrat yoвЂnaltiruvchi savol tayyorlamoqda...</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Misol yoki savolingizni yozing..."
          className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none text-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold flex items-center gap-1.5 shadow-[2px_3px_0px_#4c1d95]"
        >
          <span>SoвЂrash</span>
          <Send size={15} className="stroke-[2.5]" />
        </button>
      </form>
    </div>
  );
}
