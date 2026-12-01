import { useState } from 'react';
import { motion } from 'motion/react';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import { UtensilsCrossed, Plus, Trash2, Clock, CheckCircle2, Coins } from 'lucide-react';
import { buffetMenu } from '../../../data/mockData.js';
import { useApp } from '../../../context/AppContext';

export default function SmartBuffet() {
  const {
    buffetCart,
    addToBuffetCart,
    removeFromBuffetCart,
    checkoutBuffet,
    buffetOrders,
    coins
  } = useApp();

  const [pickupSlot, setPickupSlot] = useState('Keyingi tanaffus (11:15)');
  const totalEC = buffetCart.reduce((sum, item) => sum + (item.priceEC || 0), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      <div className="lg:col-span-8">
        <Panel
          title="Aqlli Bufet вЂ” Navbatsiz Buyurtma"
          sub="Dars tugashidan oldin buyurtma bering va tanaffusda maxsus kod bilan tayyor holda oling"
          sticker="SOGвЂLOM OVQAT"
          stickerTone="mint"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {buffetMenu.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[3px_4px_0px_#0f172a] flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Sticker tone={item.tone || 'mint'} size="sm">{item.badge}</Sticker>
                    <span className="text-[11px] font-bold text-slate-400">{item.calories}</span>
                  </div>
                  <h4 className="font-black text-sm text-slate-900 dark:text-white">{item.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
                    <Clock size={12} />
                    <span>Tayyorlanishi: {item.prepTime} В· {item.type}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-black text-emerald-700 dark:text-emerald-400 block">
                      {item.priceEC} EC
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">
                      {item.priceSom.toLocaleString('uz-UZ')} soвЂm
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToBuffetCart(item)}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-[2px_2px_0px_#065f46]"
                  >
                    <Plus size={14} />
                    <span>Tanlash</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <Panel
          title="Mening Buyurtmam"
          sub={`Balans: ${coins} EC`}
          sticker={`${buffetCart.length} TA TAOM`}
          stickerTone="yellow"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Olib ketish vaqti
              </label>
              <select
                value={pickupSlot}
                onChange={(e) => setPickupSlot(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700"
              >
                <option>Keyingi tanaffus (11:15)</option>
                <option>Katta tanaffus (12:10)</option>
                <option>Darsdan keyin (13:05)</option>
              </select>
            </div>

            {buffetCart.length === 0 ? (
              <div className="py-6 text-center text-slate-400">
                <UtensilsCrossed size={28} className="mx-auto opacity-50 mb-2" />
                <p className="text-xs font-bold">Hozircha taom tanlanmagan</p>
              </div>
            ) : (
              <div className="space-y-2">
                {buffetCart.map((item) => (
                  <div
                    key={item.buffetItemId}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white block">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-emerald-600 font-bold">{item.priceEC} EC</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromBuffetCart(item.buffetItemId)}
                      className="p-1 text-rose-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => checkoutBuffet(pickupSlot)}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#065f46] flex items-center justify-center gap-2"
            >
              <Coins size={15} />
              <span>EduCoin bilan buyurtma berish ({totalEC} EC)</span>
            </button>
          </div>
        </Panel>

        {buffetOrders.length > 0 && (
          <Panel title="Faol Buyurtma Chiptalari" sub="Bufet peshtaxtasida koвЂrsating">
            <div className="space-y-2.5">
              {buffetOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-300 dark:border-emerald-800 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-emerald-800 dark:text-emerald-300">
                      Kod: {order.id}
                    </span>
                    <Sticker tone="mint" size="sm">{order.status}</Sticker>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-semibold">
                    {order.items.join(', ')}
                  </p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <CheckCircle2 size={12} className="text-emerald-600" />
                    <span>{order.pickupSlot} В· -{order.totalEC} EC</span>
                  </p>
                </div>
              ))}
            </div>
          </Panel>
        )}
      </div>
    </motion.div>
  );
}
