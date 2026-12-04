import React, { useState } from 'react';
import { X, Sparkles, Smile, Heart, Check } from 'lucide-react';
import { Gender, ChildProfile } from '../types/story';
import { storageService } from '../services/storageService';

interface AddChildModalProps {
  onClose: () => void;
  onChildAdded: (newChild: ChildProfile) => void;
}

const AVATARS = ['🦊', '🐰', '🦁', '🐼', '🦄', '🚀', '👑', '🐻', '🦖', '🐬', '🐱', '🐶'];

export const AddChildModal: React.FC<AddChildModalProps> = ({ onClose, onChildAdded }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState(5);
  const [gender, setGender] = useState<Gender>('boy');
  const [avatar, setAvatar] = useState('🦊');
  const [favoriteToy, setFavoriteToy] = useState('');
  const [characterTrait, setCharacterTrait] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newChild = storageService.addChild({
      name: name.trim(),
      age,
      gender,
      avatar,
      favoriteToy: favoriteToy.trim() || 'Любимая плюшевая игрушка',
      characterTrait: characterTrait.trim() || 'Любознательный и добрый',
      favoriteThemes: ['Космос', 'Волшебный лес'],
    });

    onChildAdded(newChild);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md rounded-3xl bg-slate-900 border border-purple-500/30 p-6 md:p-8 shadow-2xl text-white">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center shadow-lg">
            <Smile className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-['Comfortaa',sans-serif]">
              Добавить ребёнка
            </h3>
            <p className="text-xs text-slate-400">
              Создайте профиль малыша для персонализации всех сказок
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
              Выберите аватар
            </label>
            <div className="flex flex-wrap gap-2">
              {AVATARS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setAvatar(emoji)}
                  className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${
                    avatar === emoji
                      ? 'bg-amber-400/20 border-2 border-amber-400 scale-110 shadow-md'
                      : 'bg-slate-950 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
              Имя ребёнка
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, София"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-500/30 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                Возраст: {age} лет
              </label>
              <input
                type="range"
                min="2"
                max="12"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-amber-400 h-2 bg-slate-800 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                Пол
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender('boy')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    gender === 'boy'
                      ? 'bg-blue-600/30 border-blue-400 text-blue-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Мальчик
                </button>
                <button
                  type="button"
                  onClick={() => setGender('girl')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    gender === 'girl'
                      ? 'bg-rose-600/30 border-rose-400 text-rose-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Девочка
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
              Любимая игрушка или питомец
            </label>
            <input
              type="text"
              value={favoriteToy}
              onChange={(e) => setFavoriteToy(e.target.value)}
              placeholder="Мягкий медвежонок, собачка Дружок"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-500/30 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
              Характер ребёнка
            </label>
            <input
              type="text"
              value={characterTrait}
              onChange={(e) => setCharacterTrait(e.target.value)}
              placeholder="Смелая фантазёрка, добрый почемучка"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-500/30 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 hover:opacity-95 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-transform active:scale-95"
            >
              Сохранить профиль
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
