import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Film, 
  Share2, 
  Printer, 
  Bookmark, 
  Heart, 
  Moon, 
  Sun, 
  Type,
  Music
} from 'lucide-react';
import { Story, Chapter } from '../types/story';
import { StoryArtwork } from './StoryArtwork';
import { audioEngine, VOICE_PERSONAS } from '../services/audioEngine';
import { storageService } from '../services/storageService';

interface StoryReaderProps {
  story: Story;
  onOpenVideoMode: () => void;
  onOpenShareModal: () => void;
  onOpenPrintModal: () => void;
  onBackToLibrary: () => void;
}

export const StoryReader: React.FC<StoryReaderProps> = ({
  story,
  onOpenVideoMode,
  onOpenShareModal,
  onOpenPrintModal,
  onBackToLibrary,
}) => {
  const [currentChapterIdx, setCurrentChapterIdx] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState<boolean>(false);
  const [isAiVoiceActive, setIsAiVoiceActive] = useState<boolean>(true);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>('Kore');
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [activeSentenceText, setActiveSentenceText] = useState<string>('');
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [fontSize, setFontSize] = useState<'md' | 'lg' | 'xl'>('lg');
  const [isSepia, setIsSepia] = useState<boolean>(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(true);

  const currentChapter: Chapter = story.chapters[currentChapterIdx] || story.chapters[0];

  // Stop audio on unmount or chapter switch
  useEffect(() => {
    return () => {
      audioEngine.stopSpeech();
    };
  }, []);

  useEffect(() => {
    audioEngine.stopSpeech();
    setIsPlayingAudio(false);
    setIsLoadingAudio(false);
    setActiveSentenceText('');
    setAudioProgress(0);
  }, [currentChapterIdx, selectedVoiceId]);

  // Record reading progress to child profile
  useEffect(() => {
    const child = storageService.getActiveChild();
    if (child) {
      storageService.recordStoryRead(child.id, 2);
    }
  }, [story.id]);

  const togglePlayAudio = async () => {
    if (isPlayingAudio) {
      audioEngine.stopSpeech();
      setIsPlayingAudio(false);
    } else {
      setIsLoadingAudio(true);
      const fullSpeechText = `${currentChapter.title}. ${currentChapter.text}`;

      try {
        const result = await audioEngine.playStoryNarration({
          text: fullSpeechText,
          voiceId: selectedVoiceId,
          rate: speechRate,
          onProgress: (p) => {
            setAudioProgress(p);
          },
          onSentence: (sentence) => {
            setActiveSentenceText(sentence);
          },
          onEnd: () => {
            setIsPlayingAudio(false);
            setAudioProgress(1);
          },
          onError: () => {
            setIsPlayingAudio(false);
            setIsLoadingAudio(false);
          },
        });

        setIsAiVoiceActive(result.isAiVoice);
        setIsPlayingAudio(true);
      } finally {
        setIsLoadingAudio(false);
      }
    }
  };

  const handleNextChapter = () => {
    if (currentChapterIdx < story.chapters.length - 1) {
      audioEngine.playPageTurn();
      setCurrentChapterIdx(currentChapterIdx + 1);
    }
  };

  const handlePrevChapter = () => {
    if (currentChapterIdx > 0) {
      audioEngine.playPageTurn();
      setCurrentChapterIdx(currentChapterIdx - 1);
    }
  };

  const textClasses = {
    md: 'text-base md:text-lg leading-relaxed',
    lg: 'text-lg md:text-xl leading-loose',
    xl: 'text-xl md:text-2xl leading-loose',
  }[fontSize];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-slate-900/80 p-3 rounded-2xl border border-purple-500/20 backdrop-blur-md">
        <button
          onClick={onBackToLibrary}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-xl hover:bg-slate-800 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>К списку сказок</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {/* Switch to Video Story Reel */}
          <button
            onClick={onOpenVideoMode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 text-xs font-bold shadow-md shadow-amber-500/20 hover:scale-105 transition-all"
          >
            <Film className="w-3.5 h-3.5" />
            <span>Смотреть видеоисторию</span>
          </button>

          {/* Share with Friends / Social Network */}
          <button
            onClick={onOpenShareModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-200 text-xs font-semibold border border-purple-500/20 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Поделиться</span>
          </button>

          {/* Printable Book PDF */}
          <button
            onClick={onOpenPrintModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Печать</span>
          </button>

          {/* Font Size controls */}
          <div className="flex items-center bg-slate-950 rounded-xl p-1 border border-slate-800">
            <button
              onClick={() => setFontSize('md')}
              className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                fontSize === 'md' ? 'bg-purple-600 text-white' : 'text-slate-400'
              }`}
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('lg')}
              className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                fontSize === 'lg' ? 'bg-purple-600 text-white' : 'text-slate-400'
              }`}
            >
              A
            </button>
            <button
              onClick={() => setFontSize('xl')}
              className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                fontSize === 'xl' ? 'bg-purple-600 text-white' : 'text-slate-400'
              }`}
            >
              A+
            </button>
          </div>

          {/* Sepia / Dark Theme toggle */}
          <button
            onClick={() => setIsSepia(!isSepia)}
            title="Переключить цвет бумаги"
            className={`p-1.5 rounded-xl border text-xs ${
              isSepia ? 'bg-amber-100 text-amber-950 border-amber-300' : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}
          >
            {isSepia ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Book Shell */}
      <div
        className={`rounded-3xl border shadow-2xl transition-all overflow-hidden ${
          isSepia
            ? 'bg-[#fbf7ee] text-[#2c2416] border-amber-200/80 shadow-amber-900/10'
            : 'bg-slate-900/90 text-slate-100 border-purple-500/25 shadow-purple-950/40'
        }`}
      >
        {/* Story Title & Meta Header */}
        <div className="p-6 md:p-8 border-b border-purple-500/20 bg-gradient-to-r from-purple-950/40 to-slate-900/40">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                ⭐ Главный герой: {story.childName} ({story.childAge} лет)
              </span>
              <span className="text-xs text-slate-400">
                Время чтения: {story.readingTime}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300"
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
                <span>{isBookmarked ? 'В библиотеке' : 'Сохранить'}</span>
              </button>
            </div>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight font-['Comfortaa',sans-serif]">
            {story.title}
          </h1>

          {story.synopsis && (
            <p className="mt-2 text-sm md:text-base opacity-80 max-w-3xl leading-relaxed">
              {story.synopsis}
            </p>
          )}

          {/* Moral & Therapeutic Lesson Banner */}
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-500/15 border border-purple-400/30 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="font-semibold text-purple-200">Мораль сказки:</span>
            <span className="opacity-90">{story.moralLesson}</span>
          </div>
        </div>

        {/* Chapter Content & Artwork Section */}
        <div className="p-6 md:p-10">
          {/* Chapter Artwork Banner */}
          <div className="mb-8">
            <StoryArtwork
              sceneTheme={currentChapter.sceneTheme || 'fantasy'}
              artStyle={story.artStyle}
              title={currentChapter.title}
              chapterNumber={currentChapter.chapterNumber}
              className="h-56 md:h-72 w-full"
              isAnimated={isPlayingAudio}
            />
          </div>

          {/* Audio & Natural Voice Bar */}
          <div
            className={`p-5 rounded-3xl mb-8 border transition-all ${
              isSepia
                ? 'bg-amber-50/90 border-amber-300 shadow-sm'
                : 'bg-slate-950/85 border-purple-500/25 shadow-xl'
            }`}
          >
            {/* Voice Persona Selector */}
            <div className="mb-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-300/90 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Голос сказителя (натуральный AI-движок с эмоциями):</span>
                </span>
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  {isAiVoiceActive ? '✨ Студийный нейросетевой голос' : 'Выразительный русский голос'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {VOICE_PERSONAS.map((vp) => (
                  <button
                    key={vp.id}
                    onClick={() => {
                      setSelectedVoiceId(vp.id);
                      audioEngine.setVoice(vp.id);
                      if (isPlayingAudio) {
                        audioEngine.stopSpeech();
                        setIsPlayingAudio(false);
                      }
                    }}
                    className={`p-2.5 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                      selectedVoiceId === vp.id
                        ? 'bg-purple-600/30 border-amber-400 text-white shadow-md ring-1 ring-amber-400/50'
                        : isSepia
                        ? 'bg-white/80 border-amber-200 text-slate-700 hover:border-amber-300'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{vp.avatar}</span>
                    <div className="overflow-hidden">
                      <div className="font-bold text-xs truncate">{vp.name}</div>
                      <div className="text-[10px] opacity-75 truncate">{vp.roleTitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Play Controls and Progress */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-purple-500/15">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlayAudio}
                  disabled={isLoadingAudio}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 hover:opacity-95 text-slate-950 text-xs font-black shadow-lg shadow-amber-500/25 transition-transform active:scale-95 disabled:opacity-50"
                >
                  {isLoadingAudio ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Подготовка голоса...</span>
                    </>
                  ) : isPlayingAudio ? (
                    <>
                      <Pause className="w-4 h-4 fill-slate-950" />
                      <span>Пауза</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-slate-950" />
                      <span>Слушать главу с выражением</span>
                    </>
                  )}
                </button>

                {/* Speed Controls */}
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="opacity-70">Темп:</span>
                  {[0.85, 1.0, 1.15].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => {
                        setSpeechRate(rate);
                        if (isPlayingAudio) {
                          audioEngine.stopSpeech();
                          setIsPlayingAudio(false);
                        }
                      }}
                      className={`px-2 py-0.5 rounded-md font-bold text-xs ${
                        speechRate === rate
                          ? 'bg-amber-400 text-slate-950'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {rate === 0.85 ? 'Колыбельный' : rate === 1.0 ? '1x' : '1.15x'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status / Active voice label */}
              <div className="flex items-center gap-2 text-xs opacity-85">
                <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>
                  Читает: <b>{VOICE_PERSONAS.find((v) => v.id === selectedVoiceId)?.name}</b>
                </span>
              </div>
            </div>

            {/* Audio Progress Bar */}
            {isPlayingAudio && audioProgress > 0 && (
              <div className="w-full bg-slate-800/80 rounded-full h-1.5 mt-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 to-rose-500 h-full transition-all duration-300"
                  style={{ width: `${Math.round(audioProgress * 100)}%` }}
                />
              </div>
            )}

            {/* Live sentence subtitle display */}
            {isPlayingAudio && activeSentenceText && (
              <div className="mt-3 p-3 rounded-xl bg-purple-900/25 border border-purple-500/25 text-xs md:text-sm text-amber-200 font-medium italic animate-in fade-in">
                «{activeSentenceText}»
              </div>
            )}
          </div>

          {/* Chapter Text */}
          <div className="prose max-w-none">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase font-extrabold tracking-widest px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Глава {currentChapter.chapterNumber} из {story.chapters.length}
              </span>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                {currentChapter.title}
              </h2>
            </div>

            {/* Spoken highlightable text */}
            <div className={`font-normal ${textClasses} space-y-4`}>
              <p className="first-letter:text-4xl first-letter:font-extrabold first-letter:float-left first-letter:mr-3 first-letter:text-amber-400 first-letter:leading-none">
                {currentChapter.text}
              </p>
            </div>

            {/* Key dialogue quote highlight */}
            {currentChapter.dialogueHighlight && (
              <div
                className={`mt-6 p-4 rounded-2xl border-l-4 border-amber-400 italic text-sm md:text-base font-semibold ${
                  isSepia ? 'bg-amber-100/60 text-amber-950' : 'bg-purple-950/30 text-purple-200'
                }`}
              >
                {currentChapter.dialogueHighlight}
              </div>
            )}
          </div>

          {/* Lullaby bedtime note at last chapter */}
          {currentChapterIdx === story.chapters.length - 1 && story.sleepLullabyEnding && (
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-amber-400/30 text-center">
              <Moon className="w-8 h-8 text-amber-300 mx-auto mb-2 animate-pulse" />
              <h4 className="font-bold text-white text-base">Пожелание перед сном:</h4>
              <p className="mt-1 text-sm text-purple-200 italic max-w-lg mx-auto">
                «{story.sleepLullabyEnding}»
              </p>
            </div>
          )}
        </div>

        {/* Bottom Chapter Flip Navigation */}
        <div className="p-4 md:p-6 border-t border-purple-500/20 flex items-center justify-between bg-slate-950/40">
          <button
            onClick={handlePrevChapter}
            disabled={currentChapterIdx === 0}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              currentChapterIdx === 0
                ? 'opacity-30 cursor-not-allowed'
                : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Предыдущая глава</span>
          </button>

          {/* Chapter dots indicator */}
          <div className="flex items-center gap-1.5">
            {story.chapters.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  audioEngine.playPageTurn();
                  setCurrentChapterIdx(idx);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentChapterIdx
                    ? 'w-7 bg-amber-400'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                }`}
              />
            ))}
          </div>

          {currentChapterIdx < story.chapters.length - 1 ? (
            <button
              onClick={handleNextChapter}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md"
            >
              <span>Следующая глава</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onOpenVideoMode}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 text-xs font-bold transition-all shadow-lg"
            >
              <Film className="w-4 h-4" />
              <span>Смотреть видео</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
