/**
 * NEWGEN School - Formatlash yordamchilari
 */

export function formatEduCoin(amount) {
  return `${Number(amount || 0).toLocaleString('uz-UZ')} EC`;
}

export function formatSom(amount) {
  return `${Number(amount || 0).toLocaleString('uz-UZ')} soвЂm`;
}

export function formatTimeAgo(timestamp) {
  if (!timestamp) return 'Hozirgina';
  const diff = Date.now() - new Date(timestamp).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Hozirgina';
  if (mins < 60) return `${mins} daqiqa oldin`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} soat oldin`;
  return `${Math.floor(hours / 24)} kun oldin`;
}

export function getCurrentUzTime() {
  const d = new Date();
  return d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
}
