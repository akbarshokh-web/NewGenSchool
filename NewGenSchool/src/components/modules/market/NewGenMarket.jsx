import { useState } from 'react';
import { motion } from 'motion/react';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import {
  Plus,
  ShoppingCart,
  Trash2,
  CreditCard,
  Coins,
  Star,
  PackagePlus
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export default function NewGenMarket() {
  const {
    products,
    addNewProduct,
    cart,
    addToCart,
    removeFromCart,
    checkoutCart,
    coins,
    currentUser
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState('Barchasi');
  const [showAddForm, setShowAddForm] = useState(false);

  // Yangi qo'l mehnati mahsuloti formasi
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Hunarmandchilik');
  const [priceEC, setPriceEC] = useState('95');
  const [description, setDescription] = useState('');

  const categories = ['Barchasi', ...Array.from(new Set(products.map((p) => p.category)))];
  const filteredProducts =
    categoryFilter === 'Barchasi'
      ? products
      : products.filter((p) => p.category === categoryFilter);

  const totalEC = cart.reduce((sum, item) => sum + (item.priceEC || 0), 0);
  const totalSom = cart.reduce((sum, item) => sum + (item.priceSom || 0), 0);

  const handlePublish = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const ec = Math.max(10, Number(priceEC) || 50);
    addNewProduct({
      id: `prod-${Date.now()}`,
      name: name.trim(),
      seller: currentUser?.name || 'Ali Valiyev',
      grade: currentUser?.grade || '9-A sinf',
      category,
      priceEC: ec,
      priceSom: ec * 250,
      rating: 5.0,
      stock: 4,
      description: description.trim() || "OвЂquvchi tomonidan mehr bilan tayyorlangan qoвЂl mehnati.",
      badge: "YANGI IJOD",
      tone: "lavender"
    });
    setName('');
    setDescription('');
    setShowAddForm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {/* Chap: Mahsulotlar vitrinasi */}
      <div className="lg:col-span-8 space-y-5">
        <Panel
          title="NewGen Market вЂ” OвЂquvchilar Bozori"
          sub="QoвЂl mehnati, 3D maket va ijod mahsulotlarini EduCoin yoki Payme/Click orqali xarid qiling"
          sticker="OвЂQUVCHI STARTAPI"
          stickerTone="yellow"
          stickerIcon="sparkles"
          action={showAddForm ? 'Formani yopish' : 'Yangi mahsulot qoвЂshish'}
          onAction={() => setShowAddForm(!showAddForm)}
          actionIcon={PackagePlus}
        >
          {showAddForm && (
            <form
              onSubmit={handlePublish}
              className="mb-5 p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border-2 border-purple-200 dark:border-purple-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-black uppercase text-purple-900 dark:text-purple-200">
                  Yangi qoвЂl mehnati mahsuloti qoвЂshish
                </h5>
                <Sticker tone="lavender" size="sm">+DAROMAD</Sticker>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Mahsulot nomi"
                  required
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-3 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
                >
                  <option>Hunarmandchilik</option>
                  <option>Robototexnika & STEM</option>
                  <option>SanвЂ™at & Kashtachilik</option>
                  <option>Eko-Dizayn</option>
                </select>
                <input
                  type="number"
                  min={10}
                  value={priceEC}
                  onChange={(e) => setPriceEC(e.target.value)}
                  placeholder="Narxi (EduCoin)"
                  required
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
                />
              </div>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Qisqacha tavsif (masalan: YogвЂochdan qoвЂlda oвЂyilgan...)"
                className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#4c1d95]"
              >
                Bozorga joylashtirish
              </button>
            </form>
          )}

          {/* Kategoriya filtrlari */}
          <div className="flex flex-wrap gap-2 mb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-all ${
                  categoryFilter === cat
                    ? 'bg-purple-600 text-white border-purple-800'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.map((p) => (
              <motion.article
                key={p.id}
                whileHover={{ y: -3 }}
                className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-[3px_4px_0px_#0f172a] flex flex-col justify-between"
              >
                <div className="p-4 bg-gradient-to-br from-purple-50 to-amber-50/50 dark:from-purple-950/40 dark:to-slate-800 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <Sticker tone={p.tone || 'lavender'} size="sm">{p.badge}</Sticker>
                  <span className="inline-flex items-center gap-1 text-xs font-black text-amber-600">
                    <Star size={13} className="fill-amber-400 text-amber-500" />
                    {p.rating}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400">
                      {p.seller} В· {p.grade}
                    </span>
                    <h4 className="font-black text-sm text-slate-900 dark:text-white mt-0.5">
                      {p.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-black text-purple-700 dark:text-purple-300 block">
                        {p.priceEC} EC
                      </span>
                      <span className="text-[11px] text-slate-400 font-bold">
                        {(p.priceSom || 0).toLocaleString('uz-UZ')} soвЂm
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(p)}
                      className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-[2px_2px_0px_#4c1d95]"
                    >
                      <Plus size={14} />
                      <span>Savatga</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Panel>
      </div>

      {/* O'ng: Savat va To'lov */}
      <div className="lg:col-span-4">
        <Panel
          title="Xarid Savati"
          sub={`Sizning balansingiz: ${coins} EC`}
          sticker={`${cart.length} TA MAHSULOT`}
          stickerTone="mint"
          stickerIcon="award"
        >
          {cart.length === 0 ? (
            <div className="py-10 text-center text-slate-400 space-y-2">
              <ShoppingCart size={32} className="mx-auto opacity-50" />
              <p className="text-xs font-bold">Savat hozircha boвЂsh</p>
              <p className="text-[11px]">Yoqqan mahsulotni savatga qoвЂshing</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-black text-slate-900 dark:text-white block truncate">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-purple-600 font-bold">
                        {item.priceEC} EC В· {(item.priceSom || 0).toLocaleString('uz-UZ')} soвЂm
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                      title="OвЂchirish"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>Jami EduCoin:</span>
                  <span className="font-black text-purple-700 dark:text-purple-300">{totalEC} EC</span>
                </div>
                <div className="flex justify-between text-xs font-bold">
                  <span>Jami SoвЂm:</span>
                  <span className="font-black text-slate-800 dark:text-white">
                    {totalSom.toLocaleString('uz-UZ')} soвЂm
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => checkoutCart('EduCoin')}
                  className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#4c1d95] flex items-center justify-center gap-2"
                >
                  <Coins size={15} />
                  <span>EduCoin bilan xarid qilish ({totalEC} EC)</span>
                </button>
                <button
                  type="button"
                  onClick={() => checkoutCart('Payme / Click')}
                  className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-2"
                >
                  <CreditCard size={15} />
                  <span>Payme / Click orqali toвЂlash</span>
                </button>
              </div>
            </div>
          )}
        </Panel>
      </div>
    </motion.div>
  );
}
