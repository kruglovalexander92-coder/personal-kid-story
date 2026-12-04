import React from 'react';
import { X, Printer, Sparkles, BookOpen, Heart } from 'lucide-react';
import { Story } from '../types/story';

interface PrintableStoryProps {
  story: Story | null;
  onClose: () => void;
}

export const PrintableStory: React.FC<PrintableStoryProps> = ({ story, onClose }) => {
  if (!story) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md p-4 flex flex-col items-center">
      {/* Non-printing Control Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-4 print:hidden bg-slate-900 p-4 rounded-2xl border border-purple-500/30">
        <div className="flex items-center gap-2 text-white">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <span className="font-bold text-sm">Макет книги для домашней печати (А4)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 font-extrabold text-xs shadow-lg hover:scale-105 transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Печать книги / Сохранить в PDF</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Printable Sheet (Book layout styling) */}
      <div className="w-full max-w-3xl bg-white text-slate-900 p-8 md:p-14 rounded-2xl shadow-2xl print:shadow-none print:p-0 print:m-0 font-['Nunito',sans-serif]">
        {/* Cover Section */}
        <div className="text-center border-4 border-amber-500/40 p-8 rounded-3xl mb-12 relative overflow-hidden bg-gradient-to-b from-amber-50/50 to-purple-50/50">
          <div className="text-5xl mb-4">⭐</div>
          <div className="text-xs uppercase tracking-widest font-extrabold text-amber-700 mb-2">
            Именная волшебная книга
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-['Comfortaa',sans-serif] mb-4">
            {story.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto italic mb-6">
            Посвящается самому смелому, доброму и замечательному герою — {story.childName}у ({story.childAge} лет)
          </p>

          <div className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
            Сказкотерапия: {story.moralLesson}
          </div>
        </div>

        {/* Certificate / Dedication Note */}
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 mb-10 text-center">
          <h3 className="font-bold text-slate-800 text-base mb-1">
            📜 Грамота храброго героя
          </h3>
          <p className="text-xs text-slate-600 max-w-lg mx-auto">
            Эта сказка подтверждает, что {story.childName} обладает добрым сердцем, верным другом ({story.favoriteToy}) и никогда не боится ночных теней.
          </p>
        </div>

        {/* Chapters */}
        <div className="space-y-10">
          {story.chapters.map((ch, idx) => (
            <div key={idx} className="border-b border-slate-200 pb-8 last:border-b-0">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xs">
                  {ch.chapterNumber}
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {ch.title}
                </h2>
              </div>

              <p className="text-base leading-relaxed text-slate-700 whitespace-pre-line text-justify">
                {ch.text}
              </p>

              {ch.dialogueHighlight && (
                <div className="mt-4 p-3 bg-amber-50 border-l-4 border-amber-400 italic text-sm text-amber-950 font-medium">
                  {ch.dialogueHighlight}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Closing Lullaby */}
        {story.sleepLullabyEnding && (
          <div className="mt-12 text-center p-6 bg-purple-50 rounded-2xl border border-purple-200">
            <div className="text-2xl mb-1">🌙</div>
            <p className="text-sm font-semibold text-purple-900 italic">
              «{story.sleepLullabyEnding}»
            </p>
            <div className="text-[11px] text-purple-600/70 mt-3">
              С любовью от родителей • Создано в KidsStory
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
