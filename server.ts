import http from 'http';
import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// Initial Gemini Client
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// In-memory community database for shared stories
const communityStories: any[] = [
  {
    id: 'demo-1',
    title: 'Артём и Хранитель Звёздного Леса',
    childName: 'Артём',
    childAge: 5,
    gender: 'boy',
    theme: 'Космическое приключение и волшебный лес',
    moral: 'Преодоление страха темноты и вера в свои силы',
    characterTrait: 'Любознательный и добрый',
    favoriteToy: 'Плюшевый мишка Космо',
    artStyle: '3D Pixar / Disney',
    readingTime: '4 мин',
    likesCount: 142,
    authorName: 'Мама Елена',
    authorCity: 'Санкт-Петербург',
    createdAt: '2026-10-20',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    synopsis: 'История о том, как маленький мальчик Артём узнал, что темнота — это всего лишь уютное покрывало для ярких звёзд.',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Шёпот звёзд за окном',
        text: 'Каждый вечер, когда солнышко укладывалось спать за верхушки сосен, в комнате пятилетнего Артёма сгущались тени. Артём крепко прижимал к себе плюшевого мишку Космо и прятался под одеялом. Но однажды в окно постучала крошечная золотая искорка. Она закружилась в воздухе и тихо прошептала: «Артём, не бойся. В ночном небе зажглась твоя личная звезда!»',
        dialogueHighlight: '— Мы с мишкой Космо не боимся, мы просто охраняем кровать!',
        illustrationPrompt: 'A warm cozy boy bedroom at twilight, cute 5-year-old boy in pajamas hugging teddy bear, magical glowing golden starlight floating through window, Pixar 3D animated style, warm cozy lighting',
        sceneTheme: 'twilight'
      },
      {
        chapterNumber: 2,
        title: 'Корабль из лунного света',
        text: 'Искорка превратилась в маленького крылатого лисёнка по имени Люмик. Люмик взмахнул пушистым хвостом, и мягкий ковёр превратился в палубу звёздного кораблика. Вместе они поднялись выше фонарей, выше крыш домов, прямо в хрустальную синеву ночи. Вокруг сияли созвездия, похожие на светящихся китов и добрых драконов.',
        dialogueHighlight: '— Смотри, Космо, ночь совсем не страшная — она светится тысячами улыбок!',
        illustrationPrompt: 'Magical flying boat gliding through a starry indigo galaxy, cute boy and glowing fox cub with plush bear at helm, bioluminescent nebula and gentle smiling constellations, vibrant Disney 3D style',
        sceneTheme: 'cosmic'
      },
      {
        chapterNumber: 3,
        title: 'Хранитель смелости',
        text: 'На самой высокой ветке Звёздного Дерева сидел мудрый Филин. Он протянул Артёму маленький светящийся кулон из застывшего лунного луча: «Смелость — это не отсутствие темноты, Артём. Смелость — это свет, который ты носишь в своём добром сердце». Мальчик надел кулон и почувствовал тёплое спокойствие.',
        dialogueHighlight: '— Теперь мой свет всегда со мной, даже с закрытыми глазами.',
        illustrationPrompt: 'Wise gentle giant owl on a gigantic glowing crystal tree handing a starlight pendant to brave smiling boy, magical fairy tale atmosphere, Pixar 3D animation, soft volumetric glow',
        sceneTheme: 'fantasy'
      },
      {
        chapterNumber: 4,
        title: 'Сладкие сны героя',
        text: 'Кораблик мягко опустился обратно в детскую. Одеяло снова было пушистым и тёплым. Артём сладко зевнул, положил мишку Космо рядом и закрыл глазки. Теперь ночь казалась ему самым уютным и добрым местом на земле, полным чудесных приключений.',
        dialogueHighlight: '— Спокойной ночи, звёздочки. Завтра нас ждут новые чудеса...',
        illustrationPrompt: 'Little boy peacefully falling asleep in cozy bed with soft starry nightlight and teddy bear, dreamy smile, magical peaceful bedroom, pastel Disney 3D style',
        sceneTheme: 'bedroom'
      }
    ],
    moralLesson: 'Темнота хранит в себе самые прекрасные сны и волшебные звёзды, а настоящая смелость живёт внутри каждого ребёнка.',
    sleepLullabyEnding: 'Спи крепко, маленький герой. Пусть ночь подарит тебе самые добрые сказки.'
  },
  {
    id: 'demo-2',
    title: 'Алиса и Королевство потерянных игрушек',
    childName: 'Алиса',
    childAge: 4,
    gender: 'girl',
    theme: 'Волшебная страна игрушек',
    moral: 'Забота о своих вещах, любовь и порядок в комнате',
    characterTrait: 'Творческая и озорная',
    favoriteToy: 'Зайка в мятном платьице',
    artStyle: 'Нежная акварель / Сказка',
    readingTime: '3.5 мин',
    likesCount: 98,
    authorName: 'Папа Сергей',
    authorCity: 'Москва',
    createdAt: '2026-10-22',
    coverImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
    synopsis: 'Увлекательная сказка о том, куда убегают игрушки, когда о них забывают, и как девочка Алиса научилась быть их лучшим другом.',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Куда исчезла Зайка?',
        text: 'В комнате маленькой Алисы всегда царило весёлое творчество: карандаши лежали на ковре, кубики под стулом, а любимая Зайка в мятном платье куда-то запропастилась. Алиса заглянула под кровать и вдруг увидела маленькую дверцу из лавандового дерева с медной ручкой.',
        dialogueHighlight: '— Ой! Неужели под моей кроватью прячется целый замок?',
        illustrationPrompt: 'Delicate watercolor painting, sweet 4-year-old girl with curly hair discovering a tiny ornate lavender door hidden under wooden bed, soft pastel shades, cozy children book illustration',
        sceneTheme: 'bedroom'
      },
      {
        chapterNumber: 2,
        title: 'Город Полосатых Носков и Забытых Кукол',
        text: 'Дверца со скрипом отворилась, и Алиса очутилась на улице из гладких карамельных кубиков. Вокруг гуляли игрушки: заводной паровозик смазывал колёсики, а Зайка сидела на скамейке и грустно пила чай из напёрстка. «Нам здесь хорошо, но мы скучаем по объятиям Алисы», — вздохнула Зайка.',
        dialogueHighlight: '— Заинька, прости меня! Я просто заигралась и забыла положить тебя на подушку!',
        illustrationPrompt: 'Charming watercolor storybook illustration of a whimsical toy village, plush bunny in mint dress having tea on a wooden bench, soft muted colors, dreamy children book art',
        sceneTheme: 'fantasy'
      },
      {
        chapterNumber: 3,
        title: 'Большой парад порядка',
        text: 'Алиса поняла, что каждая игрушка хочет иметь свой уютный домик. Взявшись за руки с Зайкой, она вернулась в комнату. Теперь наведение порядка стало не скучной обязанностью, а волшебной игрой: машинки поехали в гараж-коробку, фломастеры устроились в стаканчике, а Зайка заняла самое почётное место на мягкой подушке.',
        dialogueHighlight: '— Каждая игрушка заслужила свой домик и поцелуй на ночь!',
        illustrationPrompt: 'Little girl cheerfully arranging colorful toys on tidy wooden shelves, hugging toy bunny, sunlight pouring through window, heartwarming watercolor art',
        sceneTheme: 'cozy'
      }
    ],
    moralLesson: 'Вещи и любимые игрушки радуют нас, когда мы относимся к ним с заботой и бережливостью.',
    sleepLullabyEnding: 'Закрывай глазки, маленькая волшебница. Твои игрушки сладко спят и охраняют твои сны.'
  }
];

// Generate Story Endpoint
app.post('/api/story/generate', async (req, res) => {
  try {
    const {
      childName = 'Малыш',
      childAge = 5,
      gender = 'boy',
      theme = 'Волшебный лес и добрые драконы',
      moral = 'Дружба, взаимовыручка и смелость',
      characterTrait = 'Любознательный и чуткий',
      favoriteToy = 'Любимая мягкая игрушка',
      artStyle = '3D Pixar / Disney',
      length = 'standard', // quick, standard, grand
      language = 'ru',
    } = req.body;

    const chaptersCount = length === 'quick' ? 3 : length === 'grand' ? 5 : 4;

    if (!ai) {
      // Fallback generator if API key is not configured
      const fallbackStory = generateFallbackStory({
        childName,
        childAge,
        gender,
        theme,
        moral,
        characterTrait,
        favoriteToy,
        artStyle,
        chaptersCount,
      });
      return res.json({ story: fallbackStory, isAiGenerated: false });
    }

    const prompt = `Ты — выдающийся детский писатель-сказкотерапевт.
Создай глубокую, захватывающую, теплую и персонализированную сказку на русском языке для ребенка.

Параметры ребенка:
- Имя: ${childName}
- Возраст: ${childAge} лет
- Пол: ${gender === 'boy' ? 'мальчик' : 'девочка'}
- Характер / суперсила: ${characterTrait}
- Любимая игрушка или друг: ${favoriteToy}

Параметры сказки:
- Тема и мир: ${theme}
- Воспитательный / терапевтический эффект: ${moral}
- Стиль визуализации иллюстраций: ${artStyle}
- Количество глав: ${chaptersCount}

Требования к тексту:
1. Ребенок ${childName} — центральный главный герой, проявляющий находчивость и доброту.
2. Язык должен быть богатым, певучим, эмоциональным и адаптированным под возраст ${childAge} лет.
3. Каждая глава должна содержать яркое действие, диалог и запоминающуюся ключевую фразу.
4. В конце сказки ребенок легко и спокойно настраивается на глубокий, сладкий сон или ощущение победы и уверенности.
5. Для каждой главы составь детализированный промпт для иллюстрации на английском языке в стиле "${artStyle}".

Ответь строго в формате JSON по схеме:
{
  "title": "Название сказки",
  "synopsis": "Краткое душевное описание (2-3 предложения) для обложки",
  "moralLesson": "Терапевтический вывод и мораль сказки",
  "readingTime": "Примерное время чтения (например, '4 мин')",
  "chapters": [
    {
      "chapterNumber": 1,
      "title": "Название главы",
      "text": "Полный текст главы (3-5 выразительных абзацев)...",
      "dialogueHighlight": "Цитата или яркая реплика героя из этой главы",
      "illustrationPrompt": "Detailed English image generation prompt matching ${artStyle}",
      "sceneTheme": "Одно из: 'bedroom', 'cosmic', 'fantasy', 'forest', 'cozy', 'underwater', 'adventure'"
    }
  ],
  "sleepLullabyEnding": "Успокаивающая фраза-пожелание перед сном для мамы/папы"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Ты — профессиональный детский сказкотерапевт. Всегда возвращай валидный JSON строго по указанной структуре.',
        responseMimeType: 'application/json',
        temperature: 0.85,
      },
    });

    const text = response.text || '';
    let parsedStory: any;
    try {
      parsedStory = JSON.parse(text);
    } catch {
      // In case of markdown formatting
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      parsedStory = JSON.parse(cleanJson);
    }

    const storyId = 'story-' + Date.now();
    const finalStory = {
      id: storyId,
      ...parsedStory,
      childName,
      childAge,
      gender,
      theme,
      moral,
      characterTrait,
      favoriteToy,
      artStyle,
      createdAt: new Date().toISOString().split('T')[0],
      likesCount: 1,
    };

    return res.json({ story: finalStory, isAiGenerated: true });
  } catch (error: any) {
    console.error('Gemini Story Generation Error:', error);
    // Fallback gracefully so parent never sees an error
    const fallback = generateFallbackStory(req.body);
    return res.json({
      story: fallback,
      isAiGenerated: false,
      notice: 'Создано с помощью встроенного волшебного шаблона (API временно офлайн).'
    });
  }
});

// Helper to concatenate multiple WAV buffers (stripping 44-byte RIFF header from subsequent chunks)
function concatenateWavBuffers(buffers: Buffer[]): Buffer {
  if (buffers.length === 0) return Buffer.alloc(0);
  if (buffers.length === 1) return buffers[0];

  const header = Buffer.from(buffers[0].subarray(0, 44));
  const dataChunks: Buffer[] = [buffers[0].subarray(44)];

  for (let i = 1; i < buffers.length; i++) {
    if (buffers[i].length > 44) {
      dataChunks.push(buffers[i].subarray(44));
    }
  }

  const totalDataSize = dataChunks.reduce((acc, c) => acc + c.length, 0);
  const totalFileSize = 36 + totalDataSize;

  header.writeUInt32LE(totalFileSize, 4);
  header.writeUInt32LE(totalDataSize, 40);

  return Buffer.concat([header, ...dataChunks]);
}

// Voice Acting Prompt Map for Gemini TTS
const VOICE_ACTING_PROMPTS: Record<string, string> = {
  Kore: 'Act as a warm, theatrical, affectionate Russian fairy tale storyteller for bedtime. Speak in Russian with rich emotional nuance, gentle maternal intonations, expressive pauses between thoughts, playful whispers for secrets, and cozy soothing warmth.',
  Charon: 'Act as a wise, deep, comforting, grandfatherly storyteller in Russian. Read with rich theatrical resonance, warm smiles, soft natural breath pauses, and enchanting bedtime cadence.',
  Puck: 'Act as a lively, cheerful, friendly young companion in Russian. Read with childlike wonder, expressive joyful energy, playful questions, and affectionate warmth.',
  Zephyr: 'Act as an ethereal, peaceful, calming celestial bedtime narrator in Russian. Speak in a gentle, warm, rhythmic, soothing bedtime cadence designed to calm the mind and guide into sweet sleep.',
  Fenrir: 'Act as a classic noble storyteller in Russian, reading a grand fairy tale with heartfelt theatrical emotion, deep expressive warmth, and soothing rhythm.'
};

// TTS Endpoint using gemini-3.8-flash-lite-tts
app.post('/api/story/tts', async (req, res) => {
  try {
    const { text, voice = 'Kore' } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text is required' });
    }

    if (!ai) {
      return res.json({ useWebSpeechFallback: true, reason: 'No API key configured' });
    }

    const voicePrompt = VOICE_ACTING_PROMPTS[voice] || VOICE_ACTING_PROMPTS['Kore'];
    const cleanText = text.trim();

    // Chunk text into segments if needed (around 600 characters per chunk, split by sentences)
    const MAX_CHUNK_LENGTH = 650;
    const textChunks: string[] = [];

    if (cleanText.length <= MAX_CHUNK_LENGTH) {
      textChunks.push(cleanText);
    } else {
      const sentences = cleanText.match(/[^.!?]+[.!?]+/g) || [cleanText];
      let currentChunk = '';
      for (const sentence of sentences) {
        if ((currentChunk + sentence).length > MAX_CHUNK_LENGTH && currentChunk.length > 0) {
          textChunks.push(currentChunk.trim());
          currentChunk = sentence;
        } else {
          currentChunk += ' ' + sentence;
        }
      }
      if (currentChunk.trim().length > 0) {
        textChunks.push(currentChunk.trim());
      }
    }

    const wavBuffers: Buffer[] = [];

    for (const chunk of textChunks) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: chunk,
                speechMetadata: {
                  style: voicePrompt,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        wavBuffers.push(Buffer.from(base64Audio, 'base64'));
      }
    }

    if (wavBuffers.length > 0) {
      const finalWavBuffer = concatenateWavBuffers(wavBuffers);
      const finalBase64 = finalWavBuffer.toString('base64');
      return res.json({
        audioBase64: finalBase64,
        voiceName: voice,
        useWebSpeechFallback: false
      });
    } else {
      return res.json({ useWebSpeechFallback: true });
    }
  } catch (err: any) {
    console.warn('Gemini TTS error (falling back to Web Speech API):', err.message);
    return res.json({ useWebSpeechFallback: true, error: err.message });
  }
});

// Community Stories List
app.get('/api/community/stories', (_req, res) => {
  res.json({ stories: communityStories });
});

// Share Story to Community
app.post('/api/community/share', (req, res) => {
  const { story, authorName = 'Любящий родитель', authorCity = 'Россия' } = req.body;
  if (!story || !story.title) {
    return res.status(400).json({ error: 'Valid story required' });
  }

  const existingIdx = communityStories.findIndex(s => s.id === story.id);
  const sharedStory = {
    ...story,
    id: story.id || 'community-' + Date.now(),
    authorName,
    authorCity,
    likesCount: (story.likesCount || 0) + 1,
    createdAt: new Date().toISOString().split('T')[0],
  };

  if (existingIdx >= 0) {
    communityStories[existingIdx] = sharedStory;
  } else {
    communityStories.unshift(sharedStory);
  }

  res.json({ success: true, story: sharedStory });
});

// Like Story
app.post('/api/community/like', (req, res) => {
  const { storyId } = req.body;
  const story = communityStories.find(s => s.id === storyId);
  if (story) {
    story.likesCount = (story.likesCount || 0) + 1;
    return res.json({ success: true, likesCount: story.likesCount });
  }
  res.status(404).json({ error: 'Story not found' });
});

// Helper for rich fallback story generation
function generateFallbackStory(params: any) {
  const childName = params.childName || 'Малыш';
  const childAge = params.childAge || 5;
  const toy = params.favoriteToy || 'Любимый плюшевый друг';
  const theme = params.theme || 'Волшебный лес';
  const moral = params.moral || 'Доброта и вера в себя';
  const artStyle = params.artStyle || '3D Pixar / Disney';

  return {
    id: 'story-' + Date.now(),
    title: `${childName} и Тайна Волшебного Острова`,
    synopsis: `Трогательная сказка о смелости и дружбе, в которой ${childName} и ${toy} отправляются в незабываемое путешествие и находят источник волшебства.`,
    moralLesson: moral,
    readingTime: '4 мин',
    childName,
    childAge,
    gender: params.gender || 'boy',
    theme,
    artStyle,
    favoriteToy: toy,
    characterTrait: params.characterTrait || 'Храбрый и добрый',
    createdAt: new Date().toISOString().split('T')[0],
    chapters: [
      {
        chapterNumber: 1,
        title: `Необычная находка ${childName}а`,
        text: `В одном уютном городе жил замечательный ребёнок по имени ${childName}. Больше всего на свете ${childName} любил фантазировать и играть со своим верным другом — ${toy}. Однажды вечером, когда за окном зажглись золотистые звёзды, на подоконнике приземлилась птица с перьями цвета северного сияния. В клюве она держала старинную карту, на которой мерцало имя: «${childName}».`,
        dialogueHighlight: `— ${toy}, ты готов к настоящему исследованию? Карта зовёт нас!`,
        illustrationPrompt: `A magical boy or girl holding a glowing treasure map beside their favorite toy, celestial northern lights bird on window sill, warm bedroom, ${artStyle}`,
        sceneTheme: 'bedroom'
      },
      {
        chapterNumber: 2,
        title: 'Шепчущий лес и тропинка огней',
        text: `Карта привела их к опушке Древнего Леса. Деревья здесь шелестели тихими колыбельными, а мох под ногами светился мягким бирюзовым светом. На пути дорогу преградил быстрый ручеёк. «Как же нам перебраться?» — забеспокоился ${toy}. Но ${childName} вспомнил свою суперсилу: доброе сердце и внимательность. Он заметил семейство добродушных выдр, строящих мостик из гладких камешков.`,
        dialogueHighlight: '— Если помогать друг другу, любая преграда превращается в весёлую игру!',
        illustrationPrompt: `Enchanted glowing fantasy forest at dusk with bioluminescent flowers and friendly otters building stepping stones, ${artStyle}`,
        sceneTheme: 'forest'
      },
      {
        chapterNumber: 3,
        title: 'Сердце Волшебной Горы',
        text: `Перебравшись через ручей, друзья подошли к Пещере Самоцветов. Там грустил маленький Дракончик по имени Искорка. Он боялся чихнуть, чтобы не погасить свой последний огонёк. ${childName} подошёл поближе, обнял малыша и поделился своим теплом: «Ты особенный, Искорка. Не бойся быть собой». Дракончик радостно вздохнул, и пещера озарилась тысячами разноцветных хрустальных искорок!`,
        dialogueHighlight: '— Доброе слово согревает лучше самого жаркого костра.',
        illustrationPrompt: `Cute small baby dragon glowing softly in a crystal gemstone cave surrounded by sparkling crystals, smiling child comforting it, ${artStyle}`,
        sceneTheme: 'fantasy'
      },
      {
        chapterNumber: 4,
        title: 'Возвращение в тёплую постель',
        text: `Поблагодарив ${childName}а, Искорка осыпал друзей мерцающей пыльцой крепкого сна. Ветер плавно подхватил их и вернул обратно в детскую. Одеяло ласково укрыло плечи. ${childName} крепко прижал к себе ${toy} и улыбнулся. Завтра будет новый прекрасный день, а сегодня настало время для самых чудесных снов.`,
        dialogueHighlight: '— Спокойной ночи, весь мир. Волшебство всегда рядом.',
        illustrationPrompt: `Peaceful bedtime bedroom, glowing nightlight, child sleeping warmly with plush toy, sweet dreams visualization, ${artStyle}`,
        sceneTheme: 'bedroom'
      }
    ],
    sleepLullabyEnding: `Сладких снов, дорогой ${childName}. Звёздочки за окном хранят твой покой до самого утра.`
  };
}

// Create HTTP server
const httpServer = http.createServer(app);

// Dev & Prod static serving
if (process.env.NODE_ENV !== 'production') {
  const { createServer } = await import('vite');
  const viteDevServer = await createServer({
    server: {
      middlewareMode: true,
      hmr: false, // HMR is disabled in AI Studio environment
    },
    appType: 'spa',
  });
  app.use(viteDevServer.middlewares);
} else {
  app.use(express.static(path.resolve(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
  });
}

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`KidsStory server is actively listening on http://0.0.0.0:${PORT}`);
});
