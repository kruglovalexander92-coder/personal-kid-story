import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Search, 
  Sparkles, 
  BookOpen, 
  Film, 
  Share2, 
  BookmarkPlus, 
  Check, 
  MessageCircle, 
  Compass, 
  Filter
} from 'lucide-react';
import { Story } from '../types/story';
import { geminiService } from '../services/geminiService';
import { storageService } from '../services/storageService';
import { StoryArtwork } from './StoryArtwork';

interface CommunityFeedProps {
  onSelectStoryToRead: (story: Story) => void;
  onSelectStoryToWatchVideo: (story: Story) => void;
  onOpenShareModal: (story: Story) => void;
}

export const CommunityFeed: React.FC<CommunityFeedProps> = ({
  onSelectStoryToRead,
  onSelectStoryToWatchVideo,
  onOpenShareModal,
}) => {
  const [stories, setStories] = useState<Story[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedToLibId, setSavedToLibId] = useState<string | null>(null);

  useEffect(() => {
    geminiService.fetchCommunityStories().then(setStories);
  }, []);

  const handleLike = async (storyId: string) => {
    const updatedLikes = await geminiService.likeStory(storyId);
    if (updatedLikes !== null) {
      setStories((prev) =>
        prev.map((s) => (s.id === storyId ? { ...s, likesCount: updatedLikes } : s))
      );
    }
  };

  const handleSaveToMyLibrary = (story: Story) => {
    storageService.saveStory(story);
    setSavedToLibId(story.id);
    setTimeout(() => setSavedToLibId(null), 2500);
  };

  const filteredStories = stories.filter((story) => {
    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.childName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.moralLesson.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedAgeFilter === 'toddlers') return story.childAge <= 4;
    if (selectedAgeFilter === 'preschool') return story.childAge >= 5 && story.childAge <= 7;
    if (selectedAgeFilter === 'school') return story.childAge >= 8;

    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider mb-3">
          <Compass className="w-3.5 h-3.5" />
          <span>Волшебная полка историй</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-['Comfortaa',sans-serif]">
          Сказки сообщества родителей
        </h1>
        <p className="mt-2 text-slate-300 max-w-xl mx-auto text-sm md:text-base">
          Вдохновляйтесь сказками, созданными другими мамами и папами для своих детей. Читайте, слушайте и добавляйте в свою библиотеку!
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/80 p-4 rounded-2xl border border-purple-500/20 backdrop-blur-md">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск по герою, теме или морали..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Age filter buttons */}
        <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'all', label: 'Все возрасты' },
            { id: 'toddlers', label: '2-4 года (малыши)' },
            { id: 'preschool', label: '5-7 лет (дошколята)' },
            { id: 'school', label: '8+ лет' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedAgeFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedAgeFilter === f.id
                  ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStories.map((story) => (
          <div
            key={story.id}
            className="rounded-3xl bg-slate-900/70 border border-purple-500/20 hover:border-purple-500/40 transition-all flex flex-col justify-between overflow-hidden shadow-xl hover:-translate-y-1 group"
          >
            {/* Top Artwork Teaser */}
            <div className="relative">
              <StoryArtwork
                sceneTheme={story.chapters?.[0]?.sceneTheme || 'fantasy'}
                artStyle={story.artStyle}
                title={story.title}
                className="h-44 w-full rounded-b-none"
              />

              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-slate-950/80 text-amber-300 border border-amber-400/30 backdrop-blur-md">
                  ⭐ {story.childName} ({story.childAge} лет)
                </span>
              </div>

              {/* Author badge */}
              {story.authorName && (
                <div className="absolute bottom-2 right-3 text-[10px] text-white/90 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-md">
                  {story.authorName} • {story.authorCity || 'Россия'}
                </div>
              )}
            </div>

            {/* Story Card Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors line-clamp-2">
                  {story.title}
                </h3>
                <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                  {story.synopsis}
                </p>

                <div className="mt-3 p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/20 text-[11px] text-purple-200">
                  <span className="font-bold text-amber-300">Мораль:</span> {story.moralLesson}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectStoryToRead(story)}
                    className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors"
                  >
                    Читать
                  </button>

                  <button
                    onClick={() => onSelectStoryToWatchVideo(story)}
                    className="p-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 font-bold transition-transform hover:scale-105"
                    title="Смотреть видеоисторию"
                  >
                    <Film className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {/* Save to my library */}
                  <button
                    onClick={() => handleSaveToMyLibrary(story)}
                    title="Сохранить в мою библиотеку"
                    className={`p-1.5 rounded-lg border text-xs transition-colors ${
                      savedToLibId === story.id
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-800 hover:bg-slate-700 text-purple-300 border-slate-700'
                    }`}
                  >
                    {savedToLibId === story.id ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <BookmarkPlus className="w-4 h-4" />
                    )}
                  </button>

                  {/* Share button */}
                  <button
                    onClick={() => onOpenShareModal(story)}
                    title="Поделиться в соцсетях"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  {/* Likes counter */}
                  <button
                    onClick={() => handleLike(story.id)}
                    className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 p-1.5 rounded-lg bg-slate-800 border border-slate-700"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    <span className="font-bold">{story.likesCount || 1}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
