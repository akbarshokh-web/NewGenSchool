/**
 * NEWGEN School - Backend API Service & Client
 * 
 * Ushbu modul frontendni haqiqiy Node.js / Python / Go / PHP / NestJS backendga
 * to'g'ridan-to'g'ri ulash uchun tayyorlangan.
 * 
 * QAYERGA SILKA QO'YISH KERAK:
 * 1. .env / .env.production fayliga VITE_API_URL=https://new-gen-school-bkend.vercel.app/api/v1 qo'ying
 *    (lokal backend uchun http://localhost:5000/api/v1).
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

const DEFAULT_API_URL = import.meta.env.DEV
  ? 'http://localhost:5000/api/v1'
  : 'https://new-gen-school-bkend.vercel.app/api/v1';

// Backend asosiy manzili (o'zgartirish oson)
export const API_BASE_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/+$/, '');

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
  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...(options.headers || {})
      }
    });

  } catch (error) {
    // Backend ulanmagan bo'lsa, konsolda ma'lumot berib fallback qaytaramiz
    console.info(`[NewGen API] ${endpoint} ulanmadi (Mock rejim ishlatilmoqda):`, error.message);
    return fallbackData;
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `HTTP xatolik: ${response.status}`);
  return data;
}

// ==========================================
// 1. AUTH & ROLLAR ENDPOINTLARI
// ==========================================
export const AuthAPI = {
  // POST /api/v1/auth/login
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.message || 'Login yoki parol noto‘g‘ri.');
      error.status = response.status;
      throw error;
    }
    return data;
  },

  // GET /api/v1/auth/me
  getProfile: async (role) => {
    return request('/auth/me', {}, userProfiles[role] || userProfiles['OвЂquvchi']);
  }
};

export const AdminAPI = {
  listUsers: () => request('/auth/users'),
  changeUserPassword: (userId, newPassword) => request(`/auth/users/${userId}/password`, {
    method: 'PATCH', body: JSON.stringify({ newPassword })
  }),
  changeMyPassword: (currentPassword, newPassword) => request('/auth/password', {
    method: 'PATCH', body: JSON.stringify({ currentPassword, newPassword })
  })
};

export const StudentAPI = {
  list: () => request('/auth/students'),
  create: (student) => request('/auth/students', { method: 'POST', body: JSON.stringify(student) }),
  markAttendance: (studentId, status) => request(`/auth/students/${studentId}/attendance`, {
    method: 'POST', body: JSON.stringify({ status })
  })
};

// ==========================================
// 2. ESP32 IOT & AUDIO STREAM ENDPOINTLARI
// ==========================================
export const IoTAPI = {
  listDevices: () => request('/iot/devices'),
  addDevice: (device) => request('/iot/devices', { method: 'POST', body: JSON.stringify(device) }),
  removeDevice: (deviceId) => request(`/iot/devices/${encodeURIComponent(deviceId)}`, { method: 'DELETE' }, { ok: false }),
  listLogs: () => request('/iot/logs'),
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
    });
  },

  // POST /api/v1/ai/khwarizmi
  askKhwarizmi: async (question) => {
    return request('/ai/khwarizmi', {
      method: 'POST',
      body: JSON.stringify({ question })
    });
  },

  editUzbekText: async (text) => request('/ai/uzbek-editor', {
    method: 'POST', body: JSON.stringify({ text })
  }),

  // POST /api/v1/ai/quiz-generator
  generateQuiz: async (topic, count = 5) => {
    return request('/ai/quiz-generator', {
      method: 'POST',
      body: JSON.stringify({ topic, count })
    });
  },

  // POST /api/v1/ai/tts
  synthesizeSpeech: async (text, voiceId) => {
    const token = localStorage.getItem('newgen_token');
    if (!token) throw new Error('TTS uchun kirish tokeni kerak.');
    const response = await fetch(`${API_BASE_URL}/ai/tts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ text, ...(voiceId ? { voiceId } : {}) })
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || `HTTP xatolik: ${response.status}`);
    }
    return response.blob();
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
