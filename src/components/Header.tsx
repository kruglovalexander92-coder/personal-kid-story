import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Music, 
  Users, 
  Heart, 
  Plus, 
  ChevronDown, 
  Menu, 
  X, 
  Volume2, 
  VolumeX,
  Compass
} from 'lucide-react';
import { ChildProfile } from '../types/story';
import { storageService } from '../services/storageService';
import { audioEngine } from '../services/audioEngine';

interface HeaderProps {
  activeTab: 'home' | 'create' | 'library' | 'community' | 'cabinet';
  setActiveTab: (tab: 'home' | 'create' | 'library' | 'community' | 'cabinet') => void;
  activeChild: ChildProfile;
  onChildSwitch: (child: ChildProfile) => void;
  onOpenAddChildModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  activeChild,
  onChildSwitch,
  onOpenAddChildModal,
}) => {
  const [childrenList, setChildrenList] = useState<ChildProfile[]>([]);
  const [isChildDropdownOpen, setIsChildDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLullabyOn, setIsLullabyOn] = useState(false);

  useEffect(() => {
    setChildrenList(storageService.getChildren());
  }, [activeChild]);

  const toggleLullaby = () => {
    if (isLullabyOn) {
      audioEngine.stopLullaby();
      setIsLullabyOn(false);
    } else {
      audioEngine.startLullaby(0.12);
      setIsLullabyOn(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-rose-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-['Comfortaa',sans-serif] text-xl font-bold tracking-tight text-white">
                Kids<span className="text-amber-400">Story</span>
              </span>
              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                PRO
              </span>
            </div>
            <span className="text-[11px] text-purple-200/70 hidden sm:inline">
              Персонализированные сказки и видео
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-purple-500/20">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'home'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Главная
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'create'
                ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 shadow-md shadow-amber-500/25'
                : 'text-amber-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Создать сказку
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'library'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Библиотека
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'community'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Сообщество
          </button>
          <button
            onClick={() => setActiveTab('cabinet')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'cabinet'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-rose-400" />
            Кабинет родителя
          </button>
        </nav>

        {/* Right action controls */}
        <div className="flex items-center gap-2.5">
          {/* Lullaby Music Player Button */}
          <button
            onClick={toggleLullaby}
            title={isLullabyOn ? 'Выключить колыбельную' : 'Включить тихую колыбельную на ночь'}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium transition-all ${
              isLullabyOn
                ? 'bg-amber-400/20 text-amber-300 border-amber-400/40 shadow-sm'
                : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {isLullabyOn ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span className="hidden xl:inline text-[11px]">Колыбельная вкл</span>
                <span className="flex gap-0.5 items-end h-3">
                  <span className="w-0.5 h-2 bg-amber-400 rounded-full animate-bounce" />
                  <span className="w-0.5 h-3 bg-amber-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-0.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </span>
              </>
            ) : (
              <>
                <Music className="w-3.5 h-3.5" />
                <span className="hidden xl:inline text-[11px]">Колыбельная</span>
              </>
            )}
          </button>

          {/* Active Child Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsChildDropdownOpen(!isChildDropdownOpen)}
              className="flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800/90 border border-purple-500/30 px-3 py-1.5 rounded-full text-xs font-semibold text-white transition-all shadow-sm"
            >
              <span className="text-base">{activeChild.avatar || '⭐'}</span>
              <span className="font-bold">{activeChild.name}</span>
              <span className="text-purple-300/70 text-[11px] hidden sm:inline">
                ({activeChild.age} лет)
              </span>
              <ChevronDown className="w-3 h-3 text-purple-300" />
            </button>

            {isChildDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsChildDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900/95 border border-purple-500/30 shadow-2xl p-2 z-50 backdrop-blur-xl animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-purple-300/70">
                    Профили детей
                  </div>
                  <div className="space-y-1">
                    {childrenList.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onChildSwitch(c);
                          setIsChildDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                          c.id === activeChild.id
                            ? 'bg-purple-600/30 border border-purple-500/40 text-white font-bold'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{c.avatar}</span>
                          <div className="text-left">
                            <div>{c.name}</div>
                            <div className="text-[10px] text-slate-400 font-normal">
                              {c.age} лет • {c.totalStoriesRead} сказок
                            </div>
                          </div>
                        </div>
                        {c.id === activeChild.id && (
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => {
                        setIsChildDropdownOpen(false);
                        onOpenAddChildModal();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-amber-300 hover:bg-amber-500/10 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Добавить ребёнка</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-purple-500/20 px-4 pt-2 pb-6 space-y-2">
          <button
            onClick={() => {
              setActiveTab('home');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
              activeTab === 'home' ? 'bg-purple-600 text-white' : 'text-slate-300'
            }`}
          >
            Главная
          </button>
          <button
            onClick={() => {
              setActiveTab('create');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-2 text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              activeTab === 'create'
                ? 'bg-amber-500 text-slate-950'
                : 'text-amber-300 bg-amber-500/10'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Создать сказку
          </button>
          <button
            onClick={() => {
              setActiveTab('library');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
              activeTab === 'library' ? 'bg-purple-600 text-white' : 'text-slate-300'
            }`}
          >
            Моя библиотека сказок
          </button>
          <button
            onClick={() => {
              setActiveTab('community');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
              activeTab === 'community' ? 'bg-purple-600 text-white' : 'text-slate-300'
            }`}
          >
            Сообщество и шеринг
          </button>
          <button
            onClick={() => {
              setActiveTab('cabinet');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
              activeTab === 'cabinet' ? 'bg-purple-600 text-white' : 'text-slate-300'
            }`}
          >
            Личный кабинет родителя
          </button>
        </div>
      )}
    </header>
  );
};
