import { Story, StoryCreationParams } from '../types/story';

export const geminiService = {
  async generateStory(params: StoryCreationParams): Promise<{ story: Story; isAiGenerated: boolean; notice?: string }> {
    try {
      const response = await fetch('/api/story/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      return await response.json();
    } catch (err: any) {
      console.warn('API fetch failed, generating client fallback:', err);
      // Client-side emergency fallback
      const fallbackStory: Story = {
        id: 'story-' + Date.now(),
        title: `${params.childName} и Путешествие к Северному Сиянию`,
        synopsis: `Добрая сказка о том, как ${params.childName} вместе с ${params.favoriteToy} открыли секрет смелости и дружбы.`,
        moralLesson: params.moral,
        readingTime: '4 мин',
        childName: params.childName,
        childAge: params.childAge,
        gender: params.gender,
        theme: params.theme,
        moral: params.moral,
        characterTrait: params.characterTrait,
        favoriteToy: params.favoriteToy,
        artStyle: params.artStyle,
        createdAt: new Date().toISOString().split('T')[0],
        chapters: [
          {
            chapterNumber: 1,
            title: 'Звёзды за окном',
            text: `В тихий вечер маленькому ${params.childName}у совсем не хотелось спать. В руке он держал свой верный талисман — ${params.favoriteToy}. Вдруг по подоконнику пробежал солнечный зайчик лунного света, закружился и превратился в крошечного пушистого зверька с крылышками. «Здравствуй, ${params.childName}! Настало время волшебства», — прозвенел его голосок.`,
            dialogueHighlight: `— ${params.favoriteToy}, смотри, чудеса начинаются!`,
            illustrationPrompt: `A cozy boy or girl bedroom with glowing moonlight sparkles, hugging a plush toy, Pixar 3D style`,
            sceneTheme: 'bedroom',
          },
          {
            chapterNumber: 2,
            title: 'Дорога из звёздной пыли',
            text: `Они вылетели в открытое окно прямо в мягкую синеву вечернего неба. Вокруг проплывали облака, похожие на сахарную вату, и добрые улыбающиеся созвездия. ${params.childName} почувствовал, как сердце наполняется теплом и радостью. «Смотри, — сказал проводник, — здесь нет ничего пугающего, только тишина и добрый покой».`,
            dialogueHighlight: '— Небо такое тёплое и ласковое, совсем как мамины объятия!',
            illustrationPrompt: 'Flying on a cloud boat through pastel starry sky with constellations, Pixar 3D style',
            sceneTheme: 'cosmic',
          },
          {
            chapterNumber: 3,
            title: 'Самый сладкий сон',
            text: `Когда путешествие подошло к концу, звёздный ветерок бережно вернул ${params.childName}а в его мягкую кроватку. Одеяло снова укутало ножки. ${params.childName} крепко обнял ${params.favoriteToy}, сладко вздохнул и закрыл глазки, зная, что впереди его ждут только самые светлые и радостные сны.`,
            dialogueHighlight: '— Спокойной ночи, весь мир. Завтра будет замечательный день...',
            illustrationPrompt: 'Child sleeping warmly and happily in bed with teddy bear under starry galaxy projection light',
            sceneTheme: 'bedroom',
          },
        ],
        sleepLullabyEnding: `Спи сладко, дорогой ${params.childName}. Звёзды берегут твои сны до самого утра.`,
      };

      return {
        story: fallbackStory,
        isAiGenerated: false,
        notice: 'Сказка сгенерирована с помощью резервного сказочного движка.',
      };
    }
  },

  async synthesizeAudio(text: string, voice: string = 'Kore'): Promise<{ audioBase64?: string; useWebSpeechFallback: boolean }> {
    try {
      const response = await fetch('/api/story/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice }),
      });
      if (!response.ok) {
        return { useWebSpeechFallback: true };
      }
      return await response.json();
    } catch {
      return { useWebSpeechFallback: true };
    }
  },

  async fetchCommunityStories(): Promise<Story[]> {
    try {
      const res = await fetch('/api/community/stories');
      if (res.ok) {
        const data = await res.json();
        return data.stories || [];
      }
    } catch (e) {
      console.warn('Failed to load community stories', e);
    }
    return [];
  },

  async shareStoryToCommunity(story: Story, authorName: string, authorCity: string): Promise<boolean> {
    try {
      const res = await fetch('/api/community/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ story, authorName, authorCity }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async likeStory(storyId: string): Promise<number | null> {
    try {
      const res = await fetch('/api/community/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storyId }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.likesCount;
      }
    } catch (e) {
      console.warn('Failed to like story', e);
    }
    return null;
  },
};
