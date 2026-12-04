import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  Share2, 
  Download, 
  Copy, 
  Check, 
  Sparkles, 
  Heart, 
  Globe,
  MessageCircle
} from 'lucide-react';
import { Story } from '../types/story';
import { geminiService } from '../services/geminiService';

interface ShareModalProps {
  story: Story | null;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ story, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [parentName, setParentName] = useState('Мама / Папа');
  const [parentCity, setParentCity] = useState('Москва');
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedSuccess, setPublishedSuccess] = useState(false);
  const canvasCardRef = useRef<HTMLCanvasElement>(null);

  if (!story) return null;

  const currentUrl = window.location.href;
  const shareText = `✨ Послушайте волшебную персонализированную сказку «${story.title}», где главный герой — наш ${story.childName}! Создано в KidsStory PRO.`;

  // Draw Social Card on Canvas
  useEffect(() => {
    const canvas = canvasCardRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Background Gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#1e1b4b');
    grad.addColorStop(0.5, '#4c1d95');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Decorative Stars
    ctx.fillStyle = 'rgba(253, 224, 71, 0.8)';
    for (let i = 0; i < 25; i++) {
      const sx = (i * 97) % width;
      const sy = (i * 131) % (height * 0.7);
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Border Frame
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 16, width - 32, height - 32);

    // Badge
    ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
    ctx.roundRect?.(width / 2 - 110, 40, 220, 32, 16);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 12px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ ВОЛШЕБНАЯ СКАЗКА ДЕТСТВА', width / 2, 60);

    // Child Emoji / Character
    ctx.font = '64px sans-serif';
    ctx.fillText(story.gender === 'boy' ? '🦁' : '🦄', width / 2, 150);

    // Hero title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px Comfortaa, sans-serif';
    ctx.fillText(`Главный герой: ${story.childName}`, width / 2, 195);

    // Story Title (wrapped)
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 16px Comfortaa, sans-serif';
    ctx.fillText(`«${story.title.slice(0, 34)}»`, width / 2, 230);

    // Quote from story
    const quote = story.chapters[0]?.dialogueHighlight || story.moralLesson;
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'italic 13px Nunito, sans-serif';
    ctx.fillText(`«${quote.slice(0, 48)}...»`, width / 2, 275);

    // Footer Branding
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Nunito, sans-serif';
    ctx.fillText('Слушайте и смотрите в KidsStory.pro', width / 2, 335);
  }, [story]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${shareText}\n${currentUrl}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`;
  const vkUrl = `https://vk.com/share.php?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(story.title)}&comment=${encodeURIComponent(shareText)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${currentUrl}`)}`;

  const handleDownloadCard = () => {
    const canvas = canvasCardRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `KidsStory_${story.childName}_Открытка.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePublishToCommunity = async () => {
    setIsPublishing(true);
    const success = await geminiService.shareStoryToCommunity(story, parentName, parentCity);
    setIsPublishing(false);
    if (success) {
      setPublishedSuccess(true);
      setTimeout(() => setPublishedSuccess(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-xl rounded-3xl bg-slate-900 border border-purple-500/30 p-6 md:p-8 shadow-2xl text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Share2 className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-['Comfortaa',sans-serif]">
              Поделиться с друзьями
            </h3>
            <p className="text-xs text-slate-400">
              Отправьте сказку в мессенджеры или сохраните красивую открытку
            </p>
          </div>
        </div>

        {/* Social Share Buttons Strip */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#229ED9]/15 border border-[#229ED9]/40 hover:bg-[#229ED9]/25 text-[#229ED9] transition-all hover:scale-105"
          >
            <Send className="w-5 h-5" />
            <span className="text-xs font-bold">Telegram</span>
          </a>

          <a
            href={vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#4C75A3]/15 border border-[#4C75A3]/40 hover:bg-[#4C75A3]/25 text-[#5181b8] transition-all hover:scale-105"
          >
            <Share2 className="w-5 h-5" />
            <span className="text-xs font-bold">ВКонтакте</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/40 hover:bg-[#25D366]/25 text-[#25D366] transition-all hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs font-bold">WhatsApp</span>
          </a>
        </div>

        {/* Copy Link input */}
        <div className="flex items-center gap-2 p-2 rounded-2xl bg-slate-950 border border-slate-800 mb-6">
          <input
            type="text"
            readOnly
            value={currentUrl}
            className="flex-1 bg-transparent px-3 text-xs text-slate-300 focus:outline-none"
          />
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shrink-0"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Скопировано!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Копировать</span>
              </>
            )}
          </button>
        </div>

        {/* Social Card Preview */}
        <div className="mb-6 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-center gap-4">
          <canvas
            ref={canvasCardRef}
            width={360}
            height={360}
            className="w-32 h-32 rounded-xl shadow-lg border border-purple-500/30"
          />
          <div className="flex-1 text-center sm:text-left">
            <h4 className="font-bold text-sm text-white">
              Открытка для соцсетей (Stories / VK)
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Скачайте картинку с именем героя, красивой цитатой и отправьте бабушкам или друзьям!
            </p>
            <button
              onClick={handleDownloadCard}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Скачать открытку (PNG)</span>
            </button>
          </div>
        </div>

        {/* Publish to community feed */}
        <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-purple-200 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              Опубликовать в общее сообщество KidsStory
            </span>
            {publishedSuccess && (
              <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Опубликовано!
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <input
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Ваше имя (Мама Лена)"
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
            />
            <input
              type="text"
              value={parentCity}
              onChange={(e) => setParentCity(e.target.value)}
              placeholder="Город (Москва)"
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
            />
          </div>
          <button
            onClick={handlePublishToCommunity}
            disabled={isPublishing || publishedSuccess}
            className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold transition-colors"
          >
            {isPublishing ? 'Публикуем...' : 'Поделиться со всеми родителями'}
          </button>
        </div>
      </div>
    </div>
  );
};
