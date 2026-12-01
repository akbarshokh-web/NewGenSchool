import { repairMojibake } from './uzbekText.js';

/**
 * NEWGEN School - Audio Helper Utility
 * Web Audio API (real audio chastotalari) va Web Speech API (nutq sintezi)
 * Hech qanday tashqi audio fayllarga bog'lanmasdan to'liq brauzerda real ovoz chiqaradi.
 */

// Web Audio API yordamida audio ogohlantirish signallari (Beep, Siren, Ping, Success)
export function playAlertSound(type = 'warning') {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    if (type === 'siren' || type === 'alarm') {
      // 2 tonli baland ogohlantirish signali (ESP32 Shovqin / SOS)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      
      // Chastota modulyatsiyasi
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.linearRampToValueAtTime(880, now + 0.25);
      osc.frequency.linearRampToValueAtTime(520, now + 0.5);
      osc.frequency.linearRampToValueAtTime(880, now + 0.75);
      
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    } else if (type === 'leak') {
      // Tomchi / Suv oqishi ovoz effekti
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.15);
      
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'success') {
      // EduCoin / Yutuq chiroyli akkord
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.35);
      });
    } else {
      // Oddiy bildirishnoma (Beep)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, now);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (err) {
    console.warn("Audio Context ishga tushirishda xatolik:", err);
  }
}

// Web Speech API - O'zbekcha matnni ovoz chiqarib o'qish (Surdo, OCR, Audio Alert)
export function speakUzbek(text, onEndCallback = null) {
  if (!('speechSynthesis' in window)) {
    console.warn("Speech Synthesis brauzerda mavjud emas");
    return false;
  }

  // Oldingi nutqni to'xtatish
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(repairMojibake(text));
  utterance.lang = 'uz-UZ';
  utterance.rate = 0.95; // Tabiiy nutq tezligi
  utterance.pitch = 1.05;

  if (onEndCallback) {
    utterance.onend = onEndCallback;
    utterance.onerror = onEndCallback;
  }

  window.speechSynthesis.speak(utterance);
  return true;
}

