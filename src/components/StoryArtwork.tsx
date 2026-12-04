import React, { useMemo } from 'react';
import { SceneTheme, ArtStyle } from '../types/story';

interface StoryArtworkProps {
  sceneTheme?: SceneTheme;
  artStyle?: ArtStyle;
  title?: string;
  chapterNumber?: number;
  className?: string;
  isAnimated?: boolean;
}

export const StoryArtwork: React.FC<StoryArtworkProps> = ({
  sceneTheme = 'fantasy',
  artStyle = '3D Pixar / Disney',
  title,
  chapterNumber,
  className = '',
  isAnimated = false,
}) => {
  // Curated theme gradients and stylized vector backdrops
  const themeDetails = useMemo(() => {
    switch (sceneTheme) {
      case 'bedroom':
        return {
          gradient: 'from-indigo-950 via-purple-950 to-slate-900',
          accent: 'text-amber-300',
          glow: 'rgba(251, 191, 36, 0.25)',
          emoji: '🌙',
          subEmoji: '🧸',
          atmosphere: 'Уютная детская комната',
          colorPalettes: ['#312e81', '#4c1d95', '#1e1b4b'],
        };
      case 'cosmic':
        return {
          gradient: 'from-slate-950 via-indigo-950 to-blue-950',
          accent: 'text-cyan-300',
          glow: 'rgba(56, 189, 248, 0.3)',
          emoji: '🚀',
          subEmoji: '✨',
          atmosphere: 'Звёздная галактика чудес',
          colorPalettes: ['#030712', '#1e1b4b', '#1e3a8a'],
        };
      case 'forest':
        return {
          gradient: 'from-emerald-950 via-teal-950 to-slate-950',
          accent: 'text-emerald-300',
          glow: 'rgba(52, 211, 153, 0.25)',
          emoji: '🌲',
          subEmoji: '🦊',
          atmosphere: 'Волшебный шепчущий лес',
          colorPalettes: ['#022c22', '#134e4a', '#064e3b'],
        };
      case 'underwater':
        return {
          gradient: 'from-blue-950 via-cyan-950 to-slate-950',
          accent: 'text-teal-200',
          glow: 'rgba(45, 212, 191, 0.3)',
          emoji: '🌊',
          subEmoji: '🐬',
          atmosphere: 'Мерцающее подводное царство',
          colorPalettes: ['#082f49', '#155e75', '#164e63'],
        };
      case 'cozy':
        return {
          gradient: 'from-amber-950 via-orange-950 to-slate-900',
          accent: 'text-amber-200',
          glow: 'rgba(245, 158, 11, 0.3)',
          emoji: '🏮',
          subEmoji: '☕',
          atmosphere: 'Тёплый сказочный очаг',
          colorPalettes: ['#451a03', '#7c2d12', '#78350f'],
        };
      case 'adventure':
        return {
          gradient: 'from-violet-950 via-fuchsia-950 to-slate-900',
          accent: 'text-pink-300',
          glow: 'rgba(236, 72, 153, 0.3)',
          emoji: '🗺️',
          subEmoji: '🧭',
          atmosphere: 'Великие приключения героя',
          colorPalettes: ['#3b0764', '#701a75', '#581c87'],
        };
      case 'fantasy':
      default:
        return {
          gradient: 'from-indigo-950 via-purple-900 to-fuchsia-950',
          accent: 'text-amber-300',
          glow: 'rgba(245, 158, 11, 0.35)',
          emoji: '🏰',
          subEmoji: '🦄',
          atmosphere: 'Волшебное хрустальное королевство',
          colorPalettes: ['#2e1065', '#3b0764', '#1e1b4b'],
        };
    }
  }, [sceneTheme]);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${themeDetails.gradient} border border-purple-500/20 shadow-2xl flex flex-col items-center justify-center select-none ${className}`}
      style={{
        boxShadow: `0 20px 40px -15px ${themeDetails.glow}`,
      }}
    >
      {/* Background starlight & nebula pattern */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="nebulaGlow" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#nebulaGlow)" />
          {/* Subtle star dots */}
          <circle cx="15%" cy="25%" r="2" fill="#fff" opacity="0.8" />
          <circle cx="85%" cy="20%" r="2.5" fill="#fde047" opacity="0.9" />
          <circle cx="45%" cy="15%" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="70%" cy="45%" r="2" fill="#93c5fd" opacity="0.8" />
          <circle cx="25%" cy="70%" r="1.5" fill="#fbcfe8" opacity="0.6" />
          <circle cx="80%" cy="80%" r="3" fill="#fef08a" opacity="0.85" />
          <circle cx="50%" cy="85%" r="2" fill="#fff" opacity="0.75" />
        </svg>
      </div>

      {/* Floating Fairy Dust Animation */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-1/4 left-1/4 w-32 h-32 rounded-full blur-3xl opacity-30 bg-amber-400 ${
            isAnimated ? 'animate-pulse' : ''
          }`}
        />
        <div
          className={`absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full blur-3xl opacity-30 bg-purple-500 ${
            isAnimated ? 'animate-pulse' : ''
          }`}
          style={{ animationDuration: '4s' }}
        />
      </div>

      {/* Central Whimsical Motif & Art */}
      <div className="relative z-10 text-center p-6 flex flex-col items-center">
        {/* Style Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/70 border border-purple-400/30 text-xs font-semibold text-purple-200 backdrop-blur-md mb-4 shadow-sm">
          <span>🎨 Стиль:</span>
          <span className="text-amber-300 font-bold">{artStyle}</span>
        </div>

        {/* Big Animated Icon / Character Emblem */}
        <div className="relative my-3">
          <div
            className={`text-7xl md:text-8xl filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] ${
              isAnimated ? 'animate-bounce' : ''
            }`}
            style={{ animationDuration: '3s' }}
          >
            {themeDetails.emoji}
          </div>
          <div className="absolute -bottom-2 -right-3 text-4xl filter drop-shadow-md">
            {themeDetails.subEmoji}
          </div>
        </div>

        {/* Atmosphere Subtitle */}
        <p className="text-sm font-medium text-slate-300/90 tracking-wide mt-2">
          {themeDetails.atmosphere}
        </p>

        {title && (
          <h4 className="text-lg md:text-xl font-bold text-white mt-1.5 max-w-md line-clamp-2 px-2">
            {title}
          </h4>
        )}

        {chapterNumber && (
          <div className="mt-3 text-xs uppercase tracking-widest font-bold text-amber-300/90 bg-amber-500/10 border border-amber-400/20 px-3 py-0.5 rounded-full">
            Глава {chapterNumber}
          </div>
        )}
      </div>

      {/* Frame Vignette & decorative corners */}
      <div className="absolute inset-0 border border-amber-300/15 rounded-2xl pointer-events-none" />
      <div className="absolute top-2 left-2 text-amber-400/40 text-xs">✦</div>
      <div className="absolute top-2 right-2 text-amber-400/40 text-xs">✦</div>
      <div className="absolute bottom-2 left-2 text-amber-400/40 text-xs">✦</div>
      <div className="absolute bottom-2 right-2 text-amber-400/40 text-xs">✦</div>
    </div>
  );
};
