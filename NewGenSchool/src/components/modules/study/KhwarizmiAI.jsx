import { useState } from 'react';
import Sticker from '../../common/Sticker';
import { Send, Scroll, User } from 'lucide-react';

function buildKhwarizmiReply(question) {
  const q = question.toLowerCase();
  if (q.includes('algoritm')) {
    return "Ey tolibi ilm! 'Algoritm' soвЂzi mening nomim вЂ” Al-Xorazmiyning lotincha talaffuzidan kelib chiqqandir. U biror masalani yechish uchun aniq ketma-ket bajariladigan qadamlar tizimidir. Misol uchun, bozorda guruch oвЂlchashda tarozi toshlarini tartib bilan qoвЂyish ham oddiy algoritmdir.";
  }
  if (q.includes('al-jabr') || q.includes('tenglama') || q.includes('matematika')) {
    return "Al-jabr val-muqobala ilmida ikki asosiy amal bor: 'Al-jabr' вЂ” manfiy hadni tenglikning narigi tomoniga musbat qilib oвЂtkazish (toвЂldirish), 'Al-muqobala' esa oвЂxshash hadlarni qisqartirishdir. Tasavvur qiling, ikki pallali tarozi muvozanatda turishi uchun har ikki tomonga teng ogвЂirlik qoвЂshiladi.";
  }
  return `Ey tolibi ilm! вЂњ${question}вЂќ haqidagi savolingiz hikmatga boydir. Hisob va tafakkurda har bir murakkab narsa kichik va ravshan boвЂlaklarga ajratilsa, haqiqat kundek ravshan boвЂladi. Keling, bu masalani hayotdagi teng taqsimot va oвЂlchov qonuniyatiga qiyoslab tahlil qilaylik!`;
}

export default function KhwarizmiAI() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Assalomu alaykum, ey tolibi ilm! Men Muhammad ibn Muso al-Xorazmiy boвЂlurman. Matematika, al-jabr va algoritmlarni hayotiy savdo-sotiq, meros taqsimoti va yer oвЂlchash misollari bilan tushuntiraman. Savolingizni bayon eting!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickTopics = [
    "Algoritm soвЂzi qayerdan kelgan?",
    "Al-jabr qoidasi nima?",
    "Tenglamalar hayotda nimaga kerak?"
  ];

  const sendMessage = (textToSend) => {
    if (!textToSend.trim()) return;
    const userText = textToSend.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: 'ai', text: buildKhwarizmiReply(userText) }]);
    }, 600);
  };

  return (
    <div className="flex flex-col h-[540px] bg-amber-50/40 dark:bg-slate-900/60 border-2 border-amber-200 dark:border-amber-900/50 rounded-2xl overflow-hidden shadow-inner">
      <div className="p-4 bg-amber-100/70 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-900/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-sm">
            <Scroll size={22} className="stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-black text-sm text-slate-900 dark:text-white">
                Al-Xorazmiy AI Alloma
              </h4>
              <Sticker tone="yellow" icon="award" size="sm">
                TARIXIY MENTOR
              </Sticker>
            </div>
            <p className="text-[11px] text-amber-800 dark:text-amber-300 font-medium">
              Fanlar va algoritmlarni hayotiy misollar bilan sodda tushuntirish
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-2 bg-white/80 dark:bg-slate-900 border-b border-amber-100 dark:border-amber-900/40 flex items-center gap-2 overflow-x-auto">
        <span className="text-[10px] font-extrabold uppercase text-amber-600 shrink-0">Mavzular:</span>
        {quickTopics.map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => sendMessage(topic)}
            className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 shrink-0"
          >
            {topic}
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
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-amber-600 border border-amber-300'
              }`}
            >
              {msg.sender === 'user' ? <User size={15} /> : <Scroll size={15} />}
            </div>

            <div
              className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed border ${
                msg.sender === 'user'
                  ? 'bg-amber-600 text-white border-amber-700 shadow-sm rounded-tr-none'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-amber-200 dark:border-amber-900/50 shadow-sm rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700 animate-pulse">
            <Scroll size={16} />
            <span>Al-Xorazmiy qoвЂlyozmalarni varaqlamoqda...</span>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="p-3 bg-white dark:bg-slate-900 border-t border-amber-200 dark:border-amber-900/60 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Allomaga savol yozing..."
          className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border-2 border-amber-200 dark:border-amber-900/60 rounded-xl focus:border-amber-600 focus:outline-none text-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold flex items-center gap-1.5 shadow-[2px_3px_0px_#92400e]"
        >
          <span>Yuborish</span>
          <Send size={15} className="stroke-[2.5]" />
        </button>
      </form>
    </div>
  );
}
