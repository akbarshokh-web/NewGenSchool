import { StudyAIAPI } from '../api/api.js';
import { repairMojibake } from './uzbekText.js';

let activeAudio = null;
let activeAudioUrl = null;
let speechRequestId = 0;

function cleanupAudio() {
  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio = null;
  }
  if (activeAudioUrl) {
    URL.revokeObjectURL(activeAudioUrl);
    activeAudioUrl = null;
  }
}

function speakWithWebSpeech(cleanText, requestId, onEndCallback = null) {
  if (requestId !== speechRequestId) return false;
  if (!('speechSynthesis' in window)) {
    console.warn('Speech Synthesis brauzerda mavjud emas');
    if (onEndCallback) onEndCallback();
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'uz-UZ';
  utterance.rate = 0.95; // Tabiiy nutq tezligi
  utterance.pitch = 1.05;

  if (onEndCallback) {
    const finish = () => {
      if (requestId === speechRequestId) onEndCallback();
    };
    utterance.onend = finish;
    utterance.onerror = finish;
  }

  window.speechSynthesis.speak(utterance);
  return true;
}

async function playElevenLabsOrFallback(cleanText, requestId, onEndCallback) {
  let handled = false;
  const fallback = () => {
    if (handled) return;
    handled = true;
    cleanupAudio();
    speakWithWebSpeech(cleanText, requestId, onEndCallback);
  };

  try {
    const blob = await StudyAIAPI.synthesizeSpeech(cleanText);
    if (requestId !== speechRequestId) return;

    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    activeAudio = audio;
    activeAudioUrl = url;

    audio.onended = () => {
      if (handled) return;
      handled = true;
      cleanupAudio();
      if (requestId === speechRequestId && onEndCallback) onEndCallback();
    };
    audio.onerror = fallback;

    await audio.play();
  } catch {
    fallback();
  }
}

function prepareUzbekSpeechText(text) {
  return repairMojibake(String(text || ''))
    .replace(/(\d+(?:[.,]\d+)?)\s*dB\b/gi, '$1 detsibel')
    .replace(/CO₂|CO2/g, 'karbonat angidrid')
    .replace(/(\d+(?:[.,]\d+)?)\s*°C/g, '$1 gradus Selsiy')
    .replace(/(\d+(?:[.,]\d+)?)\s*%/g, '$1 foiz')
    .replace(/([gGoO])[‘’ʻʼ\u02BB]/g, "$1'")
    .replace(/[·—–]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 5000);
}

// ElevenLabs TTS (backend /ai/tts) va brauzer Web Speech API zaxirasi bilan ovozda o'qish
export function stopSpeaking() {
  speechRequestId += 1;
  cleanupAudio();
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

export function speakUzbek(text, onEndCallback = null) {
  const requestId = ++speechRequestId;
  cleanupAudio();
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();

  const cleanText = prepareUzbekSpeechText(text);
  if (!cleanText) {
    if (onEndCallback) onEndCallback();
    return false;
  }

  playElevenLabsOrFallback(cleanText, requestId, onEndCallback);
  return true;
}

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



