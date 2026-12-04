/**
 * KidsStory Expressive Audio & Voice Engine
 * Features:
 * 1. Studio-grade Neural AI Storyteller Voice (Gemini TTS: Kore, Charon, Puck, Zephyr)
 *    with theatrical emotional nuances, maternal and grandfatherly bedtime warmth.
 * 2. In-memory Audio Caching for instant, zero-latency re-play.
 * 3. Expressive Sentence-Paced Web Speech API fallback with dynamic pitch & dialogue modulation.
 * 4. Procedural Lullaby Engine (gentle celesta, music box, and soft synth pads).
 */

export interface VoicePersona {
  id: string; // 'Kore' | 'Charon' | 'Puck' | 'Zephyr'
  name: string;
  roleTitle: string;
  description: string;
  avatar: string;
  tag: string;
}

export const VOICE_PERSONAS: VoicePersona[] = [
  {
    id: 'Kore',
    name: 'Алёнушка',
    roleTitle: 'Ласковая Мама-Сказительница',
    description: 'Мягкий, тёплый, певучий голос с живыми эмоциями и материнской нежностью',
    avatar: '🌸',
    tag: 'Идеально на ночь',
  },
  {
    id: 'Charon',
    name: 'Мудрый Дедушка',
    roleTitle: 'Добрый Сказочник',
    description: 'Бархатистый, глубокий, уютный тембр с неторопливыми мудрыми интонациями',
    avatar: '🦉',
    tag: 'Уют у камина',
  },
  {
    id: 'Puck',
    name: 'Лисёнок Тим',
    roleTitle: 'Озорной Друг',
    description: 'Звонкий, искренний, весёлый голос с радостным блеском и любопытством',
    avatar: '🦊',
    tag: 'Для приключений',
  },
  {
    id: 'Zephyr',
    name: 'Звёздная Фея',
    roleTitle: 'Убаюкивающий Шёпот',
    description: 'Невероятно тихий, воздушный, медитативный голос для быстрого сладкого сна',
    avatar: '✨',
    tag: 'Глубокий сон',
  },
];

class AudioEngine {
  private audioCtx: AudioContext | null = null;
  private lullabyGain: GainNode | null = null;
  private isLullabyPlaying: boolean = false;
  private lullabyTimerId: number | null = null;
  private lullabyNotes: number[] = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25]; // C pentatonic

  // AI Audio Playback
  private activeAudioPlayer: HTMLAudioElement | null = null;
  private audioCache = new Map<string, string>(); // key: `${text}_${voice}` -> base64
  private currentVoiceId: string = 'Kore';
  private currentMode: 'neural_ai' | 'web_speech' = 'neural_ai';

  // Web Speech Fallback State
  private currentUtteranceQueue: SpeechSynthesisUtterance[] = [];
  private isSpeakingWebSpeech: boolean = false;
  private currentSentenceIndex: number = 0;

  constructor() {
    // Pre-warm voices list
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        // Voices loaded
      };
    }
  }

  private initAudioContext() {
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // --- LULLABY ENGINE ---
  public startLullaby(volume: number = 0.12) {
    this.initAudioContext();
    if (!this.audioCtx) return;
    if (this.isLullabyPlaying) return;

    this.isLullabyPlaying = true;
    this.lullabyGain = this.audioCtx.createGain();
    this.lullabyGain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
    this.lullabyGain.connect(this.audioCtx.destination);

    this.scheduleNextLullabyNote();
  }

  public setLullabyVolume(vol: number) {
    if (this.lullabyGain && this.audioCtx) {
      this.lullabyGain.gain.linearRampToValueAtTime(vol, this.audioCtx.currentTime + 0.5);
    }
  }

  public stopLullaby() {
    this.isLullabyPlaying = false;
    if (this.lullabyTimerId) {
      window.clearTimeout(this.lullabyTimerId);
      this.lullabyTimerId = null;
    }
    if (this.lullabyGain && this.audioCtx) {
      this.lullabyGain.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.8);
      setTimeout(() => {
        this.lullabyGain?.disconnect();
        this.lullabyGain = null;
      }, 900);
    }
  }

  public isLullabyActive(): boolean {
    return this.isLullabyPlaying;
  }

  private scheduleNextLullabyNote() {
    if (!this.isLullabyPlaying || !this.audioCtx || !this.lullabyGain) return;

    const freq = this.lullabyNotes[Math.floor(Math.random() * this.lullabyNotes.length)];
    const now = this.audioCtx.currentTime;

    const osc = this.audioCtx.createOscillator();
    const noteGain = this.audioCtx.createGain();
    const filter = this.audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + 2.5);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.35, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.lullabyGain);

    osc.start(now);
    osc.stop(now + 3.2);

    if (Math.random() > 0.6) {
      const padOsc = this.audioCtx.createOscillator();
      const padGain = this.audioCtx.createGain();
      padOsc.type = 'triangle';
      padOsc.frequency.setValueAtTime(freq / 2, now);
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.08, now + 1.0);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

      padOsc.connect(padGain);
      padGain.connect(this.lullabyGain);
      padOsc.start(now);
      padOsc.stop(now + 4.6);
    }

    const nextInterval = 1400 + Math.random() * 1600;
    this.lullabyTimerId = window.setTimeout(() => {
      this.scheduleNextLullabyNote();
    }, nextInterval);
  }

  // --- SOUND EFFECTS ---
  public playMagicChime() {
    this.initAudioContext();
    if (!this.audioCtx) return;
    const now = this.audioCtx.currentTime;
    const chords = [523.25, 659.25, 783.99, 1046.50, 1318.51];

    chords.forEach((freq, idx) => {
      const osc = this.audioCtx!.createOscillator();
      const gain = this.audioCtx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.2);

      osc.connect(gain);
      gain.connect(this.audioCtx!.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 1.3);
    });
  }

  public playPageTurn() {
    this.initAudioContext();
    if (!this.audioCtx) return;
    const now = this.audioCtx.currentTime;

    const bufferSize = this.audioCtx.sampleRate * 0.25;
    const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = this.audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(400, now + 0.25);
    filter.Q.value = 1.8;

    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioCtx.destination);

    noise.start(now);
  }

  // --- VOICE SELECTION ---
  public setVoice(voiceId: string) {
    this.currentVoiceId = voiceId;
  }

  public getVoice(): string {
    return this.currentVoiceId;
  }

  public getCurrentMode(): 'neural_ai' | 'web_speech' {
    return this.currentMode;
  }

  // --- UNIFIED HIGH-QUALITY STORYTELLING AUDIO ---
  public async playStoryNarration({
    text,
    voiceId = this.currentVoiceId,
    rate = 1.0,
    onProgress,
    onSentence,
    onEnd,
    onError,
  }: {
    text: string;
    voiceId?: string;
    rate?: number;
    onProgress?: (progress0to1: number, currentTime: number, duration: number) => void;
    onSentence?: (sentence: string, sentenceIndex: number) => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
  }): Promise<{ isAiVoice: boolean }> {
    this.stopSpeech();
    this.currentVoiceId = voiceId;

    const cacheKey = `${text.slice(0, 100)}_${voiceId}`;
    let base64Audio = this.audioCache.get(cacheKey);

    // Step 1: Try Gemini Neural Studio Voice
    if (!base64Audio) {
      try {
        const response = await fetch('/api/story/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, voice: voiceId }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.audioBase64 && !data.useWebSpeechFallback) {
            base64Audio = data.audioBase64 as string;
            this.audioCache.set(cacheKey, base64Audio);
          }
        }
      } catch (e) {
        console.warn('Neural TTS request failed, falling back to expressive Web Speech:', e);
      }
    }

    // If Neural AI Audio is ready:
    if (base64Audio) {
      this.currentMode = 'neural_ai';
      const audioUrl = `data:audio/wav;base64,${base64Audio}`;
      const audio = new Audio(audioUrl);
      this.activeAudioPlayer = audio;
      audio.playbackRate = rate;

      // Split text into approximate sentences for karaoke display
      const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

      audio.ontimeupdate = () => {
        if (audio.duration && !isNaN(audio.duration)) {
          const progress = audio.currentTime / audio.duration;
          onProgress?.(progress, audio.currentTime, audio.duration);

          // Estimate current sentence based on audio progress
          const sentenceIdx = Math.min(
            sentences.length - 1,
            Math.floor(progress * sentences.length)
          );
          onSentence?.(sentences[sentenceIdx].trim(), sentenceIdx);
        }
      };

      audio.onended = () => {
        this.activeAudioPlayer = null;
        onEnd?.();
      };

      audio.onerror = (e) => {
        this.activeAudioPlayer = null;
        console.warn('Audio playback error, falling back to Web Speech:', e);
        // Fallback to Expressive Web Speech
        this.playExpressiveWebSpeech({ text, voiceId, rate, onSentence, onEnd, onError });
      };

      audio.play().catch((e) => {
        console.warn('Audio play auto-policy warning:', e);
        this.playExpressiveWebSpeech({ text, voiceId, rate, onSentence, onEnd, onError });
      });

      return { isAiVoice: true };
    }

    // Step 2: Fallback to Expressive Web Speech Synthesizer
    this.currentMode = 'web_speech';
    this.playExpressiveWebSpeech({ text, voiceId, rate, onSentence, onEnd, onError });
    return { isAiVoice: false };
  }

  // --- EXPRESSIVE WEB SPEECH FALLBACK ---
  // Modulates pitch, pacing, and dialogue inflection dynamically between sentences
  private playExpressiveWebSpeech({
    text,
    voiceId = 'Kore',
    rate = 0.9,
    onSentence,
    onEnd,
    onError,
  }: {
    text: string;
    voiceId?: string;
    rate?: number;
    onSentence?: (sentence: string, index: number) => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
  }) {
    if (!('speechSynthesis' in window)) {
      onError?.(new Error('Speech Synthesis not supported'));
      return;
    }

    window.speechSynthesis.cancel();
    this.isSpeakingWebSpeech = true;

    // Detect highest-fidelity Russian voices
    const voices = window.speechSynthesis.getVoices();
    const ruVoices = voices.filter((v) => v.lang.startsWith('ru') || v.lang.includes('RU'));

    // Prioritize natural / online voices
    const isMaleRequested = voiceId === 'Charon' || voiceId === 'Fenrir';
    const naturalVoice =
      ruVoices.find((v) => {
        const name = v.name.toLowerCase();
        if (isMaleRequested) {
          return (
            name.includes('dmitry') ||
            name.includes('yuri') ||
            name.includes('male') ||
            name.includes('aleksandr')
          );
        } else {
          return (
            name.includes('svetlana') ||
            name.includes('natural') ||
            name.includes('online') ||
            name.includes('google') ||
            name.includes('milena') ||
            name.includes('tatyana')
          );
        }
      }) ||
      ruVoices.find((v) => v.name.includes('Google') || v.name.includes('Natural')) ||
      ruVoices[0];

    // Split text into expressive sentence units (with quotation & exclamation detection)
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    let currentIndex = 0;

    const playNextSentence = () => {
      if (!this.isSpeakingWebSpeech || currentIndex >= sentences.length) {
        this.isSpeakingWebSpeech = false;
        onEnd?.();
        return;
      }

      const sentence = sentences[currentIndex].trim();
      onSentence?.(sentence, currentIndex);

      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = 'ru-RU';
      if (naturalVoice) utterance.voice = naturalVoice;

      // Dynamic Emotion & Dialogue Intonation:
      const isDialogue = sentence.startsWith('—') || sentence.startsWith('"') || sentence.startsWith('«');
      const isQuestion = sentence.endsWith('?');
      const isExclamation = sentence.endsWith('!');

      let sentenceRate = rate;
      let sentencePitch = isMaleRequested ? 0.9 : 1.05;

      if (isDialogue) {
        // Dialogues: livelier pitch, warm storytelling cadence
        sentencePitch += 0.15;
        sentenceRate = rate * 0.95;
      } else if (isQuestion) {
        // Question: rising inflection
        sentencePitch += 0.12;
      } else if (isExclamation) {
        // Exclamation: joyful emphasis
        sentencePitch += 0.1;
        sentenceRate = rate * 1.05;
      }

      // Bedtime calming for last sentences
      if (currentIndex === sentences.length - 1) {
        sentenceRate = rate * 0.88;
        sentencePitch = Math.max(0.85, sentencePitch - 0.08);
      }

      utterance.rate = sentenceRate;
      utterance.pitch = sentencePitch;

      utterance.onend = () => {
        currentIndex++;
        // Natural gentle breath pause between sentences
        setTimeout(playNextSentence, isDialogue ? 250 : 350);
      };

      utterance.onerror = (e) => {
        console.warn('Utterance error:', e);
        currentIndex++;
        setTimeout(playNextSentence, 200);
      };

      window.speechSynthesis.speak(utterance);
    };

    playNextSentence();
  }

  // Legacy method signature maintained for backwards compatibility
  public speakRussianText(options: {
    text: string;
    rate?: number;
    pitch?: number;
    onWord?: (charIndex: number, wordLength?: number) => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
  }) {
    this.playStoryNarration({
      text: options.text,
      rate: options.rate || 1.0,
      onEnd: options.onEnd,
      onError: options.onError,
    });
    return true;
  }

  public pauseSpeech() {
    if (this.activeAudioPlayer && !this.activeAudioPlayer.paused) {
      this.activeAudioPlayer.pause();
    }
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
  }

  public resumeSpeech() {
    if (this.activeAudioPlayer && this.activeAudioPlayer.paused) {
      this.activeAudioPlayer.play();
    }
    if ('speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  public stopSpeech() {
    this.isSpeakingWebSpeech = false;
    if (this.activeAudioPlayer) {
      this.activeAudioPlayer.pause();
      this.activeAudioPlayer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isSpeaking(): boolean {
    if (this.activeAudioPlayer && !this.activeAudioPlayer.paused) {
      return true;
    }
    if ('speechSynthesis' in window) {
      return window.speechSynthesis.speaking && !window.speechSynthesis.paused;
    }
    return false;
  }
}

export const audioEngine = new AudioEngine();
