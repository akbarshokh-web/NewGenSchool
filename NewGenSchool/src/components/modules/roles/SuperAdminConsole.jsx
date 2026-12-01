import { motion } from 'motion/react';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import AnimatedCounter from '../../common/AnimatedCounter';
import {
  ShieldCheck,
  ArrowUpRight,
  ArrowDownRight,
  ScrollText
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export default function SuperAdminConsole({ mode = 'all' }) {
  const {
    role,
    transactions,
    systemLogs,
    rolePermissions,
    toggleRolePermission
  } = useApp();

  const totalEarned = transactions
    .filter((t) => t.amountEC > 0)
    .reduce((sum, t) => sum + t.amountEC, 0);
  const totalSpent = Math.abs(
    transactions
      .filter((t) => t.amountEC < 0)
      .reduce((sum, t) => sum + t.amountEC, 0)
  );
  const totalSom = transactions.reduce((sum, t) => sum + (t.amountSom || 0), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      {/* 1. Moliyaviy Hisobot & EduCoin Aylanmasi */}
      {(mode === 'all' || mode === 'finance') && (
        <Panel
          title="Moliyaviy Hisobot & EduCoin Aylanmasi"
          sub="Maktab ichki iqtisodiyoti: Market, Aqlli Bufet va Eco-mukofotlar"
          sticker={`${role.toUpperCase()} В· SUPER ADMIN`}
          stickerTone="yellow"
          stickerIcon="crown"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-200 dark:border-emerald-800">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                Emissiya qilingan (Kirim)
              </span>
              <div className="text-2xl font-black text-emerald-800 dark:text-emerald-200 mt-1">
                +<AnimatedCounter value={totalEarned + 24500} suffix=" EC" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border-2 border-purple-200 dark:border-purple-800">
              <span className="text-xs font-bold text-purple-700 dark:text-purple-300">
                Bozor va Bufet sarfi
              </span>
              <div className="text-2xl font-black text-purple-900 dark:text-purple-200 mt-1">
                <AnimatedCounter value={totalSpent + 18200} suffix=" EC" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-200 dark:border-amber-800">
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                Payme / Click aylanmasi
              </span>
              <div className="text-2xl font-black text-amber-900 dark:text-amber-200 mt-1">
                <AnimatedCounter value={totalSom + 1450000} suffix=" soвЂm" />
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      tx.type === 'income'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {tx.type === 'income' ? <ArrowUpRight size={17} /> : <ArrowDownRight size={17} />}
                  </div>
                  <div>
                    <span className="text-xs font-black text-slate-900 dark:text-white block">
                      {tx.user} вЂ” {tx.item}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {tx.category} В· {tx.time}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  {tx.amountEC !== 0 && (
                    <Sticker tone={tx.amountEC > 0 ? 'mint' : 'peach'} size="sm">
                      {tx.amountEC > 0 ? `+${tx.amountEC} EC` : `${tx.amountEC} EC`}
                    </Sticker>
                  )}
                  {tx.amountSom > 0 && (
                    <span className="text-[11px] font-bold text-slate-500 block mt-0.5">
                      {tx.amountSom.toLocaleString('uz-UZ')} soвЂm
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      )}

      {/* 2. Foydalanuvchi rollarini boshqarish + Tizim jurnali */}
      {(mode === 'all' || mode === 'security') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Panel
            title="Foydalanuvchi Rollari va Ruxsatlar"
            sub="Direktor va Zavuch barcha rollar huquqlarini real vaqtda boshqaradi"
            sticker="RBAC BOSHQARUV"
            stickerTone="lavender"
            stickerIcon="crown"
          >
            <div className="space-y-3">
              {Object.entries(rolePermissions).map(([targetRole, perms]) => (
                <div
                  key={targetRole}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={16} className="text-purple-600" />
                      <span className="font-black text-sm text-slate-900 dark:text-white">
                        {targetRole}
                      </span>
                    </div>
                    {['Direktor', 'Zavuch'].includes(targetRole) && (
                      <Sticker tone="lavender" icon="crown" size="sm">SUPER ADMIN</Sticker>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    {Object.entries(perms).map(([permKey, enabled]) => (
                      <div
                        key={permKey}
                        className="flex items-center gap-2 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700"
                      >
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            role="switch"
                            aria-label={`${targetRole}: ${permKey}`}
                            checked={enabled}
                            onChange={() => toggleRolePermission(targetRole, permKey)}
                            className="peer sr-only"
                          />
                          <span className="relative h-5 w-9 rounded-full bg-slate-300 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-purple-600 peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-purple-500" />
                          <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                            {permKey}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Tizim va Xavfsizlik Jurnali"
            sub="Maktab ekotizimidagi barcha muhim amallar auditi"
            sticker="JONLI AUDIT"
            stickerTone="cyan"
          >
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {systemLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-start justify-between gap-2"
                >
                  <div className="flex items-start gap-2.5">
                    <ScrollText size={15} className="text-purple-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-xs font-black text-slate-900 dark:text-white block">
                        {log.action}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {log.actor} В· {log.time}
                      </span>
                    </div>
                  </div>
                  <Sticker tone="lavender" size="sm">{log.level}</Sticker>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}
    </motion.div>
  );
}
