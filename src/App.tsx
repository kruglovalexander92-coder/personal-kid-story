import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LandingHero } from './components/LandingHero';
import { StoryCreator } from './components/StoryCreator';
import { StoryReader } from './components/StoryReader';
import { VideoStoryPlayer } from './components/VideoStoryPlayer';
import { ParentCabinet } from './components/ParentCabinet';
import { CommunityFeed } from './components/CommunityFeed';
import { ShareModal } from './components/ShareModal';
import { PrintableStory } from './components/PrintableStory';
import { AddChildModal } from './components/AddChildModal';
import { ChildProfile, Story } from './types/story';
import { storageService } from './services/storageService';
import { geminiService } from './services/geminiService';
import { Sparkles, Heart, Moon, BookOpen } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'create' | 'library' | 'community' | 'cabinet'>('home');
  const [activeChild, setActiveChild] = useState<ChildProfile>(() => storageService.getActiveChild());
  
  // Reading & viewing states
  const [readingStory, setReadingStory] = useState<Story | null>(null);
  const [videoModalStory, setVideoModalStory] = useState<Story | null>(null);
  const [shareModalStory, setShareModalStory] = useState<Story | null>(null);
  const [printModalStory, setPrintModalStory] = useState<Story | null>(null);
  const [isAddChildModalOpen, setIsAddChildModalOpen] = useState(false);

  // Initialize demo stories into local library if empty so user has immediate stories to explore
  useEffect(() => {
    const saved = storageService.getSavedStories();
    if (saved.length === 0) {
      geminiService.fetchCommunityStories().then((communityStories) => {
        if (communityStories && communityStories.length > 0) {
          communityStories.forEach((s) => storageService.saveStory(s));
        }
      });
    }
  }, []);

  const handleChildSwitch = (child: ChildProfile) => {
    storageService.setActiveChildId(child.id);
    setActiveChild(child);
  };

  const handleStoryCreated = (story: Story) => {
    setReadingStory(story);
    setActiveTab('library');
  };

  const handleExploreDemo = async (demoId: string) => {
    const list = await geminiService.fetchCommunityStories();
    const demo = list.find((s) => s.id === demoId) || list[0];
    if (demo) {
      setVideoModalStory(demo);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Nunito',sans-serif] selection:bg-amber-400 selection:text-slate-950">
      {/* Top Navbar */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'library') {
            setReadingStory(null);
          }
        }}
        activeChild={activeChild}
        onChildSwitch={handleChildSwitch}
        onOpenAddChildModal={() => setIsAddChildModalOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {/* If user is reading a specific story */}
        {readingStory ? (
          <StoryReader
            story={readingStory}
            onOpenVideoMode={() => setVideoModalStory(readingStory)}
            onOpenShareModal={() => setShareModalStory(readingStory)}
            onOpenPrintModal={() => setPrintModalStory(readingStory)}
            onBackToLibrary={() => setReadingStory(null)}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <LandingHero
                activeChild={activeChild}
                onStartCreating={() => setActiveTab('create')}
                onExploreDemoStory={handleExploreDemo}
                onOpenCommunity={() => setActiveTab('community')}
              />
            )}

            {activeTab === 'create' && (
              <StoryCreator
                activeChild={activeChild}
                onStoryCreated={handleStoryCreated}
              />
            )}

            {activeTab === 'library' && (
              <ParentCabinet
                activeChild={activeChild}
                onChildSwitch={handleChildSwitch}
                onSelectStoryToRead={(s) => setReadingStory(s)}
                onSelectStoryToWatchVideo={(s) => setVideoModalStory(s)}
                onOpenAddChildModal={() => setIsAddChildModalOpen(true)}
                onOpenShareModal={(s) => setShareModalStory(s)}
                onOpenPrintModal={(s) => setPrintModalStory(s)}
              />
            )}

            {activeTab === 'community' && (
              <CommunityFeed
                onSelectStoryToRead={(s) => {
                  setReadingStory(s);
                  setActiveTab('library');
                }}
                onSelectStoryToWatchVideo={(s) => setVideoModalStory(s)}
                onOpenShareModal={(s) => setShareModalStory(s)}
              />
            )}

            {activeTab === 'cabinet' && (
              <ParentCabinet
                activeChild={activeChild}
                onChildSwitch={handleChildSwitch}
                onSelectStoryToRead={(s) => setReadingStory(s)}
                onSelectStoryToWatchVideo={(s) => setVideoModalStory(s)}
                onOpenAddChildModal={() => setIsAddChildModalOpen(true)}
                onOpenShareModal={(s) => setShareModalStory(s)}
                onOpenPrintModal={(s) => setPrintModalStory(s)}
              />
            )}
          </>
        )}
      </main>

      {/* Video Story Modal Reel */}
      {videoModalStory && (
        <VideoStoryPlayer
          story={videoModalStory}
          onClose={() => setVideoModalStory(null)}
        />
      )}

      {/* Share with Friends Modal */}
      {shareModalStory && (
        <ShareModal
          story={shareModalStory}
          onClose={() => setShareModalStory(null)}
        />
      )}

      {/* Printable Book PDF Modal */}
      {printModalStory && (
        <PrintableStory
          story={printModalStory}
          onClose={() => setPrintModalStory(null)}
        />
      )}

      {/* Add Child Profile Modal */}
      {isAddChildModalOpen && (
        <AddChildModal
          onClose={() => setIsAddChildModalOpen(false)}
          onChildAdded={(newChild) => {
            setActiveChild(newChild);
          }}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-purple-500/20 bg-slate-950 py-8 px-4 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-['Comfortaa',sans-serif] font-bold text-white text-base">
              Kids<span className="text-amber-400">Story</span>
            </span>
            <span>• Волшебные персонализированные сказки и видеоистории</span>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <button onClick={() => setActiveTab('create')} className="hover:text-amber-300 transition-colors">
              Создать сказку
            </button>
            <button onClick={() => setActiveTab('library')} className="hover:text-amber-300 transition-colors">
              Библиотека
            </button>
            <button onClick={() => setActiveTab('community')} className="hover:text-amber-300 transition-colors">
              Сообщество
            </button>
            <button onClick={() => setActiveTab('cabinet')} className="hover:text-amber-300 transition-colors">
              Личный кабинет
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-purple-300/80">
            <Moon className="w-3.5 h-3.5 text-amber-400" />
            <span>Сладких снов и добрых сказок</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
