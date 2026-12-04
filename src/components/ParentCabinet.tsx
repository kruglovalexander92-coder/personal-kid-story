import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Sparkles, 
  BookOpen, 
  Clock, 
  Award, 
  Plus, 
  Trash2, 
  Film, 
  Moon, 
  Sun, 
  Volume2, 
  Share2, 
  Printer, 
  Check, 
  ChevronRight,
  Shield,
  Smile
} from 'lucide-react';
import { ChildProfile, Story } from '../types/story';
import { storageService } from '../services/storageService';
import { audioEngine } from '../services/audioEngine';

interface ParentCabinetProps {
  activeChild: ChildProfile;
  onChildSwitch: (child: ChildProfile) => void;
  onSelectStoryToRead: (story: Story) => void;
  onSelectStoryToWatchVideo: (story: Story) => void;
  onOpenAddChildModal: () => void;
  onOpenShareModal: (story: Story) => void;
  onOpenPrintModal: (story: Story) => void;
}

export const ParentCabinet: React.FC<ParentCabinetProps> = ({
  activeChild,
  onChildSwitch,
  onSelectStoryToRead,
  onSelectStoryToWatchVideo,
  onOpenAddChildModal,
  onOpenShareModal,
  onOpenPrintModal,
}) => {
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [savedStories, setSavedStories] = useState<Story[]>([]);
  const [activeTabSection, setActiveTabSection] = useState<'stories' | 'profiles' | 'nightlight'>('stories');

  // Nightlight and sleep timer
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number | null>(null);
  const [nightlightColor, setNightlightColor] = useState<string>('amber');
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(0);

  const reloadData = () => {
    setChildren(storageService.getChildren());
    setSavedStories(storageService.getSavedStories());
  };

  useEffect(() => {
    reloadData();
  }, [activeChild]);

  // Handle countdown sleep timer
  useEffect(() => {
    let timer: any;
    if (isTimerActive && timeRemainingSeconds > 0) {
      timer = setInterval(() => {
        setTimeRemainingSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsTimerActive(false);
            audioEngine.stopSpeech();
            audioEngine.stopLullaby();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTimerActive, timeRemainingSeconds]);

  const startSleepTimer = (mins: number) => {
    setSleepTimerMinutes(mins);
    setTimeRemainingSeconds(mins * 60);
    setIsTimerActive(true);
    audioEngine.startLullaby(0.1);
  };

  const stopSleepTimer = () => {
    setIsTimerActive(false);
    setSleepTimerMinutes(null);
    setTimeRemainingSeconds(0);
    audioEngine.stopLullaby();
  };

  const handleDeleteStory = (storyId: string) => {
    if (confirm('Удалить эту сказку из библиотеки?')) {
      storageService.deleteStory(storyId);
      reloadData();
    }
  };

  const childStories = savedStories.filter(s => s.childName === activeChild.name);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Profile Overview Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-purple-950/60 via-slate-900 to-slate-900/90 border border-purple-500/30 shadow-2xl backdrop-blur-xl mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-5 text-center md:text-left">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-4xl shadow-xl shadow-amber-500/20 border-2 border-white/20">
              {activeChild.avatar || '⭐'}
            </div>

            <div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <h2 className="text-2xl md:text-3xl font-extrabold text-white font-['Comfortaa',sans-serif]">
                  {activeChild.name}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
                  {activeChild.age} лет
                </span>
              </div>
              <p className="text-sm text-slate-300 mt-1">
                Характер: <span className="text-purple-300 font-semibold">{activeChild.characterTrait}</span> • Любимая игрушка: <span className="text-amber-300 font-semibold">{activeChild.favoriteToy}</span>
              </p>
            </div>
          </div>

          {/* Quick Stats Badges */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center min-w-24">
              <div className="text-2xl font-black text-amber-400">
                {activeChild.totalStoriesRead || childStories.length}
              </div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                Сказок
              </div>
            </div>

            <div className="px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center min-w-24">
              <div className="text-2xl font-black text-purple-400">
                {activeChild.totalMinutesRead || 25}
              </div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                Мин. чтения
              </div>
            </div>

            <div className="px-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center min-w-24">
              <div className="text-2xl font-black text-rose-400">
                {activeChild.badges.filter(b => b.unlocked).length}
              </div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                Награды
              </div>
            </div>
          </div>
        </div>

        {/* Child Badges Strip */}
        <div className="mt-6 pt-6 border-t border-purple-500/20">
          <div className="text-xs font-bold uppercase tracking-wider text-purple-300/80 mb-3 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Достижения и бейджи {activeChild.name}а</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {activeChild.badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-3 rounded-xl border flex flex-col items-center text-center transition-all ${
                  badge.unlocked
                    ? 'bg-amber-500/10 border-amber-400/40 text-white'
                    : 'bg-slate-950/40 border-slate-800 opacity-50 text-slate-400'
                }`}
              >
                <div className="text-2xl mb-1">
                  {badge.unlocked ? '🏆' : '🔒'}
                </div>
                <div className="font-bold text-xs">{badge.title}</div>
                <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                  {badge.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation tabs inside parent cabinet */}
      <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTabSection('stories')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTabSection === 'stories'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Моя библиотека ({savedStories.length})</span>
        </button>

        <button
          onClick={() => setActiveTabSection('profiles')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTabSection === 'profiles'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Smile className="w-4 h-4" />
          <span>Дети ({children.length})</span>
        </button>

        <button
          onClick={() => setActiveTabSection('nightlight')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTabSection === 'nightlight'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Moon className="w-4 h-4 text-amber-400" />
          <span>Спящий режим и Ночник</span>
        </button>
      </div>

      {/* SECTION 1: Stories Library */}
      {activeTabSection === 'stories' && (
        <div>
          {savedStories.length === 0 ? (
            <div className="p-12 rounded-3xl bg-slate-900/40 border border-slate-800 text-center">
              <BookOpen className="w-12 h-12 text-purple-400 mx-auto mb-3 opacity-60" />
              <h3 className="text-xl font-bold text-white">В библиотеке пока нет сказок</h3>
              <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-md mx-auto">
                Создайте вашу первую волшебную историю с помощью нейросетей за 1 минуту!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {savedStories.map((story) => (
                <div
                  key={story.id}
                  className="p-5 rounded-2xl bg-slate-900/70 border border-purple-500/20 hover:border-purple-500/40 transition-all flex flex-col justify-between group shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                        ⭐ {story.childName} ({story.childAge} лет)
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {story.createdAt}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {story.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                      {story.synopsis}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <span>🎨 {story.artStyle}</span>
                      <span>•</span>
                      <span>💡 {story.moralLesson.slice(0, 35)}...</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectStoryToRead(story)}
                        className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors"
                      >
                        Читать
                      </button>

                      <button
                        onClick={() => onSelectStoryToWatchVideo(story)}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 text-xs font-bold transition-transform hover:scale-105 flex items-center gap-1 shadow-sm"
                      >
                        <Film className="w-3 h-3" />
                        <span>Видео</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onOpenShareModal(story)}
                        title="Поделиться сказкой"
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-300 transition-colors"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onOpenPrintModal(story)}
                        title="Распечатать в PDF"
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteStory(story.id)}
                        title="Удалить"
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-950/60 text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: Children Profiles Management */}
      {activeTabSection === 'profiles' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {children.map((child) => (
              <div
                key={child.id}
                className={`p-5 rounded-2xl border transition-all flex items-center justify-between ${
                  child.id === activeChild.id
                    ? 'bg-purple-900/30 border-purple-400 shadow-xl'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-4xl p-2 rounded-2xl bg-slate-950 border border-slate-800">
                    {child.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">
                      {child.name}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {child.age} лет • {child.gender === 'boy' ? 'Мальчик' : 'Девочка'}
                    </p>
                    <p className="text-xs text-amber-300/80 mt-1">
                      Игрушка: {child.favoriteToy}
                    </p>
                  </div>
                </div>

                <div>
                  {child.id === activeChild.id ? (
                    <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 text-xs font-bold">
                      Активный профиль
                    </span>
                  ) : (
                    <button
                      onClick={() => onChildSwitch(child)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
                    >
                      Выбрать
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={onOpenAddChildModal}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Добавить нового ребёнка</span>
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: Nightlight & Sleep Timer */}
      {activeTabSection === 'nightlight' && (
        <div className="p-8 rounded-3xl bg-slate-900/90 border border-purple-500/30 text-center max-w-2xl mx-auto shadow-2xl backdrop-blur-xl">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 flex items-center justify-center text-4xl mb-4 shadow-xl shadow-amber-500/30 animate-pulse">
            🌙
          </div>
          <h3 className="text-2xl font-extrabold text-white font-['Comfortaa',sans-serif]">
            Спящий режим и Ночник
          </h3>
          <p className="text-xs md:text-sm text-slate-300 mt-1 max-w-md mx-auto">
            Включите колыбельную и установите таймер. Звук плавно затихнет, когда малыш сладко уснёт.
          </p>

          {/* Active Timer Countdown */}
          {isTimerActive ? (
            <div className="mt-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 inline-block">
              <div className="text-xs text-amber-300 uppercase tracking-widest font-bold">
                Таймер сна активен
              </div>
              <div className="text-3xl font-black text-white mt-1">
                {Math.floor(timeRemainingSeconds / 60)}:
                {(timeRemainingSeconds % 60).toString().padStart(2, '0')}
              </div>
              <button
                onClick={stopSleepTimer}
                className="mt-3 px-4 py-1.5 rounded-xl bg-red-600/80 hover:bg-red-600 text-white text-xs font-bold transition-colors"
              >
                Остановить таймер
              </button>
            </div>
          ) : (
            <div className="mt-8">
              <div className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
                Установить таймер сна
              </div>
              <div className="flex justify-center gap-3">
                {[15, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => startSleepTimer(mins)}
                    className="px-5 py-3 rounded-2xl bg-slate-950 border border-purple-500/30 hover:border-amber-400 text-white font-bold text-sm transition-all hover:scale-105 shadow-md"
                  >
                    <span>{mins} минут</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Lullaby audio quick test */}
          <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-center gap-4 text-xs text-slate-400">
            <Volume2 className="w-4 h-4 text-amber-400" />
            <span>Мелодичные колокольчики и мягкие аккорды колыбельной</span>
          </div>
        </div>
      )}
    </div>
  );
};
