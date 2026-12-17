import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  userProfiles,
  initialAudioAlerts,
  initialDisciplineCases,
  initialSOSAlerts,
  initialWhispers,
  initialProducts,
  initialEcoRanking,
  wasteCategories,
  initialParentMessages,
  initialPsychologistPlans,
  initialFinancialTransactions,
  initialSystemLogs,
  classStudentsList
} from '../data/mockData.js';
import { playAlertSound, speakUzbek } from '../utils/audioHelper.js';

const AppContext = createContext(null);
const schoolTeamRoles = ['Ustoz', 'Psixolog', 'Zavuch', 'Direktor'];

function readStoredValue(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    const value = stored ? JSON.parse(stored) : fallback;
    return value && typeof value === 'object' ? value : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  // Tanlangan rol va faol bo'lim
  const [role, setRole] = useState('');
  const [section, setSection] = useState('Umumiy koРІР‚Вrinish');
  const [darkMode, setDarkMode] = useState(false);

  // EduCoin balansi, savat va moliyaviy tranzaksiyalar
  const [walletBalances, setWalletBalances] = useState(() =>
    readStoredValue('newgen-wallet-balances', Object.fromEntries(classStudentsList.map((student) => [student.id, student.coins])))
  );
  const coins = walletBalances['st-1'] ?? 480;
  const setCoins = (nextValue) => {
    setWalletBalances((previous) => ({
      ...previous,
      'st-1': typeof nextValue === 'function' ? nextValue(previous['st-1'] ?? 480) : nextValue
    }));
  };
  const [cart, setCart] = useState([]);
  const [buffetCart, setBuffetCart] = useState([]);
  const [buffetOrders, setBuffetOrders] = useState([]);
  const [transactions, setTransactions] = useState(() => readStoredValue('newgen-coin-transactions', initialFinancialTransactions));

  // ESP32 Real-Time Sensorlar holati
  const [sensor, setSensor] = useState({
    noise: 44,
    co2: 675,
    waterLeak: false,
    temperature: 22.8,
    humidity: 48,
    activeNodes: 48,
    noiseHistory: [38, 41, 45, 42, 48, 44, 46, 44],
    lastUpdated: new Date().toLocaleTimeString('uz-UZ')
  });

  // ESP32 Audio ogohlantirishlar ro'yxati
  const [audioAlerts, setAudioAlerts] = useState(initialAudioAlerts);
  const [playingAlertId, setPlayingAlertId] = useState(null);

  // Tartib buzuvchilar va profilaktika holatlari
  const [disciplineCases, setDisciplineCases] = useState(initialDisciplineCases);

  // Anonim SOS signallari
  const [sosAlerts, setSosAlerts] = useState(initialSOSAlerts);

  // Tovushsiz Shivir ("Tushunmadim") signallari
  const [whispers, setWhispers] = useState(initialWhispers);

  // Eco-Ranking va Hissiyotli Sinf Daraxti
  const [ecoRanking, setEcoRanking] = useState(initialEcoRanking);
  const [treeProgress, setTreeProgress] = useState(72);

  // Bozor mahsulotlari
  const [products, setProducts] = useState(initialProducts);

  // Ota-ona va Ustoz/Psixolog chat xabarlari
  const [parentMessages, setParentMessages] = useState(initialParentMessages);

  // Psixolog profilaktika rejalari
  const [psychologistPlans, setPsychologistPlans] = useState(initialPsychologistPlans);

  // Super Admin tizim jurnali va rol ruxsatlari
  const [systemLogs, setSystemLogs] = useState(initialSystemLogs);
  const [rolePermissions, setRolePermissions] = useState({
    'OРІР‚Вquvchi': { marketPublish: true, anonymousSOS: true, aiAssistant: true },
    'Ota-ona': { directChat: true, healthMonitor: true, coinControl: true },
    'Ustoz': { aiQuizGen: true, whisperStream: true, disciplineReport: true },
    'Psixolog': { sosInbox: true, esp32Audio: true, preventionPlans: true },
    'Zavuch': { superAdmin: true, esp32Audio: true, roleManage: true },
    'Direktor': { superAdmin: true, esp32Audio: true, roleManage: true }
  });

  // Virtual sinf xonasi jihozlari
  const [unlockedDecorations, setUnlockedDecorations] = useState([
    "Smart Interaktiv Kvant Doskasi"
  ]);
  const [activeDecorations, setActiveDecorations] = useState([
    "Smart Interaktiv Kvant Doskasi"
  ]);

  // Bildirishnoma (Toast)
  const [toast, setToast] = useState(null);

  const addSystemLog = (action, level = 'Tizim') => {
    const profile = userProfiles[role] || userProfiles['OРІР‚Вquvchi'];
    setSystemLogs(prev => [
      {
        id: `log-${Date.now()}`,
        actor: `${profile.name} (${role || 'Tizim'})`,
        action,
        level,
        time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      },
      ...prev.slice(0, 24)
    ]);
  };

  const closeToast = () => setToast(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    if (type === 'success') {
      playAlertSound('success');
    } else if (type === 'error' || type === 'warning') {
      playAlertSound('warning');
    }
    setTimeout(() => {
      setToast(prev => (prev?.message === message ? null : prev));
    }, 3800);
  }, []);


  // Dark mode sinxronizatsiyasi
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('newgen-wallet-balances', JSON.stringify(walletBalances));
    } catch {
      // Xotira ruxsati bo'lmasa, holat joriy sessiyada ishlashda davom etadi.
    }
  }, [walletBalances]);

  useEffect(() => {
    try {
      localStorage.setItem('newgen-coin-transactions', JSON.stringify(transactions));
    } catch {
      // Xotira ruxsati bo'lmasa, holat joriy sessiyada ishlashda davom etadi.
    }
  }, [transactions]);

  // ESP32 sensorlar simulyatsiyasi (har 4 soniyada real o'zgaradi)
  useEffect(() => {
    const timer = setInterval(() => {
      setSensor(prev => {
        const deltaNoise = Math.floor(Math.random() * 11) - 5;
        const newNoise = Math.min(92, Math.max(34, prev.noise + deltaNoise));
        const newCo2 = Math.min(1080, Math.max(540, prev.co2 + Math.floor(Math.random() * 26) - 13));
        return {
          ...prev,
          noise: newNoise,
          co2: newCo2,
          temperature: +(22.3 + Math.random() * 1.1).toFixed(1),
          humidity: Math.floor(44 + Math.random() * 9),
          noiseHistory: [...prev.noiseHistory.slice(1), newNoise],
          lastUpdated: new Date().toLocaleTimeString('uz-UZ')
        };
      });
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Demo uchun suv tomchilashi yoki baland shovqin simulyatsiyasi (Super Admin / Psixolog)
  const triggerSensorEvent = (type) => {
    if (type === 'leak') {
      setSensor(prev => ({ ...prev, waterLeak: !prev.waterLeak }));
      playAlertSound('leak');
      notify('ESP32-WATER datchigi suv tomchilashi holatini yangiladi', 'warning');
    } else if (type === 'noise') {
      const highNoise = 89;
      setSensor(prev => ({
        ...prev,
        noise: highNoise,
        noiseHistory: [...prev.noiseHistory.slice(1), highNoise]
      }));
      const newAlert = {
        id: `alt-${Date.now()}`,
        location: "1-qavat markaziy foye",
        soundLevel: "89 dB",
        type: "siren",
        urgency: "high",
        title: "Favqulodda shovqin koРІР‚Вtarilishi (ESP32-MIC-01)",
        transcript: "ESP32 mikrofoni 89 dB baland tovush va yugurish ovozlarini qayd etdi.",
        desc: "Jonli simulyatsiya orqali aniqlangan baland shovqin signali.",
        time: "Hozirgina",
        status: "Yangi",
        resolved: false,
        classRelevant: true
      };
      setAudioAlerts(prev => [newAlert, ...prev]);
      playAlertSound('siren');
      addSystemLog('ESP32-MIC-01 favqulodda shovqin signalini qayd etdi (89 dB)', 'IoT Signal');
      notify('Diqqat! 1-qavat foyeda 89 dB shovqin aniqlandi!', 'warning');
    }
  };

  // ESP32 Audio signalini eshitish / ijro etish
  const playAudioStream = (alert) => {
    setPlayingAlertId(alert.id);
    playAlertSound(alert.type || 'siren');
    const speechText = `${alert.location}. Diqqat! ${alert.title}. Shovqin darajasi ${alert.soundLevel}.`;
    speakUzbek(speechText, () => setPlayingAlertId(null));
    notify(`Audio ogohlantirish eshittirilmoqda: ${alert.location}`, 'info');
  };

  // ESP32 signalini hal qilindi deb belgilash
  const resolveAudioAlert = (alertId) => {
    setAudioAlerts(prev =>
      prev.map(a => (a.id === alertId ? { ...a, resolved: true, status: 'Hal qilingan' } : a))
    );
    addSystemLog(`ESP32 audio signali (${alertId}) hal qilingan deb belgilandi`, 'IoT Nazorat');
    notify('ESP32 ogohlantirishi hal qilingan deb belgilandi', 'success');
  };

  // Tartib buzuvchi o'quvchi bo'yicha profilaktik amal bajarish
  const handleDisciplineAction = (caseId, actionType, studentName) => {
    setDisciplineCases(prev =>
      prev.map(c => {
        if (c.id !== caseId) return c;
        if (actionType === 'interview') {
          return { ...c, status: 'Suhbat belgilandi', interviewScheduled: true };
        }
        if (actionType === 'parent') {
          return { ...c, status: 'Ota-onaga xabar yuborildi', parentNotified: true };
        }
        if (actionType === 'watch') {
          return { ...c, status: 'Vazifani nazoratga olish', underWatch: true };
        }
        if (actionType === 'assign_super') {
          return { ...c, assignedTo: 'Psixolog & Direktor (Shoshilinch)', severity: 'Yuqori' };
        }
        if (actionType === 'resolved') {
          return { ...c, status: 'Hal qilingan' };
        }
        return c;
      })
    );

    const messages = {
      interview: `${studentName} bilan maxsus profilaktik suhbat belgilandi`,
      parent: `${studentName} ota-onasiga rasmiy bildirishnoma yetkazildi`,
      watch: `${studentName} ning dars va xulq-atvori qatРІР‚в„ўiy nazoratga olindi`,
      assign_super: `${studentName} boРІР‚Вyicha ish Psixolog va Direktorga avtomatik biriktirildi`,
      resolved: `${studentName} boРІР‚Вyicha holat ijobiy yakunlandi`
    };

    addSystemLog(messages[actionType] || `${studentName} holati yangilandi`, 'Intizom');
    notify(messages[actionType] || `${studentName} holati yangilandi`, 'success');
  };

  // Yangi tartib buzish / bulling holatini qo'shish (Ustoz / Super Admin / Psixolog)
  const addDisciplineCase = ({ name, grade, issue, type, severity }) => {
    const newCase = {
      id: `case-${Date.now()}`,
      name,
      grade,
      issue,
      type,
      severity,
      status: 'Yangi',
      assignedTo: severity === 'Yuqori' ? 'Psixolog & Direktor' : 'Psixolog & Sinf rahbari',
      reportedBy: `${userProfiles[role]?.name || 'Xodim'} (${role})`,
      historyCount: 1,
      parentNotified: false,
      interviewScheduled: false,
      underWatch: true
    };
    setDisciplineCases(prev => [newCase, ...prev]);
    addSystemLog(`${name} (${grade}) boРІР‚Вyicha intizom murojaati qoРІР‚Вshildi`, 'Intizom');
    notify(`${name} nazorat roРІР‚Вyxatiga qoРІР‚Вshildi va Psixologga biriktirildi`, 'warning');
  };

  // Anonim SOS yuborish
  const sendAnonymousSOS = (category, location, message) => {
    const newAlert = {
      id: `sos-${Date.now()}`,
      category: category || "Anonim xavfsizlik murojaati",
      location: location || "Maktab hududi",
      message: message || "Shoshilinch yordam soРІР‚Вrovi",
      time: "Hozirgina",
      status: "Yangi",
      priority: "Shoshilinch"
    };

    setSosAlerts(prev => [newAlert, ...prev]);
    playAlertSound('alarm');
    addSystemLog(`Anonim Anti-Bulling SOS kelib tushdi: ${newAlert.location}`, 'Xavfsizlik');
    notify("Anonim Anti-Bulling SOS psixolog va Super Adminga maxfiy yetkazildi!", 'warning');
  };

  const updateSOSStatus = (sosId, newStatus) => {
    setSosAlerts(prev => prev.map(s => (s.id === sosId ? { ...s, status: newStatus } : s)));
    notify(`SOS murojaat holati РІР‚Сљ${newStatus}РІР‚Сњ ga oРІР‚Вzgartirildi`, 'success');
  };

  // Tovushsiz Shivir yuborish
  const sendSilentWhisper = (type) => {
    const currentTime = new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
    setWhispers(prev => {
      const existing = prev.find(w => w.type === type);
      if (existing) {
        return prev.map(w => (w.type === type ? { ...w, count: w.count + 1, time: currentTime } : w));
      }
      return [{ id: `w-${Date.now()}`, subject: "Joriy dars", type, count: 1, time: currentTime }, ...prev];
    });

    notify(`Ustozingizga anonim РІР‚Сљ${type}РІР‚Сњ signali uzatildi`, 'info');
  };

  const clearWhispers = () => {
    setWhispers(prev => prev.map(w => ({ ...w, count: 0 })));
    notify('Tovushsiz Shivir hisoblagichlari yangi dars uchun yangilandi', 'success');
  };

  // EduCoin operatsiyasini yozish
  const recordTransaction = (item, amountEC, amountSom, category) => {
    const profile = userProfiles[role] || userProfiles['OРІР‚Вquvchi'];
    setTransactions(prev => [
      {
        id: `tx-${Date.now()}`,
        user: `${profile.name} (${profile.grade || role})`,
        category,
        item,
        amountEC,
        amountSom,
        type: amountEC >= 0 ? 'income' : 'expense',
        time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      },
      ...prev
    ]);
  };

  // Savatga mahsulot qo'shish va boshqarish
  const addToCart = (product) => {
    setCart(prev => [...prev, { ...product, cartItemId: `${product.id}-${Date.now()}-${Math.random()}` }]);
    notify(`РІР‚Сљ${product.name}РІР‚Сњ savatga qoРІР‚Вshildi`);
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const checkoutCart = (paymentMethod = 'EduCoin') => {
    if (cart.length === 0) {
      notify("Savat hozircha boРІР‚Вsh", 'warning');
      return false;
    }

    const totalEC = cart.reduce((sum, item) => sum + (item.priceEC || 0), 0);
    const totalSom = cart.reduce((sum, item) => sum + (item.priceSom || 0), 0);
    const itemNames = cart.map(i => i.name).join(', ');

    if (paymentMethod === 'EduCoin') {
      if (coins < totalEC) {
        notify(`EduCoin yetarli emas! Sizda ${coins} EC bor, kerak: ${totalEC} EC`, 'error');
        return false;
      }
      setCoins(prev => prev - totalEC);
      recordTransaction(itemNames, -totalEC, 0, 'NewGen Market');
      setCart([]);
      notify(`Xaridingiz muvaffaqiyatli! -${totalEC} EduCoin yechildi`, 'success');
      return true;
    }

    recordTransaction(`${itemNames} (${paymentMethod})`, 0, totalSom, 'NewGen Market');
    setCart([]);
    notify(`${paymentMethod} orqali ${totalSom.toLocaleString('uz-UZ')} soРІР‚Вm toРІР‚Вlov muvaffaqiyatli bajarildi`, 'success');
    return true;
  };

  // Bufet buyurtmalari
  const addToBuffetCart = (item) => {
    setBuffetCart(prev => [...prev, { ...item, buffetItemId: `${item.id}-${Date.now()}-${Math.random()}` }]);
    notify(`РІР‚Сљ${item.name}РІР‚Сњ bufet buyurtmasiga qoРІР‚Вshildi`);
  };

  const removeFromBuffetCart = (buffetItemId) => {
    setBuffetCart(prev => prev.filter(item => item.buffetItemId !== buffetItemId));
  };

  const checkoutBuffet = (pickupSlot = 'Keyingi tanaffus (11:15)') => {
    if (buffetCart.length === 0) {
      notify("Avval bufetdan taom tanlang", 'warning');
      return null;
    }

    const totalEC = buffetCart.reduce((sum, item) => sum + (item.priceEC || 0), 0);
    if (coins < totalEC) {
      notify(`EduCoin yetarli emas! Sizda ${coins} EC bor, kerak: ${totalEC} EC`, 'error');
      return null;
    }

    const orderCode = `BUF-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderCode,
      items: buffetCart.map(i => i.name),
      totalEC,
      pickupSlot,
      status: 'Tayyorlanmoqda',
      time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };

    setCoins(prev => prev - totalEC);
    setBuffetOrders(prev => [newOrder, ...prev]);
    recordTransaction(`Bufet (${orderCode})`, -totalEC, 0, 'Aqlli Bufet');
    setBuffetCart([]);
    notify(`Bufet buyurtmangiz tasdiqlandi! Kod: ${orderCode}`, 'success');
    return newOrder;
  };

  // Shazam-Chiqindi va Eco-Ranking
  const handleWasteRecycle = (wasteKey) => {
    const data = wasteCategories[wasteKey];
    if (!data) return;

    setCoins(prev => prev + data.rewardEC);
    const nextTree = Math.min(100, treeProgress + 4);
    setTreeProgress(nextTree);
    setEcoRanking(prev =>
      prev
        .map(r =>
          r.grade === '9-A sinf'
            ? { ...r, points: r.points + data.rewardEC * 2, treeProgress: nextTree, wasteKg: r.wasteKg + 1 }
            : r
        )
        .sort((a, b) => b.points - a.points)
        .map((r, idx) => ({ ...r, rank: idx + 1 }))
    );
    recordTransaction(`Eco: ${wasteKey}`, data.rewardEC, 0, 'Eco-Ranking');
    notify(`Ajoyib! ${wasteKey} toРІР‚ВgРІР‚Вri saralandi. +${data.rewardEC} EduCoin olindi`, 'success');
  };

  const addClassEcoPoints = (gradeName, pts = 25) => {
    setEcoRanking(prev =>
      prev
        .map(r =>
          r.grade === gradeName
            ? { ...r, points: r.points + pts, treeProgress: Math.min(100, r.treeProgress + 3) }
            : r
        )
        .sort((a, b) => b.points - a.points)
        .map((r, idx) => ({ ...r, rank: idx + 1 }))
    );
    if (gradeName === '9-A sinf') {
      setTreeProgress(prev => Math.min(100, prev + 3));
    }
    notify(`${gradeName} hisobiga +${pts} Eco ball qoРІР‚Вshildi!`, 'success');
  };

  // Virtual sinf xonasi jihozlari
  const purchaseDecoration = (dec) => {
    if (unlockedDecorations.includes(dec.name)) {
      notify(`РІР‚Сљ${dec.name}РІР‚Сњ allaqachon sinfingizda mavjud`, 'info');
      return;
    }

    if (coins < dec.priceEC) {
      notify(`EduCoin yetarli emas! Kerak: ${dec.priceEC} EC`, 'error');
      return;
    }

    setCoins(prev => prev - dec.priceEC);
    setUnlockedDecorations(prev => [...prev, dec.name]);
    setActiveDecorations(prev => [...prev, dec.name]);
    recordTransaction(`Virtual sinf: ${dec.name}`, -dec.priceEC, 0, 'Virtual Sinf');
    notify(`Tabriklaymiz! РІР‚Сљ${dec.name}РІР‚Сњ virtual sinfingizga oРІР‚Вrnatildi`, 'success');
  };

  const toggleDecorationInRoom = (name) => {
    if (!unlockedDecorations.includes(name)) return;
    setActiveDecorations(prev =>
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  // Yangi qo'l mehnati mahsuloti qo'shish
  const addNewProduct = (product) => {
    setProducts(prev => [product, ...prev]);
    addSystemLog(`Yangi qoРІР‚Вl mehnati mahsuloti eРІР‚в„ўlon qilindi: ${product.name}`, 'Market');
    notify(`РІР‚Сљ${product.name}РІР‚Сњ bozorda muvaffaqiyatli eРІР‚в„ўlon qilindi!`, 'success');
  };

  // Ota-ona xabari yuborish
  const sendParentMessage = (toRole, text) => {
    if (!text.trim()) return;
    setParentMessages(prev => [
      ...prev,
      {
        id: `pm-${Date.now()}`,
        toRole,
        sender: `${userProfiles['Ota-ona'].name} (Siz)`,
        isMe: true,
        text: text.trim(),
        time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    notify(`${toRole}ga xabaringiz yuborildi`, 'success');

    setTimeout(() => {
      setParentMessages(prev => [
        ...prev,
        {
          id: `pm-reply-${Date.now()}`,
          toRole,
          sender: toRole === 'Ustoz' ? 'Shoira Hakimova (Ustoz)' : 'Nodira Rahimova (Psixolog)',
          isMe: false,
          text:
            toRole === 'Ustoz'
              ? 'Xabaringizni oldim, Dilnoza opa! Darsdan keyin Alining natijalarini batafsil yuboraman.'
              : 'Murojaatingiz uchun rahmat! Alining emotsional holati va qomati doimiy nazoratimizda.',
          time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 900);
  };

  // Psixolog profilaktika rejasi
  const addPsychologistPlan = ({ studentName, goal, date, method }) => {
    setPsychologistPlans(prev => [
      { id: `plan-${Date.now()}`, studentName, goal, date, method, done: false },
      ...prev
    ]);
    addSystemLog(`Yangi profilaktika rejasi tuzildi: ${studentName}`, 'Psixolog');
    notify(`РІР‚Сљ${studentName}РІР‚Сњ uchun profilaktika rejasi yaratildi`, 'success');
  };

  const togglePlanStatus = (planId) => {
    setPsychologistPlans(prev => prev.map(p => (p.id === planId ? { ...p, done: !p.done } : p)));
    notify('Profilaktika rejasi holati yangilandi', 'info');
  };

  // Super Admin rol ruxsatini almashtirish
  const toggleRolePermission = (targetRole, permKey) => {
    setRolePermissions(prev => ({
      ...prev,
      [targetRole]: {
        ...prev[targetRole],
        [permKey]: !prev[targetRole]?.[permKey]
      }
    }));
    addSystemLog(`${targetRole} roli uchun РІР‚Сљ${permKey}РІР‚Сњ huquqi oРІР‚Вzgartirildi`, 'Super Admin');
    notify(`${targetRole} huquqlari yangilandi`, 'success');
  };

  const adjustStudentCoins = (studentId, direction, amountValue, reason) => {
    if (!schoolTeamRoles.includes(role)) {
      notify('EduCoin boshqaruvi faqat maktab jamoasi uchun ochiq', 'error');
      return false;
    }

    const student = classStudentsList.find((item) => item.id === studentId);
    const amount = Math.floor(Number(amountValue));
    if (!student || !Number.isFinite(amount) || amount < 1 || amount > 10000) {
      notify('OвЂquvchini tanlang va 1 dan 10 000 gacha miqdor kiriting', 'warning');
      return false;
    }

    const currentBalance = walletBalances[studentId] ?? student.coins;
    if (direction === 'subtract' && amount > currentBalance) {
      notify(`${student.name} hamyonida buncha EduCoin yoвЂq`, 'error');
      return false;
    }

    const delta = direction === 'subtract' ? -amount : amount;
    setWalletBalances((previous) => ({
      ...previous,
      [studentId]: Math.max(0, (previous[studentId] ?? student.coins) + delta)
    }));
    const action = direction === 'subtract' ? 'yechildi' : 'qoвЂshildi';
    setTransactions((previous) => [{
      id: `tx-${Date.now()}`,
      user: `${student.name} (${student.grade})`,
      category: 'Maktab jamoasi EduCoin boshqaruvi',
      item: reason.trim() || (direction === 'subtract' ? 'EduCoin yechimi' : 'EduCoin mukofoti'),
      amountEC: delta,
      amountSom: 0,
      type: delta > 0 ? 'income' : 'expense',
      time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    }, ...previous]);
    addSystemLog(`${student.name} hamyoniga ${amount} EC ${action}: ${reason.trim() || 'izoh kiritilmadi'}`, 'EduCoin');
    notify(`${student.name} hisobiga ${amount} EC ${action}`, 'success');
    return true;
  };

  const authenticatedUser = readStoredValue('newgen_user', null);
  const currentUser = { ...(userProfiles[role] || {}), ...(authenticatedUser?.fullName ? { name: authenticatedUser.fullName } : {}) };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        section,
        setSection,
        darkMode,
        setDarkMode,
        currentUser,
        coins,
        setCoins,
        coinAccounts: classStudentsList.map((student) => ({
          ...student,
          balance: walletBalances[student.id] ?? student.coins
        })),
        adjustStudentCoins,
        transactions,
        cart,
        addToCart,
        removeFromCart,
        checkoutCart,
        buffetCart,
        addToBuffetCart,
        removeFromBuffetCart,
        checkoutBuffet,
        buffetOrders,
        sensor,
        triggerSensorEvent,
        audioAlerts,
        playingAlertId,
        playAudioStream,
        resolveAudioAlert,
        disciplineCases,
        handleDisciplineAction,
        addDisciplineCase,
        sosAlerts,
        sendAnonymousSOS,
        updateSOSStatus,
        whispers,
        sendSilentWhisper,
        clearWhispers,
        ecoRanking,
        treeProgress,
        handleWasteRecycle,
        addClassEcoPoints,
        products,
        addNewProduct,
        unlockedDecorations,
        activeDecorations,
        purchaseDecoration,
        toggleDecorationInRoom,
        parentMessages,
        sendParentMessage,
        psychologistPlans,
        addPsychologistPlan,
        togglePlanStatus,
        systemLogs,
        addSystemLog,
        rolePermissions,
        toggleRolePermission,
        toast,
        closeToast,
        notify
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
