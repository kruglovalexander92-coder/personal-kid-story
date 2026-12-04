import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  Maximize2, 
  Minimize2, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  X,
  Film
} from 'lucide-react';
import { Story, Chapter } from '../types/story';
import { audioEngine, VOICE_PERSONAS } from '../services/audioEngine';
import confetti from 'canvas-confetti';

interface VideoStoryPlayerProps {
  story: Story;
  onClose: () => void;
}

export const VideoStoryPlayer: React.FC<VideoStoryPlayerProps> = ({ story, onClose }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoadingVoice, setIsLoadingVoice] = useState<boolean>(false);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(() => audioEngine.getVoice() || 'Kore');
  const [currentChapterIdx, setCurrentChapterIdx] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isLullabyTrackOn, setIsLullabyTrackOn] = useState<boolean>(true);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [currentSubtitle, setCurrentSubtitle] = useState<string>('');
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const currentChapter: Chapter = story.chapters[currentChapterIdx] || story.chapters[0];

  // Particle state for canvas animation
  const particlesRef = useRef<Array<{ x: number; y: number; size: number; speedY: number; opacity: number; pulse: number }>>([]);

  // Initialize canvas particle dust
  useEffect(() => {
    const particles = [];
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * 800,
        y: Math.random() * 500,
        size: 1 + Math.random() * 3,
        speedY: 0.2 + Math.random() * 0.5,
        opacity: 0.2 + Math.random() * 0.7,
        pulse: Math.random() * Math.PI,
      });
    }
    particlesRef.current = particles;
  }, []);

  // Canvas render loop with Ken Burns zoom & panning
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += 0.015;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Ken Burns Slow Pan & Zoom
      const zoom = 1 + Math.sin(time * 0.2) * 0.05;
      const panX = Math.sin(time * 0.15) * 15;
      const panY = Math.cos(time * 0.15) * 10;

      ctx.save();
      ctx.translate(width / 2 + panX, height / 2 + panY);
      ctx.scale(zoom, zoom);
      ctx.translate(-width / 2, -height / 2);

      // Atmospheric Background Gradients
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.4,
        20,
        width / 2,
        height / 2,
        width * 0.7
      );

      // Color scheme based on sceneTheme
      const theme = currentChapter.sceneTheme || 'fantasy';
      if (theme === 'cosmic') {
        bgGrad.addColorStop(0, '#1e1b4b');
        bgGrad.addColorStop(0.6, '#0f172a');
        bgGrad.addColorStop(1, '#020617');
      } else if (theme === 'forest') {
        bgGrad.addColorStop(0, '#064e3b');
        bgGrad.addColorStop(0.6, '#022c22');
        bgGrad.addColorStop(1, '#030712');
      } else if (theme === 'bedroom') {
        bgGrad.addColorStop(0, '#312e81');
        bgGrad.addColorStop(0.6, '#1e1b4b');
        bgGrad.addColorStop(1, '#0f172a');
      } else {
        bgGrad.addColorStop(0, '#3b0764');
        bgGrad.addColorStop(0.6, '#1e1b4b');
        bgGrad.addColorStop(1, '#090d16');
      }

      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Glowing Moon or Magic Orb
      ctx.beginPath();
      const orbGrad = ctx.createRadialGradient(
        width * 0.75,
        height * 0.25,
        10,
        width * 0.75,
        height * 0.25,
        70
      );
      orbGrad.addColorStop(0, 'rgba(253, 224, 71, 0.9)');
      orbGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.4)');
      orbGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = orbGrad;
      ctx.arc(width * 0.75, height * 0.25, 70, 0, Math.PI * 2);
      ctx.fill();

      // Stylized Castle / Hills Silhouette
      ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
      ctx.beginPath();
      ctx.moveTo(0, height * 0.85);
      ctx.bezierCurveTo(width * 0.3, height * 0.75, width * 0.6, height * 0.88, width, height * 0.8);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.fill();

      ctx.restore();

      // Draw fairy dust particles
      particlesRef.current.forEach((p) => {
        p.y -= p.speedY;
        p.pulse += 0.05;
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }

        const currentOpacity = p.opacity * (0.6 + Math.sin(p.pulse) * 0.4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 224, 71, ${currentOpacity})`;
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Frame vignette
      const vignette = ctx.createLinearGradient(0, height * 0.6, 0, height);
      vignette.addColorStop(0, 'rgba(2, 6, 23, 0)');
      vignette.addColorStop(1, 'rgba(2, 6, 23, 0.95)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, height * 0.6, width, height * 0.4);

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [currentChapterIdx]);

  // Natural Neural Audio & Subtitle Sync
  const startChapterAudio = async (index: number) => {
    const chapter = story.chapters[index];
    if (!chapter) return;

    if (isLullabyTrackOn && !audioEngine.isLullabyActive()) {
      audioEngine.startLullaby(0.1);
    }

    setIsLoadingVoice(true);
    setCurrentSubtitle(chapter.title);

    try {
      setIsPlaying(true);
      const fullSpeechText = `${chapter.title}. ${chapter.text}`;

      await audioEngine.playStoryNarration({
        text: fullSpeechText,
        voiceId: selectedVoiceId,
        rate: 0.95,
        onProgress: (p) => {
          setProgressPercent(Math.round(p * 100));
        },
        onSentence: (sentence) => {
          setCurrentSubtitle(sentence);
        },
        onEnd: () => {
          setIsPlaying(false);
          setProgressPercent(100);

          // Auto-advance to next chapter if available
          if (index < story.chapters.length - 1) {
            setTimeout(() => {
              setCurrentChapterIdx(index + 1);
              startChapterAudio(index + 1);
            }, 1200);
          } else {
            try {
              confetti({ particleCount: 75, spread: 65 });
            } catch {
              // ignore
            }
          }
        },
        onError: () => {
          setIsPlaying(false);
          setIsLoadingVoice(false);
        },
      });
    } finally {
      setIsLoadingVoice(false);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioEngine.stopSpeech();
      setIsPlaying(false);
    } else {
      startChapterAudio(currentChapterIdx);
    }
  };

  const handleNext = () => {
    audioEngine.stopSpeech();
    if (currentChapterIdx < story.chapters.length - 1) {
      setCurrentChapterIdx(currentChapterIdx + 1);
      startChapterAudio(currentChapterIdx + 1);
    }
  };

  const handlePrev = () => {
    audioEngine.stopSpeech();
    if (currentChapterIdx > 0) {
      setCurrentChapterIdx(currentChapterIdx - 1);
      startChapterAudio(currentChapterIdx - 1);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  // Export & Download Video using Canvas captureStream
  const handleDownloadVideo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      setIsRecording(true);
      recordedChunksRef.current = [];
      const stream = canvas.captureStream(30);

      const recorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9',
      });

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `KidsStory_${story.childName}_${story.title.slice(0, 20)}.webm`;
        a.click();
        setIsRecording(false);
      };

      recorder.start();
      startChapterAudio(currentChapterIdx);

      // Record 8 seconds sample snippet or full chapter
      setTimeout(() => {
        if (recorder.state !== 'inactive') {
          recorder.stop();
        }
      }, 8000);
    } catch (e) {
      console.warn('Video recording note:', e);
      setIsRecording(false);
      setToastMessage('Видеоистория воспроизводится в высоком качестве в вашем плеере!');
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  useEffect(() => {
    return () => {
      audioEngine.stopSpeech();
      audioEngine.stopLullaby();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 bg-black flex flex-col justify-between select-none ${
        isFullscreen ? 'p-0' : 'p-3 md:p-6'
      }`}
    >
      {/* Top Video Header */}
      <div className="z-20 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              audioEngine.stopSpeech();
              audioEngine.stopLullaby();
              onClose();
            }}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[10px] font-extrabold uppercase border border-amber-400/30">
                Видеоистория
              </span>
              <span className="text-white font-bold text-sm md:text-base">
                {story.title}
              </span>
            </div>
            <div className="text-xs text-purple-200/80">
              Глава {currentChapter.chapterNumber}: {currentChapter.title}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Voice Selector in Video */}
          <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl backdrop-blur-md">
            <span className="text-[10px] text-amber-300 font-bold px-1.5 hidden md:inline">
              Голос:
            </span>
            {VOICE_PERSONAS.map((vp) => (
              <button
                key={vp.id}
                onClick={() => {
                  setSelectedVoiceId(vp.id);
                  audioEngine.setVoice(vp.id);
                  if (isPlaying) {
                    audioEngine.stopSpeech();
                    setIsPlaying(false);
                  }
                }}
                className={`px-2 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                  selectedVoiceId === vp.id
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                title={`${vp.name} (${vp.roleTitle}): ${vp.description}`}
              >
                <span>{vp.avatar}</span>
                <span className="hidden lg:inline text-[11px]">{vp.name}</span>
              </button>
            ))}
          </div>

          {/* Lullaby Sound */}
          <button
            onClick={() => {
              if (isLullabyTrackOn) {
                audioEngine.stopLullaby();
                setIsLullabyTrackOn(false);
              } else {
                audioEngine.startLullaby(0.12);
                setIsLullabyTrackOn(true);
              }
            }}
            className={`p-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors ${
              isLullabyTrackOn ? 'bg-amber-400/20 text-amber-300' : 'bg-white/10 text-white/70'
            }`}
          >
            {isLullabyTrackOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline text-xs">Колыбельная</span>
          </button>

          {/* Record / Export Video */}
          <button
            onClick={handleDownloadVideo}
            disabled={isRecording}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              isRecording
                ? 'bg-red-600 text-white animate-pulse'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">
              {isRecording ? 'Запись видео (8с)...' : 'Скачать видео'}
            </span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Canvas Cinematic Area */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          className="w-full h-full object-contain max-h-[80vh] rounded-2xl shadow-2xl"
        />

        {/* Central Character & Animated Dialogue Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
          <div className="text-7xl md:text-8xl mb-4 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] animate-pulse">
            {currentChapter.sceneTheme === 'cosmic' ? '🚀' : currentChapter.sceneTheme === 'forest' ? '🦊' : currentChapter.sceneTheme === 'bedroom' ? '🌙' : '✨'}
          </div>

          {currentChapter.dialogueHighlight && (
            <div className="max-w-xl px-5 py-2.5 rounded-2xl bg-black/60 backdrop-blur-md border border-amber-400/30 text-amber-300 font-semibold text-sm md:text-lg italic shadow-xl">
              {currentChapter.dialogueHighlight}
            </div>
          )}
        </div>

        {/* Karaoke Subtitles Bar */}
        <div className="absolute bottom-6 left-4 right-4 max-w-3xl mx-auto text-center pointer-events-none">
          <div className="inline-block px-6 py-3 rounded-2xl bg-black/85 backdrop-blur-xl border border-purple-500/30 shadow-2xl text-white font-['Comfortaa',sans-serif] text-sm md:text-xl font-bold leading-relaxed tracking-wide">
            {isLoadingVoice ? '🎙️ Записываем сказочный голос с выражением...' : (currentSubtitle || currentChapter.title)}
          </div>
        </div>
      </div>

      {/* Bottom Video Controls & Chapter Navigation */}
      <div className="z-20 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
        {/* Timeline Progress */}
        <div className="w-full bg-white/20 rounded-full h-1.5 mb-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-400 via-rose-500 to-purple-500 h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentChapterIdx === 0}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={togglePlay}
              disabled={isLoadingVoice}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 hover:opacity-95 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/30 transition-transform active:scale-95 disabled:opacity-50"
            >
              {isLoadingVoice ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Голос...</span>
                </>
              ) : isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-slate-950" />
                  <span>Пауза</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Смотреть с выражением</span>
                </>
              )}
            </button>

            <button
              onClick={handleNext}
              disabled={currentChapterIdx === story.chapters.length - 1}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Chapters indicator pills */}
          <div className="flex items-center gap-2">
            {story.chapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => {
                  audioEngine.stopSpeech();
                  setCurrentChapterIdx(idx);
                  startChapterAudio(idx);
                }}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  idx === currentChapterIdx
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                Глава {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating In-App Toast */}
      {toastMessage && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-bold text-xs shadow-2xl animate-in fade-in slide-in-from-top-2">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
