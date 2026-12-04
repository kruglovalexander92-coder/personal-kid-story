import React, { useState } from 'react';
import { 
  Sparkles, 
  Wand2, 
  BookOpen, 
  Film, 
  Headphones, 
  Heart, 
  Shield, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Lightbulb, 
  Smile, 
  Clock, 
  Palette
} from 'lucide-react';
import { ChildProfile, StoryCreationParams, ArtStyle, Gender } from '../types/story';
import { geminiService } from '../services/geminiService';
import { storageService } from '../services/storageService';
import { audioEngine } from '../services/audioEngine';
import confetti from 'canvas-confetti';

interface StoryCreatorProps {
  activeChild: ChildProfile;
  onStoryCreated: (story: any) => void;
}

const THEMES = [
  {
    id: 'cosmic',
    name: 'Космическое приключение',
    desc: 'Звёздные кораблики, дружелюбные планеты и сияющие кометы',
    emoji: '🚀',
    previewColor: 'from-blue-600 to-indigo-900',
  },
  {
    id: 'forest',
    name: 'Волшебный шепчущий лес',
    desc: 'Добрые лесные зверята, светящиеся цветы и тайны древних дубов',
    emoji: '🌲',
    previewColor: 'from-emerald-600 to-teal-900',
  },
  {
    id: 'kingdom',
    name: 'Замок волшебников и драконов',
    desc: 'Хрустальные башни, добрый летающий дракончик и магические книги',
    emoji: '🏰',
    previewColor: 'from-purple-600 to-fuchsia-950',
  },
  {
    id: 'dinosaurs',
    name: 'Долина добрых динозавров',
    desc: 'Маленький трицератопс, летающие птеродактили и фруктовые рощи',
    emoji: '🦕',
    previewColor: 'from-lime-600 to-emerald-950',
  },
  {
    id: 'cars',
    name: 'Город умных машинок и роботов',
    desc: 'Гоночный трек дружбы, верные роботы-помощники и веселые гаражи',
    emoji: '🏎️',
    previewColor: 'from-amber-600 to-orange-950',
  },
  {
    id: 'underwater',
    name: 'Подводное царство жемчужин',
    desc: 'Коралловые рифы, поющие дельфины и морские глубины',
    emoji: '🌊',
    previewColor: 'from-cyan-600 to-blue-950',
  },
  {
    id: 'toys',
    name: 'Королевство оживших игрушек',
    desc: 'Плюшевые друзья, чаепитие кукол и тайные ночные игры',
    emoji: '🧸',
    previewColor: 'from-rose-500 to-purple-900',
  },
  {
    id: 'superheroes',
    name: 'Академия юных супергероев',
    desc: 'Плащ смелости, сила доброты и спасение сказочного города',
    emoji: '⚡',
    previewColor: 'from-red-600 to-amber-900',
  },
];

const MORALS = [
  {
    id: 'fear_of_dark',
    name: 'Преодоление страха темноты',
    desc: 'Помогает малышу понять, что темнота уютна и наполнена добрыми снами',
    icon: '🌙',
    category: 'Сон и спокойствие',
  },
  {
    id: 'tidying_toys',
    name: 'Порядок в комнате и забота о вещах',
    desc: 'Учит бережному отношению к игрушкам и превращает уборку в игру',
    icon: '🧸',
    category: 'Поведение',
  },
  {
    id: 'sharing_friends',
    name: 'Умение делиться и дружить',
    desc: 'Показывает радость командной игры, щедрости и верности друзьям',
    icon: '🤝',
    category: 'Отношения',
  },
  {
    id: 'courage_confidence',
    name: 'Смелость и уверенность в себе',
    desc: 'Вдохновляет не бояться пробовать новое, отвечать и верить в себя',
    icon: '🦁',
    category: 'Характер',
  },
  {
    id: 'kindergarten',
    name: 'Адаптация в садике или школе',
    desc: 'Снимает тревожность перед разлукой с родителями и поиском друзей',
    icon: '🎒',
    category: 'Адаптация',
  },
  {
    id: 'healthy_routine',
    name: 'Зубки, овощи и вечерний режим',
    desc: 'Превращает вечерние гигиенические процедуры в забавную миссию',
    icon: '🪥',
    category: 'Здоровье',
  },
  {
    id: 'siblings_love',
    name: 'Дружба братика и сестренки',
    desc: 'Укрепляет тёплые чувства между детьми и устраняет соперничество',
    icon: '💖',
    category: 'Семья',
  },
];

const ART_STYLES: { id: ArtStyle; name: string; desc: string; sample: string }[] = [
  {
    id: '3D Pixar / Disney',
    name: '3D Pixar / Disney',
    desc: 'Объёмная кинематографичная анимация с мягким светом и выразительной мимикой',
    sample: '✨ Популярно для видео',
  },
  {
    id: 'Нежная акварель',
    name: 'Нежная акварель',
    desc: 'Воздушные акварельные иллюстрации классических детских книг сказок',
    sample: '🌸 Идеально для сна',
  },
  {
    id: 'Аниме Миядзаки',
    name: 'Студия Ghibli (Миядзаки)',
    desc: 'Живописная природа, летающие острова, мягкая магия и уютные детали',
    sample: '🍃 Шедевр фантазии',
  },
  {
    id: 'Пластилиновая анимация',
    name: 'Пластилиновая сказка',
    desc: 'Тёплые объёмные фигурки ручной лепки с очаровательной текстурой',
    sample: '🎨 Необычно и мило',
  },
  {
    id: 'Уютная гуашь',
    name: 'Уютная книжная гуашь',
    desc: 'Бархатистые мазки, тёплые вечерние оттенки и книжная ностальгия',
    sample: '📖 Классика чтения',
  },
  {
    id: 'Советская классика (Сутеев)',
    name: 'Советская классика (Сутеев)',
    desc: 'Родные добрые рисунки зверят с большими глазами и душевной улыбкой',
    sample: '🐻 Добро и уют',
  },
];

export const StoryCreator: React.FC<StoryCreatorProps> = ({ activeChild, onStoryCreated }) => {
  const [step, setStep] = useState<number>(1);

  // Form State initialized with active child
  const [childName, setChildName] = useState<string>(activeChild.name);
  const [childAge, setChildAge] = useState<number>(activeChild.age);
  const [gender, setGender] = useState<Gender>(activeChild.gender);
  const [characterTrait, setCharacterTrait] = useState<string>(activeChild.characterTrait);
  const [favoriteToy, setFavoriteToy] = useState<string>(activeChild.favoriteToy);

  const [selectedTheme, setSelectedTheme] = useState<string>(THEMES[0].name);
  const [selectedMoral, setSelectedMoral] = useState<string>(MORALS[0].name);
  const [selectedArtStyle, setSelectedArtStyle] = useState<ArtStyle>('3D Pixar / Disney');
  const [length, setLength] = useState<'quick' | 'standard' | 'grand'>('standard');
  const [format, setFormat] = useState<'book' | 'video' | 'audio'>('video');

  // Loading generation state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [progressStage, setProgressStage] = useState<string>('');

  const handleStartGeneration = async () => {
    setIsGenerating(true);
    setProgressStage(`Придумываем сюжет сказки для ${childName}...`);

    const stages = [
      `Вплетаем верного друга (${favoriteToy}) в приключение...`,
      `Создаем воспитательный финал: «${selectedMoral}»...`,
      `Генерируем иллюстрации в стиле «${selectedArtStyle}»...`,
      `Подготавливаем сказочную озвучку на русском языке...`,
      `Финальная магия оформления книги...`,
    ];

    let stageIdx = 0;
    const interval = setInterval(() => {
      if (stageIdx < stages.length) {
        setProgressStage(stages[stageIdx]);
        stageIdx++;
      }
    }, 1800);

    try {
      const params: StoryCreationParams = {
        childName,
        childAge,
        gender,
        theme: selectedTheme,
        moral: selectedMoral,
        characterTrait,
        favoriteToy,
        artStyle: selectedArtStyle,
        length,
        format,
      };

      const result = await geminiService.generateStory(params);
      clearInterval(interval);

      // Save to local library
      storageService.saveStory(result.story);
      audioEngine.playMagicChime();

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#ec4899', '#8b5cf6', '#38bdf8'],
        });
      } catch {
        // ignore
      }

      onStoryCreated(result.story);
    } catch (e) {
      clearInterval(interval);
      console.error(e);
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Wizard Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
          <Wand2 className="w-3.5 h-3.5" />
          <span>Конструктор волшебной сказки</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-['Comfortaa',sans-serif]">
          Создайте сказку для <span className="text-amber-400">{childName || 'вашего малыша'}</span>
        </h1>
        <p className="mt-2 text-slate-300 max-w-xl mx-auto text-sm md:text-base">
          Нейросеть создаст персонализированную иллюстрированную сказку или видеоисторию с озвучкой, где ваш ребенок станет главным героем!
        </p>
      </div>

      {/* Steps Indicator */}
      <div className="flex items-center justify-between max-w-2xl mx-auto mb-10 px-4">
        {[
          { num: 1, label: 'Герой' },
          { num: 2, label: 'Мир' },
          { num: 3, label: 'Мораль' },
          { num: 4, label: 'Стиль' },
          { num: 5, label: 'Формат' },
        ].map((s) => (
          <div key={s.num} className="flex flex-col items-center gap-1.5 relative flex-1">
            <button
              onClick={() => !isGenerating && setStep(s.num)}
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                step === s.num
                  ? 'bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 scale-110 shadow-lg shadow-amber-500/30 ring-2 ring-amber-300'
                  : step > s.num
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              {step > s.num ? <Check className="w-4 h-4" /> : s.num}
            </button>
            <span
              className={`text-[11px] font-medium transition-colors ${
                step === s.num ? 'text-amber-300 font-bold' : 'text-slate-400'
              }`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Modal / Overlay when generating */}
      {isGenerating ? (
        <div className="p-8 md:p-12 rounded-3xl bg-slate-900/90 border border-purple-500/30 text-center shadow-2xl backdrop-blur-xl animate-in fade-in">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 animate-spin blur-md opacity-75" />
            <div className="relative w-full h-full rounded-full bg-slate-950 flex items-center justify-center border border-purple-500/40">
              <Sparkles className="w-10 h-10 text-amber-300 animate-pulse" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Создаётся волшебство...</h3>
          <p className="text-amber-300 font-medium text-sm md:text-base animate-pulse">
            {progressStage}
          </p>
          <div className="w-full max-w-md mx-auto bg-slate-800 rounded-full h-2.5 mt-6 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 h-full animate-[progress_10s_ease-in-out_infinite]" />
          </div>
          <p className="text-xs text-slate-400 mt-4">
            Обычно это занимает около 5-10 секунд. Готовим текст, иллюстрации и русскую озвучку.
          </p>
        </div>
      ) : (
        <div className="bg-slate-900/70 border border-purple-500/20 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
          {/* STEP 1: Child Information */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Smile className="w-5 h-5 text-amber-400" />
                  Кто наш главный герой?
                </h3>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Укажите имя и особенности малыша, чтобы сказка обращалась прямо к его сердцу
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
                    Имя ребёнка
                  </label>
                  <input
                    type="text"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="Например, Артём или Алиса"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-purple-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
                    Пол
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setGender('boy')}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                        gender === 'boy'
                          ? 'bg-blue-600/30 border-blue-400 text-blue-200 shadow-md'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span>👦 Мальчик</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender('girl')}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                        gender === 'girl'
                          ? 'bg-rose-600/30 border-rose-400 text-rose-200 shadow-md'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span>👧 Девочка</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
                    Возраст: <span className="text-amber-400 font-bold">{childAge} лет</span>
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="12"
                    value={childAge}
                    onChange={(e) => setChildAge(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>2 года (малыши)</span>
                    <span>5-7 лет (дошколята)</span>
                    <span>12 лет (школьники)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
                    Любимая игрушка или питомец
                  </label>
                  <input
                    type="text"
                    value={favoriteToy}
                    onChange={(e) => setFavoriteToy(e.target.value)}
                    placeholder="Плюшевый мишка Космо, котик Барсик, робот"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-purple-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
                    Характер или суперсила малыша
                  </label>
                  <input
                    type="text"
                    value={characterTrait}
                    onChange={(e) => setCharacterTrait(e.target.value)}
                    placeholder="Любознательный исследователь, весёлая фантазёрка, доброе сердце"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-purple-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Theme / World */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>🗺️</span> Куда отправится {childName}?
                </h3>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Выберите сказочный мир, который больше всего привлекает ребёнка прямо сейчас
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {THEMES.map((theme) => {
                  const isSelected = selectedTheme === theme.name;
                  return (
                    <div
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme.name)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all text-left flex flex-col justify-between relative overflow-hidden ${
                        isSelected
                          ? 'border-amber-400 bg-purple-900/40 shadow-xl shadow-purple-500/20 ring-2 ring-amber-400/50'
                          : 'border-slate-800 bg-slate-950/60 hover:border-purple-500/40 hover:bg-slate-900/60'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-xs">
                          ✓
                        </div>
                      )}
                      <div>
                        <div className="text-3xl mb-2">{theme.emoji}</div>
                        <h4 className="font-bold text-white text-sm leading-tight">
                          {theme.name}
                        </h4>
                        <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed">
                          {theme.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Morals & Therapeutic Fairy Tale Effect */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-rose-400" />
                  <h3 className="text-xl font-bold text-white">
                    Сказкотерапия: какой урок подарит сказка?
                  </h3>
                </div>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Психологи рекомендуют мягкую терапию через сказки для устранения капризов и укрепления душевного покоя
                </p>
              </div>

              <div className="space-y-3">
                {MORALS.map((m) => {
                  const isSelected = selectedMoral === m.name;
                  return (
                    <div
                      key={m.id}
                      onClick={() => setSelectedMoral(m.name)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                        isSelected
                          ? 'border-rose-400 bg-rose-950/25 ring-2 ring-rose-400/40 shadow-lg'
                          : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/60'
                      }`}
                    >
                      <div className="text-3xl p-2 rounded-xl bg-slate-900 border border-slate-800">
                        {m.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-white text-sm md:text-base">
                            {m.name}
                          </h4>
                          <span className="text-[10px] font-semibold text-rose-300/80 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">
                            {m.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">
                          {m.desc}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                          ✓
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Art Style */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Palette className="w-5 h-5 text-amber-400" />
                  Художественный стиль иллюстраций
                </h3>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Нейросеть проиллюстрирует каждую главу сказки в выбранном визуальном ключе
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {ART_STYLES.map((style) => {
                  const isSelected = selectedArtStyle === style.id;
                  return (
                    <div
                      key={style.id}
                      onClick={() => setSelectedArtStyle(style.id)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all text-left flex flex-col justify-between ${
                        isSelected
                          ? 'border-amber-400 bg-amber-500/10 shadow-lg ring-2 ring-amber-400/40'
                          : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-amber-300">
                            {style.sample}
                          </span>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-xs">
                              ✓
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-white text-sm">
                          {style.name}
                        </h4>
                        <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
                          {style.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Length & Output Format */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Формат и продолжительность
                </h3>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Выберите, как вы хотите познакомиться со сказкой сегодня вечером
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-3">
                  Длина сказки
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: 'quick', title: 'Быстрая сказка', time: '3 минуты', desc: '3 главы • Перед самым сном, когда глазки слипаются' },
                    { id: 'standard', title: 'Стандартная сказка', time: '5 минут', desc: '4 главы • Идеально для вечернего совместного ритуала' },
                    { id: 'grand', title: 'Большое приключение', time: '7-8 минут', desc: '5 глав • Захватывающая эпическая история' },
                  ].map((l) => (
                    <div
                      key={l.id}
                      onClick={() => setLength(l.id as any)}
                      className={`cursor-pointer p-4 rounded-2xl border text-left transition-all ${
                        length === l.id
                          ? 'border-purple-400 bg-purple-900/30 ring-2 ring-purple-400/40'
                          : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-sm">{l.title}</span>
                        <span className="text-xs text-amber-300 font-bold">{l.time}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5">{l.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-3">
                  Основной формат просмотра
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      id: 'video',
                      title: 'Анимированная видеоистория',
                      icon: Film,
                      desc: 'Плавное движение камеры Ken Burns, субтитры и русская озвучка',
                      badge: 'Рекомендуем',
                    },
                    {
                      id: 'book',
                      title: 'Иллюстрированная книга',
                      icon: BookOpen,
                      desc: 'Перелистывание страниц, крупные буквы и печать в PDF',
                      badge: 'Уютное чтение',
                    },
                    {
                      id: 'audio',
                      title: 'Аудиосказка на ночь',
                      icon: Headphones,
                      desc: 'Мягкий голос сказителя на русском языке и фоновая колыбельная',
                      badge: 'Для засыпания',
                    },
                  ].map((f) => {
                    const Icon = f.icon;
                    return (
                      <div
                        key={f.id}
                        onClick={() => setFormat(f.id as any)}
                        className={`cursor-pointer p-4 rounded-2xl border text-left transition-all ${
                          format === f.id
                            ? 'border-amber-400 bg-amber-500/10 ring-2 ring-amber-400/40'
                            : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Icon className="w-5 h-5 text-amber-400" />
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-500/20 text-purple-200">
                            {f.badge}
                          </span>
                        </div>
                        <h4 className="font-bold text-white text-sm">{f.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">{f.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Summary pill */}
              <div className="p-4 rounded-2xl bg-slate-950/90 border border-purple-500/20 text-xs flex flex-wrap items-center gap-3 text-slate-300">
                <span>⭐ Герой: <b className="text-white">{childName} ({childAge} лет)</b></span>
                <span>•</span>
                <span>🗺️ Мир: <b className="text-white">{selectedTheme}</b></span>
                <span>•</span>
                <span>🎨 Стиль: <b className="text-white">{selectedArtStyle}</b></span>
                <span>•</span>
                <span>💡 Мораль: <b className="text-amber-300">{selectedMoral}</b></span>
              </div>
            </div>
          )}

          {/* Navigation Controls between steps */}
          <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-bold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Назад
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/30"
              >
                Далее
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStartGeneration}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 hover:opacity-95 text-slate-950 text-sm font-extrabold transition-all shadow-xl shadow-amber-500/25 scale-105"
              >
                <Sparkles className="w-5 h-5 text-slate-950 animate-bounce" />
                Сгенерировать сказку!
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
