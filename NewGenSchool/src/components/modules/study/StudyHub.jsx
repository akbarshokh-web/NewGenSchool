import { motion } from 'motion/react';
import Sticker from '../../common/Sticker';
import { UITabs, UITabsList, UITabsTrigger, UITabsContent } from '../../ui/Tabs.jsx';
import SocratesAI from './SocratesAI.jsx';
import KhwarizmiAI from './KhwarizmiAI.jsx';
import UzbekEditorAI from './UzbekEditorAI.jsx';
import SilentWhisper from './SilentWhisper.jsx';
import QuizGenerator from './QuizGenerator.jsx';
import { Bot, Scroll, FileEdit, VolumeX, BrainCircuit } from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export default function StudyHub({ defaultTab = 'socrates' }) {
  const { role } = useApp();
  const canGenerateQuiz = ['Ustoz', 'Zavuch', 'Direktor'].includes(role);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              NewGen Study & AI Ekotizimi
            </h2>
            <Sticker tone="lavender" icon="sparkles" size="sm">
              SOKRAT В· AL-XORAZMIY В· MUHARRIR
            </Sticker>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Tayyor koвЂchirish emas вЂ” fikrlashga oвЂrgatuvchi sunвЂ™iy intellekt vositalari
          </p>
        </div>
      </div>

      <UITabs defaultValue={defaultTab} className="w-full">
        <UITabsList className="w-full justify-start">
          <UITabsTrigger value="socrates">
            <Bot size={14} />
            <span>Sokrat Rejimi</span>
          </UITabsTrigger>
          <UITabsTrigger value="khwarizmi">
            <Scroll size={14} />
            <span>Al-Xorazmiy AI</span>
          </UITabsTrigger>
          <UITabsTrigger value="editor">
            <FileEdit size={14} />
            <span>OвЂzbekcha Muharrir</span>
          </UITabsTrigger>
          <UITabsTrigger value="whisper">
            <VolumeX size={14} />
            <span>Tovushsiz Shivir</span>
          </UITabsTrigger>
          {canGenerateQuiz && (
            <UITabsTrigger value="quiz">
              <BrainCircuit size={14} />
              <span>AI Test Generator</span>
            </UITabsTrigger>
          )}
        </UITabsList>

        <UITabsContent value="socrates">
          <SocratesAI />
        </UITabsContent>
        <UITabsContent value="khwarizmi">
          <KhwarizmiAI />
        </UITabsContent>
        <UITabsContent value="editor">
          <UzbekEditorAI />
        </UITabsContent>
        <UITabsContent value="whisper">
          <SilentWhisper />
        </UITabsContent>
        {canGenerateQuiz && (
          <UITabsContent value="quiz">
            <QuizGenerator />
          </UITabsContent>
        )}
      </UITabs>
    </motion.div>
  );
}
