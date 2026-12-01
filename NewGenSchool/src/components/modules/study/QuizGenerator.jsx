import { useState } from 'react';
import Sticker from '../../common/Sticker';
import { BrainCircuit, Sparkles, Copy, Check } from 'lucide-react';
import { useApp } from '../../../context/AppContext';

function createDynamicQuestions(topic, count = 5) {
  const templates = [
    {
      question: `вЂњ${topic}вЂќ mavzusining asosiy ilmiy mazmuni nimadan iborat?`,
      options: [
        "Hodisa yoki tizimning qonuniyatlarini tahlil qilish va amalda qoвЂllash",
        "Faqatgina taвЂ™riflarni tushunmasdan yodlab olish",
        "Amaliyotga aloqasi boвЂlmagan nazariy taxminlar",
        "Tasodifiy natijalarni tekshirmasdan qabul qilish"
      ],
      correctIndex: 0,
      explanation: "Har bir mavzu qonuniyatlarni anglab, amaliy masalalarda qoвЂllashga qaratilgan."
    },
    {
      question: `вЂњ${topic}вЂќ boвЂyicha masalalarni yechishda eng birinchi qadam nima?`,
      options: [
        "Berilgan maвЂ™lumotlarni ajratib olish va maqsadni aniqlash",
        "Natijani oldindan taxmin qilib yozib qoвЂyish",
        "Formulalarni tekshirmasdan qoвЂllash",
        "Shartni oвЂqimasdan hisob-kitob boshlash"
      ],
      correctIndex: 0,
      explanation: "Berilganlar va soвЂralgan kattalikni aniqlash toвЂgвЂri yechimning poydevoridir."
    },
    {
      question: `вЂњ${topic}вЂќ mavzusini kundalik hayot yoki texnologiyada qayerda uchratamiz?`,
      options: [
        "Muhandislik, raqamli modellashtirish va tabiat jarayonlarida",
        "Hech qayerda qoвЂllanilmaydi",
        "Faqatgina darslik sahifalarida",
        "Faqat tarixiy qoвЂlyozmalarda"
      ],
      correctIndex: 0,
      explanation: "Zamonaviy texnologiyalar va muhandislik ushbu qonuniyatlar asosida ishlaydi."
    },
    {
      question: `вЂњ${topic}вЂќ mavzusida xatolik yuzaga kelishining eng keng tarqalgan sababi nima?`,
      options: [
        "OвЂlchov birliklari yoki mantiqiy ketma-ketlikni buzish",
        "Masalani bosqichma-bosqich tekshirish",
        "Chizma va sxemadan foydalanish",
        "Natijani qayta tekshirib koвЂrish"
      ],
      correctIndex: 0,
      explanation: "Birliklar va bosqichlar ketma-ketligiga rioya qilmaslik xatolikka olib keladi."
    },
    {
      question: `OвЂquvchilar вЂњ${topic}вЂќ mavzusini chuqur oвЂzlashtirganini qanday bilish mumkin?`,
      options: [
        "Yangi hayotiy misol tuza olsa va sabab-oqibatni tushuntira olsa",
        "Matnni soвЂzma-soвЂz aytib bera olsa",
        "Faqat bitta misolni koвЂchirib yozsa",
        "Savollarga javob bermasdan jim oвЂtirsa"
      ],
      correctIndex: 0,
      explanation: "Mavzuni oвЂz soвЂzi bilan tushuntira olish va yangi misol tuzish haqiqiy bilim belgisidir."
    }
  ];

  return templates.slice(0, count).map((item, idx) => ({ id: idx + 1, ...item }));
}

export default function QuizGenerator() {
  const { notify } = useApp();
  const [topic, setTopic] = useState('Pifagor teoremasi va uning fazoviy qoвЂllanilishi');
  const [questionCount, setQuestionCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [quizData, setQuizData] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    setSelectedAnswers({});

    setTimeout(() => {
      setIsGenerating(false);
      setQuizData({
        topic: topic.trim(),
        questions: createDynamicQuestions(topic.trim(), questionCount)
      });
      notify(`вЂњ${topic.trim()}вЂќ mavzusi boвЂyicha ${questionCount} ta test savoli yaratildi`, 'success');
    }, 550);
  };

  const handleSelectOption = (questionId, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleCopy = () => {
    if (!quizData) return;
    const text = quizData.questions
      .map(
        (q, idx) =>
          `${idx + 1}. ${q.question}\n` +
          q.options.map((opt, i) => `   ${String.fromCharCode(65 + i)}) ${opt}`).join('\n')
      )
      .join('\n\n');

    navigator.clipboard?.writeText(text);
    setCopied(true);
    notify("Test savollari buferga nusxalandi", 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const correctCount = quizData
    ? quizData.questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length
    : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-[3px_4px_0px_#0f172a]">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center">
            <BrainCircuit size={22} className="stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-black text-sm text-slate-900 dark:text-white">
                AI Test va Savol Generatori
              </h4>
              <Sticker tone="lavender" icon="sparkles" size="sm">
                USTOZ VOSITASI
              </Sticker>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Darslik matni yoki mavzuni kiriting вЂ” darhol interaktiv test savollari tayyorlanadi
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Dars mavzusi yoki matn
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Masalan: Nyuton qonunlari, Rekursiya algoritmlari..."
                className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Savollar soni
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white"
              >
                <option value={3}>3 ta savol</option>
                <option value={5}>5 ta savol</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isGenerating}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-[2px_3px_0px_#4c1d95] flex items-center gap-2"
            >
              <Sparkles size={16} />
              <span>{isGenerating ? 'AI Test tuzmoqda...' : 'Tezkor test yaratish'}</span>
            </button>
          </div>
        </form>
      </div>

      {quizData && (
        <div className="bg-white dark:bg-slate-900 border-2 border-purple-300 dark:border-purple-800 rounded-2xl p-5 shadow-[4px_6px_0px_#4c1d95]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-black text-base text-slate-900 dark:text-white">
                  Mavzu: {quizData.topic}
                </h4>
                <Sticker tone="mint" icon="check" size="sm">
                  {correctCount} / {quizData.questions.length} TOвЂGвЂRI
                </Sticker>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Variantlardan birini tanlab toвЂgвЂri javob va AI izohini tekshiring
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              <span>{copied ? 'Nusxalandi!' : 'Nusxa olish'}</span>
            </button>
          </div>

          <div className="space-y-4">
            {quizData.questions.map((q, qIndex) => {
              const selected = selectedAnswers[q.id];
              const isAnswered = selected !== undefined;

              return (
                <div
                  key={q.id}
                  className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80"
                >
                  <div className="flex items-start gap-2.5 mb-3">
                    <span className="w-6 h-6 rounded-lg bg-purple-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                      {qIndex + 1}
                    </span>
                    <h5 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {q.question}
                    </h5>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIndex) => {
                      const letter = String.fromCharCode(65 + optIndex);
                      const isSelected = selected === optIndex;
                      const isCorrect = q.correctIndex === optIndex;

                      let btnStyle =
                        'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-purple-400';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-50 border-rose-500 text-rose-900';
                        }
                      }

                      return (
                        <button
                          key={optIndex}
                          type="button"
                          onClick={() => handleSelectOption(q.id, optIndex)}
                          className={`text-left p-3 rounded-xl border-2 text-xs font-medium transition-all flex items-center gap-2.5 ${btnStyle}`}
                        >
                          <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-[11px] shrink-0">
                            {letter}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="mt-3 p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-lg text-xs text-purple-900 dark:text-purple-200 font-medium">
                      <b>AI Izohi:</b> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
