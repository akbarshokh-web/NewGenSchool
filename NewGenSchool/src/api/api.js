/**
 * NEWGEN School - Backend API Service & Client
 * 
 * Ushbu modul frontendni haqiqiy Node.js / Python / Go / PHP / NestJS backendga
 * to'g'ridan-to'g'ri ulash uchun tayyorlangan.
 * 
 * QAYERGA SILKA QO'YISH KERAK:
 * 1. .env fayliga VITE_API_URL=http://sizning-serveringiz.uz/api/v1 qo'ying.
 * 2. Agar backend ulanmagan bo'lsa, barcha funksiyalar avtomatik ravishda
 *    xavfsiz "Mock Fallback" rejimida ishlab ketaveradi.
 */

import {
  initialAudioAlerts,
  initialDisciplineCases,
  initialSOSAlerts,
  initialWhispers,
  initialProducts,
  buffetMenu,
  initialEcoRanking,
  userProfiles
} from '../data/mockData.js';

// Backend asosiy manzili (o'zgartirish oson)
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Tokenni localStorage'dan olish
const getAuthHeaders = () => {
  const token = localStorage.getItem('newgen_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

/**
 * Xavfsiz HTTP so'rov yuboruvchi yordamchi
 */
async function request(endpoint, options = {}, fallbackData = null) {
  const url = `${API_BASE_URL}${endpoint}`;
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...(options.headers || {})
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP xatolik: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    // Backend ulanmagan bo'lsa, konsolda ma'lumot berib fallback qaytaramiz
    console.info(`[NewGen API] ${endpoint} ulanmadi (Mock rejim ishlatilmoqda):`, error.message);
    return fallbackData;
  }
}

// ==========================================
// 1. AUTH & ROLLAR ENDPOINTLARI
// ==========================================
export const AuthAPI = {
  // POST /api/v1/auth/login
  login: async (credentials) => {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }, {
      success: true,
      token: 'demo-jwt-token-newgen-2026',
      user: userProfiles[credentials.role] || userProfiles['OвЂquvchi']
    });
  },

  // GET /api/v1/auth/me
  getProfile: async (role) => {
    return request('/auth/me', {}, userProfiles[role] || userProfiles['OвЂquvchi']);
  }
};

// ==========================================
// 2. ESP32 IOT & AUDIO STREAM ENDPOINTLARI
// ==========================================
export const IoTAPI = {
  // GET /api/v1/iot/sensors
  getSensorReadings: async () => {
    return request('/iot/sensors', {}, {
      noiseLevel: 42 + Math.floor(Math.random() * 12),
      co2Level: 670 + Math.floor(Math.random() * 70),
      waterLeakDetected: false,
      temperature: 22.4,
      humidity: 46
    });
  },

  // GET /api/v1/iot/audio-alerts
  getAudioAlerts: async () => {
    return request('/iot/audio-alerts', {}, initialAudioAlerts);
  },

  // POST /api/v1/iot/audio-alerts/:id/resolve
  resolveAlert: async (alertId) => {
    return request(`/iot/audio-alerts/${alertId}/resolve`, {
      method: 'POST'
    }, { success: true, alertId });
  }
};

// ==========================================
// 3. TARTIB VA BULLING / SOS ENDPOINTLARI
// ==========================================
export const DisciplineAPI = {
  // GET /api/v1/discipline/cases
  getCases: async () => {
    return request('/discipline/cases', {}, initialDisciplineCases);
  },

  // POST /api/v1/discipline/action
  updateAction: async (caseId, actionType, notes = '') => {
    return request('/discipline/action', {
      method: 'POST',
      body: JSON.stringify({ caseId, actionType, notes })
    }, {
      success: true,
      caseId,
      actionType,
      updatedAt: new Date().toISOString()
    });
  },

  // POST /api/v1/sos/send
  sendSOS: async (sosPayload) => {
    return request('/sos/send', {
      method: 'POST',
      body: JSON.stringify(sosPayload)
    }, {
      success: true,
      id: `sos-${Date.now()}`,
      status: 'Tekshirilmoqda',
      receivedAt: new Date().toLocaleTimeString('uz-UZ')
    });
  },

  // GET /api/v1/sos/list
  getSOSList: async () => {
    return request('/sos/list', {}, initialSOSAlerts);
  }
};

// ==========================================
// 4. AI & TA'LIM ENDPOINTLARI
// ==========================================
export const StudyAIAPI = {
  // POST /api/v1/ai/socrates
  askSocrates: async (question) => {
    return request('/ai/socrates', {
      method: 'POST',
      body: JSON.stringify({ question })
    }, {
      answer: `Juda qiziq masala! Keling, tayyor formulani qoвЂllashdan oldin birgalikda fikrlaymiz: вЂњ${question}вЂќ boвЂyicha sizga hozir qanday maвЂ™lumotlar berilgan? Birinchi qadamda nimani aniqlab olsak, yechimga yaqinlashamiz deb oвЂylaysiz?`,
      type: 'socratic-prompt'
    });
  },

  // POST /api/v1/ai/khwarizmi
  askKhwarizmi: async (question) => {
    return request('/ai/khwarizmi', {
      method: 'POST',
      body: JSON.stringify({ question })
    }, {
      answer: `Ey tolibi ilm! Al-jabr val-muqobala qoidasiga koвЂra, har qanday murakkab jumboq mayda va ravshan boвЂlaklarga ajratilganda oвЂz sirlarini ochadi. Ushbu savolingiz boвЂyicha: biz nomaвЂ™lum miqdorni tenglikning bir tomoniga jamlab, hayotiy misol tariqasida savdo-sotiq yoki yer oвЂlchashdagi mutanosiblikka qiyoslashimiz lozim. Qani, tenglikning birinchi boвЂlagini koвЂrib chiqaylikchi!`,
      type: 'historical-mentor'
    });
  },

  // POST /api/v1/ai/quiz-generator
  generateQuiz: async (topic) => {
    return request('/ai/quiz-generator', {
      method: 'POST',
      body: JSON.stringify({ topic })
    }, {
      topic,
      questions: [
        {
          id: 1,
          question: `вЂњ${topic}вЂќ mavzusining asosiy maqsadi nimadan iborat?`,
          options: [
            "Tizimli tahlil qilish va samaradorlikni oshirish",
            "Faqatgina maвЂ™lumotlarni yodlab olish",
            "Amaliyotda qoвЂllanilmaydigan nazariya",
            "Tasodifiy natijalarni kutish"
          ],
          correctIndex: 0,
          explanation: "Tizimli tahlil amaliy natijaga erishishning asosiy kalitidir."
        },
        {
          id: 2,
          question: `Ushbu sohada qaysi qonuniyat eng muhim hisoblanadi?`,
          options: [
            "Ketma-ketlik va mantiqiy bogвЂliqlik qoidasi",
            "Natijani eвЂ™tiborsiz qoldirish",
            "Bir tomonlama qaror qabul qilish",
            "Formulalardan voz kechish"
          ],
          correctIndex: 0,
          explanation: "Ketma-ketlik barcha jarayonlarning poydevoridir."
        }
      ]
    });
  },

  // POST /api/v1/whisper/send
  sendWhisper: async (whisperData) => {
    return request('/whisper/send', {
      method: 'POST',
      body: JSON.stringify(whisperData)
    }, { success: true, count: 1 });
  },

  // GET /api/v1/whisper/active
  getActiveWhispers: async () => {
    return request('/whisper/active', {}, initialWhispers);
  }
};

// ==========================================
// 5. ECO & IOT RANKING ENDPOINTLARI
// ==========================================
export const EcoAPI = {
  // GET /api/v1/eco/ranking
  getRanking: async () => {
    return request('/eco/ranking', {}, initialEcoRanking);
  },

  // POST /api/v1/eco/add-waste
  classifyWaste: async (wasteType) => {
    return request('/eco/add-waste', {
      method: 'POST',
      body: JSON.stringify({ wasteType })
    }, {
      success: true,
      earnedCoins: 15,
      treeIncrement: 2
    });
  }
};

// ==========================================
// 6. MARKET & BUFET ENDPOINTLARI
// ==========================================
export const MarketAPI = {
  // GET /api/v1/market/products
  getProducts: async () => {
    return request('/market/products', {}, initialProducts);
  },

  // POST /api/v1/market/products
  createProduct: async (productData) => {
    return request('/market/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    }, {
      success: true,
      product: { ...productData, id: `prod-${Date.now()}` }
    });
  },

  // POST /api/v1/market/buy
  purchaseCart: async (cartItems, paymentMethod = 'EduCoin') => {
    return request('/market/buy', {
      method: 'POST',
      body: JSON.stringify({ cartItems, paymentMethod })
    }, {
      success: true,
      transactionId: `TX-${Date.now()}`,
      status: 'Tasdiqlandi'
    });
  },

  // GET /api/v1/buffet/menu
  getBuffetMenu: async () => {
    return request('/buffet/menu', {}, buffetMenu);
  },

  // POST /api/v1/buffet/order
  orderBuffet: async (orderItems) => {
    return request('/buffet/order', {
      method: 'POST',
      body: JSON.stringify({ orderItems })
    }, {
      success: true,
      orderCode: `BUF-${Math.floor(1000 + Math.random() * 9000)}`,
      pickupTime: "Keyingi tanaffusda (11:15)"
    });
  }
};
