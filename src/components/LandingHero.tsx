import React from 'react';
import { 
  Sparkles, 
  Wand2, 
  Film, 
  Headphones, 
  BookOpen, 
  ShieldCheck, 
  Star, 
  Heart, 
  Check, 
  ArrowRight, 
  ChevronDown, 
  Clock, 
  Users,
  Compass
} from 'lucide-react';
import { ChildProfile, Story } from '../types/story';

interface LandingHeroProps {
  activeChild: ChildProfile;
  onStartCreating: () => void;
  onExploreDemoStory: (demoId: string) => void;
  onOpenCommunity: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  activeChild,
  onStartCreating,
  onExploreDemoStory,
  onOpenCommunity,
}) => {
  return (
    <div className="space-y-20 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 md:pt-14 pb-12">
        {/* Ambient background glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-purple-600/20 via-rose-500/10 to-transparent blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 text-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide shadow-lg shadow-purple-500/10 mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>Новое поколение сказкотерапии на основе нейросетей</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto font-['Comfortaa',sans-serif]">
            Персонализированные сказки и видеоистории, где ваш ребёнок —{' '}
            <span className="bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
              главный герой
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Помогите малышу победить страхи, полюбить порядок и сладко засыпать без капризов. Сказки с русской озвучкой, волшебными иллюстрациями и видео-режимом.
          </p>

          {/* Hero CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartCreating}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 hover:opacity-95 text-slate-950 font-black text-base shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
            >
              <Wand2 className="w-5 h-5 text-slate-950" />
              <span>Создать сказку для {activeChild.name}а</span>
            </button>

            <button
              onClick={() => onExploreDemoStory('demo-1')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-purple-500/30 text-white font-bold text-sm backdrop-blur-md transition-all hover:border-purple-400"
            >
              <Film className="w-4 h-4 text-amber-400" />
              <span>Смотреть демо-видеоисторию</span>
            </button>
          </div>

          {/* Social Proof Mini Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-white">4.9/5</span>
              <span>(15 000+ счастливых мам и пап)</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5 text-purple-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Одобрено детскими психологами</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE PILLARS: Книга, Видео, Озвучка, Сказкотерапия */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-['Comfortaa',sans-serif]">
            Всё, что нужно для спокойного сна и развития фантазии
          </h2>
          <p className="mt-2 text-sm text-slate-400 max-w-xl mx-auto">
            Каждая история генерируется индивидуально под возраст, характер и увлечения вашего малыша
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-purple-500/20 hover:border-purple-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-4">
                <Film className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg">
                Анимированные видеоистории
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Эффект плавного движения камеры Ken Burns, парящая звёздная пыль и синхронные караоке-субтитры для лёгкого чтения.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-semibold text-amber-300">
              ✨ Экспорт и скачивание видео
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-purple-500/20 hover:border-purple-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-400/30 flex items-center justify-center text-rose-400 mb-4">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg">
                Озвучка на русском языке
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Тёплый убаюкивающий голос сказителя на русском языке, регулировка скорости чтения и фоновые колыбельные колокольчики.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-semibold text-rose-300">
              🎵 Мягкое засыпание без слёз
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-purple-500/20 hover:border-purple-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-400 mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg">
                Терапевтический эффект
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Мягкая проработка детских страхов (темнота, поход к врачу, адаптация к садику), обучение порядку и умению делиться.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-semibold text-purple-300">
              💡 Проверенные методики
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-purple-500/20 hover:border-purple-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg">
                Печать настоящей книги
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Готовый версточный макет сказки для печати на обычном принтере (А4) или сохранения в PDF с грамотой храброго героя.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-semibold text-cyan-300">
              📖 Памятный подарок ребёнку
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (3 STEPS) */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-purple-500/30 shadow-2xl">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Просто и быстро
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1 font-['Comfortaa',sans-serif]">
              Как создаётся ваша персонализированная сказка?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 font-black text-xl flex items-center justify-center mx-auto shadow-lg shadow-amber-400/20">
                1
              </div>
              <h4 className="font-bold text-white text-base">
                Укажите имя и детали
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Введите имя малыша, его возраст, любимую игрушку и характер. Это сделает сказку на 100% родной и узнаваемой.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white font-black text-xl flex items-center justify-center mx-auto shadow-lg shadow-rose-500/20">
                2
              </div>
              <h4 className="font-bold text-white text-base">
                Выберите мир и мораль
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Космос, замок драконов или волшебный лес? Побороть страх темноты или научить убирать игрушки? Вы решаете сами!
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-purple-600 text-white font-black text-xl flex items-center justify-center mx-auto shadow-lg shadow-purple-600/20">
                3
              </div>
              <h4 className="font-bold text-white text-base">
                Наслаждайтесь сказкой
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Через несколько секунд сказка готова! Читайте вместе, смотрите анимированное видео, слушайте озвучку и делитесь с друзьями.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={onStartCreating}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition-all shadow-lg hover:scale-105"
            >
              <span>Попробовать создать сказку прямо сейчас</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS & PSYCHOLOGIST TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
            Отзывы родителей
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1 font-['Comfortaa',sans-serif]">
            Что говорят мамы и детские психологи
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <p className="text-xs text-slate-200 leading-relaxed italic">
              «Мой сын Тёма (5 лет) ужасно боялся темноты и спал только с верхним светом. После персонализированной сказки про Звёздного Лисёнка он сам попросил выключить свет, потому что "звёздочки охраняют кроватку". Это настоящее чудо!»
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-500/20 text-rose-300 flex items-center justify-center font-bold text-sm">
                ЕК
              </div>
              <div>
                <div className="font-bold text-white text-xs">Елена Ковалёва</div>
                <div className="text-[10px] text-slate-400">Мама 5-летнего Артёма • Москва</div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-purple-500/30 flex flex-col justify-between">
            <p className="text-xs text-slate-200 leading-relaxed italic">
              «Как детский психолог с 12-летним стажем, я в восторге от сказкотерапевтического ядра платформы. Ребёнок ассоциирует себя с героем, благодаря чему мягко перенимает конструктивные паттерны поведения без нравоучений.»
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-sm">
                ОВ
              </div>
              <div>
                <div className="font-bold text-white text-xs">Ольга Васильева</div>
                <div className="text-[10px] text-amber-300/80">Клинический детский психолог</div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <p className="text-xs text-slate-200 leading-relaxed italic">
              «Анимированные видеоистории — это спасение в поездках и перед сном! Дочка завороженно слушает сказку под мягкую колыбельную, а потом засыпает за 10 минут. Распечатали уже 3 книги на подарок бабушкам!»
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold text-sm">
                МС
              </div>
              <div>
                <div className="font-bold text-white text-xs">Михаил Соколов</div>
                <div className="text-[10px] text-slate-400">Папа Алисы (4 года) • Новосибирск</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING / PLANS */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Тарифы и планы
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1 font-['Comfortaa',sans-serif]">
            Доступно каждой семье
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Free Start */}
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-white text-lg">Бесплатный старт</h3>
              <p className="text-xs text-slate-400 mt-1">Для знакомства с сервисом</p>
              <div className="text-3xl font-black text-white mt-4">
                0 ₽ <span className="text-xs font-normal text-slate-400">/ навсегда</span>
              </div>
              <ul className="mt-6 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Создание 3 персонализированных сказок</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Озвучка на русском языке</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Личный кабинет и профиль ребёнка</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onStartCreating}
              className="mt-6 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
            >
              Начать бесплатно
            </button>
          </div>

          {/* Premium Family */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-purple-900/40 to-slate-900 border-2 border-amber-400 shadow-2xl shadow-purple-500/20 flex flex-col justify-between relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider">
              Выбор родителей
            </div>
            <div>
              <h3 className="font-bold text-white text-lg">Премиум Семья</h3>
              <p className="text-xs text-slate-300 mt-1">Безлимитные сказки и видео</p>
              <div className="text-3xl font-black text-amber-300 mt-4">
                490 ₽ <span className="text-xs font-normal text-slate-400">/ месяц</span>
              </div>
              <ul className="mt-6 space-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Безлимитная генерация сказок</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Анимированные видеоистории</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Скачивание видео и печать PDF</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Профили до 5 детей в семье</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onStartCreating}
              className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 hover:opacity-95 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/25 transition-all"
            >
              Попробовать 7 дней за 1 ₽
            </button>
          </div>

          {/* Gift Book */}
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-white text-lg">Печатная Книга</h3>
              <p className="text-xs text-slate-400 mt-1">Настоящая твёрдая обложка</p>
              <div className="text-3xl font-black text-white mt-4">
                1 990 ₽ <span className="text-xs font-normal text-slate-400">/ штука</span>
              </div>
              <ul className="mt-6 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Твёрдый переплёт и мелованная бумага</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>QR-код на аудиоверсию в книге</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Доставка по всей России</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onStartCreating}
              className="mt-6 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
            >
              Заказать печать
            </button>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-['Comfortaa',sans-serif]">
            Часто задаваемые вопросы
          </h2>
        </div>

        <div className="space-y-3">
          {[
            {
              q: 'С какого возраста подходят ваши сказки?',
              a: 'Сказки адаптируются под любой возраст от 2 до 12 лет. Для малышей 2-4 лет текст содержит короткие певучие фразы и простые сюжеты. Для детей 5-7 и 8+ лет создаются захватывающие многоглавные приключения с развитием характера.',
            },
            {
              q: 'Как работает озвучка сказок на русском языке?',
              a: 'Сервис включает высококачественную озвучку мягким голосом сказителя на русском языке с возможностью регулировки скорости и включения тихой фоновой колыбельной.',
            },
            {
              q: 'Что такое формат видеоистории?',
              a: 'В режиме видео сказка оживает: камера плавно масштабирует иллюстрации с эффектом Ken Burns, мерцают искорки и звёзды, а внизу синхронно отображаются караоке-субтитры под голос диктора. Видео можно скачать на телефон или планшет.',
            },
            {
              q: 'Могу ли я распечатать сказку?',
              a: 'Да! В любой момент вы можете открыть макет книги для домашней печати на формате А4 или сохранить файл в формате PDF с красивой обложкой и грамотой героя.',
            },
          ].map((item, idx) => (
            <details
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 group"
            >
              <summary className="font-bold text-white text-sm cursor-pointer list-none flex items-center justify-between">
                <span>{item.q}</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-3 text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};
