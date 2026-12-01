import { useState } from 'react';
import { motion } from 'motion/react';
import { RingProgress } from '@mantine/core';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import {
  HeartPulse,
  Wallet,
  Send,
  MessageSquare,
  CheckCircle2
} from 'lucide-react';
import { todaySchedule } from '../../../data/mockData.js';
import { useApp } from '../../../context/AppContext';

export default function ParentPortal({ mode = 'all' }) {
  const { coins, transactions, parentMessages, sendParentMessage } = useApp();
  const [chatTarget, setChatTarget] = useState('Ustoz');
  const [msgText, setMsgText] = useState('');

  const filteredMessages = parentMessages.filter((m) => m.toRole === chatTarget);

  const handleSend = (e) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    sendParentMessage(chatTarget, msgText);
    setMsgText('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      {/* Farzand Davomati & Dars Jadvali */}
      {(mode === 'all' || mode === 'attendance') && (
        <Panel
          title="Farzandim: Ali Valiyev (9-A sinf) вЂ” Davomat va Jadval"
          sub="Bugun 08:14 da Face-ID orqali maktabga kirgan В· Kunlik davomat: 96.2%"
          sticker="MAKTABDA FAOL"
          stickerTone="mint"
          stickerIcon="check"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {todaySchedule.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-black text-purple-600 block">
                    {item.time} В· {item.room}
                  </span>
                  <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                    {item.subject}
                  </span>
                  <span className="text-[11px] text-slate-500 block">Ustoz: {item.teacher}</span>
                </div>
                <Sticker
                  tone={
                    item.status === 'Tugallandi'
                      ? 'mint'
                      : item.status === 'Joriy dars'
                      ? 'yellow'
                      : 'lavender'
                  }
                  size="sm"
                >
                  {item.status}
                </Sticker>
              </div>
            ))}
          </div>
        </Panel>
      )}

      {/* Qomat va Salomatlik */}
      {(mode === 'all' || mode === 'health') && (
        <Panel
          title="Qomat (Skolioz) va Salomatlik Holati"
          sub="Kamera ergonomikasi va 5 soniyalik ovozdan bio-tashxis koвЂrsatkichlari"
          sticker="SOGвЂLOM RIVOJLANISH"
          stickerTone="mint"
          stickerIcon="heart"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <RingProgress
                size={84}
                thickness={9}
                roundCaps
                sections={[{ value: 94, color: 'teal' }]}
                label={<span className="block text-center text-xs font-black">94%</span>}
              />
              <div>
                <span className="text-xs font-black text-slate-900 dark:text-white block">
                  Qomat indeksi
                </span>
                <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-bold">
                  Skolioz xavfi yoвЂq
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-1">
                <HeartPulse size={16} className="text-rose-500" />
                <span className="text-xs font-black text-slate-900 dark:text-white">
                  Bio-energiya & Charchoq
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                Energiya: <b>88%</b> В· Charchoq darajasi past. Tanaffusda sogвЂlom ovqatlanish tavsiya etiladi.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span className="text-xs font-black text-slate-900 dark:text-white">
                  Psixologik muhit
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                Sinfdoshlar bilan munosabat ijobiy, faollik koвЂrsatkichi 96%.
              </p>
            </div>
          </div>
        </Panel>
      )}

      {/* EduCoin va Xaridlar */}
      {(mode === 'all' || mode === 'coins') && (
        <Panel
          title="EduCoin Hamyoni va Xaridlar Nazorati"
          sub={`Joriy balans: ${coins} EC В· Oxirgi kirim va chiqimlar`}
          sticker={`${coins} EC`}
          stickerTone="yellow"
        >
          <div className="space-y-2.5">
            {transactions.slice(0, 6).map((tx) => (
              <div
                key={tx.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Wallet size={16} />
                  </div>
                  <div>
                    <span className="text-xs font-black text-slate-900 dark:text-white block">
                      {tx.item}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {tx.category} В· {tx.time}
                    </span>
                  </div>
                </div>

                <Sticker tone={tx.type === 'income' ? 'mint' : 'peach'} size="sm">
                  {tx.amountEC > 0 ? `+${tx.amountEC} EC` : `${tx.amountEC} EC`}
                </Sticker>
              </div>
            ))}
          </div>
        </Panel>
      )}

      {/* Ustoz va Psixolog bilan aloqa */}
      {(mode === 'all' || mode === 'chat') && (
        <Panel
          title="Ustoz va Psixolog bilan ToвЂgвЂridan-toвЂgвЂri Aloqa"
          sub="Farzandingiz boвЂyicha tezkor savol-javob va maslahatlar"
          sticker="JONLI CHAT"
          stickerTone="lavender"
        >
          <div className="flex gap-2 mb-4">
            {['Ustoz', 'Psixolog'].map((target) => (
              <button
                key={target}
                type="button"
                onClick={() => setChatTarget(target)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold border-2 flex items-center gap-1.5 ${
                  chatTarget === target
                    ? 'bg-purple-600 text-white border-purple-800'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <MessageSquare size={14} />
                <span>{target === 'Ustoz' ? 'Shoira Hakimova (Ustoz)' : 'Nodira Rahimova (Psixolog)'}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2.5 max-h-60 overflow-y-auto p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 mb-3">
            {filteredMessages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-2xl max-w-[85%] text-xs font-medium ${
                  m.isMe
                    ? 'ml-auto bg-purple-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                }`}
              >
                <span className="text-[10px] font-black opacity-80 block mb-1">
                  {m.sender} В· {m.time}
                </span>
                <p>{m.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={msgText}
              onChange={(e) => setMsgText(e.target.value)}
              placeholder={`${chatTarget}ga xabar yozing...`}
              className="flex-1 px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5"
            >
              <span>Yuborish</span>
              <Send size={14} />
            </button>
          </form>
        </Panel>
      )}
    </motion.div>
  );
}
