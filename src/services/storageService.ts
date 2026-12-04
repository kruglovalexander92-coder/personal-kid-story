import { ChildProfile, Story } from '../types/story';

const CHILDREN_KEY = 'kidsstory_children_profiles_v1';
const STORIES_KEY = 'kidsstory_saved_stories_v1';
const CURRENT_CHILD_KEY = 'kidsstory_active_child_id';

const DEFAULT_CHILDREN: ChildProfile[] = [
  {
    id: 'child-1',
    name: 'Артём',
    age: 5,
    gender: 'boy',
    avatar: '🦊',
    favoriteToy: 'Плюшевый мишка Космо',
    characterTrait: 'Любознательный исследователь',
    favoriteThemes: ['Космос', 'Волшебный лес', 'Динозавры'],
    totalStoriesRead: 7,
    totalMinutesRead: 32,
    badges: [
      {
        id: 'b-1',
        title: 'Первое путешествие',
        description: 'Прочитал свою самую первую персонализированную сказку',
        iconName: 'Sparkles',
        unlocked: true,
        unlockedDate: '2026-10-18',
      },
      {
        id: 'b-2',
        title: 'Храброе сердце',
        description: 'Победил страх темноты вместе со звёздным лисёнком',
        iconName: 'Shield',
        unlocked: true,
        unlockedDate: '2026-10-21',
      },
      {
        id: 'b-3',
        title: 'Книжный знаток',
        description: 'Прочитал 5 волшебных сказок перед сном',
        iconName: 'BookOpen',
        unlocked: true,
        unlockedDate: '2026-10-23',
      },
      {
        id: 'b-4',
        title: 'Мастер порядка',
        description: 'Помог игрушкам найти свои уютные домики',
        iconName: 'Heart',
        unlocked: false,
      },
      {
        id: 'b-5',
        title: 'Кинозвезда сказок',
        description: 'Посмотрел анимированную видеоисторию',
        iconName: 'Film',
        unlocked: true,
        unlockedDate: '2026-10-22',
      },
    ],
  },
  {
    id: 'child-2',
    name: 'Алиса',
    age: 4,
    gender: 'girl',
    avatar: '🐰',
    favoriteToy: 'Зайка в мятном платьице',
    characterTrait: 'Добрая фантазёрка',
    favoriteThemes: ['Замок принцесс', 'Королевство игрушек', 'Подводный мир'],
    totalStoriesRead: 4,
    totalMinutesRead: 18,
    badges: [
      {
        id: 'b-1',
        title: 'Первое путешествие',
        description: 'Прочитала свою самую первую персонализированную сказку',
        iconName: 'Sparkles',
        unlocked: true,
        unlockedDate: '2026-10-22',
      },
      {
        id: 'b-4',
        title: 'Мастер порядка',
        description: 'Помогла игрушкам найти свои уютные домики',
        iconName: 'Heart',
        unlocked: true,
        unlockedDate: '2026-10-23',
      },
      {
        id: 'b-2',
        title: 'Храброе сердце',
        description: 'Смело встретила новых сказочных друзей',
        iconName: 'Shield',
        unlocked: false,
      },
    ],
  },
];

export const storageService = {
  // Children
  getChildren(): ChildProfile[] {
    try {
      const data = localStorage.getItem(CHILDREN_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to load children from localStorage', e);
    }
    this.saveChildren(DEFAULT_CHILDREN);
    return DEFAULT_CHILDREN;
  },

  saveChildren(children: ChildProfile[]) {
    try {
      localStorage.setItem(CHILDREN_KEY, JSON.stringify(children));
    } catch (e) {
      console.warn('Failed to save children', e);
    }
  },

  getActiveChildId(): string {
    const stored = localStorage.getItem(CURRENT_CHILD_KEY);
    if (stored) return stored;
    const children = this.getChildren();
    return children[0]?.id || 'child-1';
  },

  setActiveChildId(id: string) {
    localStorage.setItem(CURRENT_CHILD_KEY, id);
  },

  getActiveChild(): ChildProfile {
    const id = this.getActiveChildId();
    const children = this.getChildren();
    return children.find(c => c.id === id) || children[0];
  },

  addChild(profile: Omit<ChildProfile, 'id' | 'totalStoriesRead' | 'totalMinutesRead' | 'badges'>): ChildProfile {
    const children = this.getChildren();
    const newChild: ChildProfile = {
      ...profile,
      id: 'child-' + Date.now(),
      totalStoriesRead: 0,
      totalMinutesRead: 0,
      badges: [
        {
          id: 'b-1',
          title: 'Первое путешествие',
          description: 'Прочитал свою самую первую персонализированную сказку',
          iconName: 'Sparkles',
          unlocked: false,
        },
        {
          id: 'b-2',
          title: 'Храброе сердце',
          description: 'Победил свои страхи и обрёл веру в себя',
          iconName: 'Shield',
          unlocked: false,
        },
        {
          id: 'b-3',
          title: 'Книжный знаток',
          description: 'Прочитал 5 волшебных сказок перед сном',
          iconName: 'BookOpen',
          unlocked: false,
        },
      ],
    };
    children.push(newChild);
    this.saveChildren(children);
    this.setActiveChildId(newChild.id);
    return newChild;
  },

  updateChild(updated: ChildProfile) {
    const children = this.getChildren().map(c => c.id === updated.id ? updated : c);
    this.saveChildren(children);
  },

  recordStoryRead(childId: string, minutes: number = 4) {
    const children = this.getChildren();
    const child = children.find(c => c.id === childId);
    if (child) {
      child.totalStoriesRead = (child.totalStoriesRead || 0) + 1;
      child.totalMinutesRead = (child.totalMinutesRead || 0) + minutes;

      // Unlock badges
      const b1 = child.badges.find(b => b.id === 'b-1');
      if (b1 && !b1.unlocked) {
        b1.unlocked = true;
        b1.unlockedDate = new Date().toISOString().split('T')[0];
      }

      if (child.totalStoriesRead >= 5) {
        const b3 = child.badges.find(b => b.id === 'b-3');
        if (b3 && !b3.unlocked) {
          b3.unlocked = true;
          b3.unlockedDate = new Date().toISOString().split('T')[0];
        }
      }

      this.saveChildren(children);
    }
  },

  // Stories
  getSavedStories(): Story[] {
    try {
      const data = localStorage.getItem(STORIES_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to load stories', e);
    }
    return [];
  },

  saveStory(story: Story) {
    const stories = this.getSavedStories();
    const existingIndex = stories.findIndex(s => s.id === story.id);
    if (existingIndex >= 0) {
      stories[existingIndex] = story;
    } else {
      stories.unshift(story);
    }
    try {
      localStorage.setItem(STORIES_KEY, JSON.stringify(stories));
    } catch (e) {
      console.warn('Failed to save story to localStorage', e);
    }
  },

  deleteStory(storyId: string) {
    const stories = this.getSavedStories().filter(s => s.id !== storyId);
    try {
      localStorage.setItem(STORIES_KEY, JSON.stringify(stories));
    } catch (e) {
      console.warn('Failed to delete story', e);
    }
  },
};
