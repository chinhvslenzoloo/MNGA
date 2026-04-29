export interface Series {
  id: string;
  title: string;
  author: string;
  artist: string;
  type: 'manga' | 'manhwa' | 'manhua';
  status: 'ongoing' | 'completed' | 'hiatus';
  genres: string[];
  chapters: number;
  synopsis: string;
  coverUrl: string;
  rating: number;
  likes: number;
  views: number;
}

export interface Chapter {
  id: string;
  seriesId: string;
  number: number;
  title: string;
  pages: string[];
  uploadedAt: string;
}

const generatePages = (count: number) => {
  return Array.from({ length: count }, (_, i) => `https://placehold.co/800x1200/0a0a0a/f5f5f0?text=PAGE+${i + 1}`);
};

export const mockSeries: Series[] = [
  {
    id: 'vagabond',
    title: 'VAGABOND',
    author: 'Takehiko Inoue',
    artist: 'Takehiko Inoue',
    type: 'manga',
    status: 'hiatus',
    genres: ['Action', 'Drama', 'Historical', 'Martial Arts'],
    chapters: 327,
    synopsis: 'Growing up in late 16th-century Sengoku-era Japan, Shinmen Takezo is shunned by the local villagers as a devil child due to his wild and violent nature.',
    coverUrl: 'https://placehold.co/400x600/0a0a0a/f5f5f0?text=VAGABOND',
    rating: 4.9,
    likes: 12500,
    views: 1200000,
  },
  {
    id: 'solo-leveling',
    title: 'SOLO LEVELING',
    author: 'Chugong',
    artist: 'Dubu (Redice Studio)',
    type: 'manhwa',
    status: 'completed',
    genres: ['Action', 'Adventure', 'Fantasy'],
    chapters: 179,
    synopsis: 'In a world where hunters, humans who possess magical abilities, must battle deadly monsters to protect the human race from certain annihilation.',
    coverUrl: 'https://placehold.co/400x600/0a0a0a/f5f5f0?text=SOLO+LEVELING',
    rating: 4.8,
    likes: 45000,
    views: 5600000,
  },
  {
    id: 'berserk',
    title: 'BERSERK',
    author: 'Kentaro Miura',
    artist: 'Kentaro Miura',
    type: 'manga',
    status: 'ongoing',
    genres: ['Action', 'Adventure', 'Dark Fantasy', 'Horror'],
    chapters: 373,
    synopsis: 'Guts, a former mercenary now known as the "Black Swordsman," is out for revenge.',
    coverUrl: 'https://placehold.co/400x600/0a0a0a/f5f5f0?text=BERSERK',
    rating: 4.9,
    likes: 38000,
    views: 4200000,
  },
  {
    id: 'monster',
    title: 'MONSTER',
    author: 'Naoki Urasawa',
    artist: 'Naoki Urasawa',
    type: 'manga',
    status: 'completed',
    genres: ['Drama', 'Mystery', 'Psychological', 'Thriller'],
    chapters: 162,
    synopsis: 'Dr. Kenzo Tenma is a top-rated neurosurgeon working at Eisler Memorial Hospital in Dusseldorf.',
    coverUrl: 'https://placehold.co/400x600/0a0a0a/f5f5f0?text=MONSTER',
    rating: 4.7,
    likes: 9200,
    views: 1100000,
  }
];

export const mockChapters: Record<string, Chapter[]> = {
  'vagabond': [
    {
      id: 'v-c2',
      seriesId: 'vagabond',
      number: 2,
      title: 'The Great Samurai',
      pages: generatePages(5),
      uploadedAt: '2024-01-02',
    },
    {
      id: 'v-c1',
      seriesId: 'vagabond',
      number: 1,
      title: 'Shinmen Takezo',
      pages: generatePages(5),
      uploadedAt: '2024-01-01',
    }
  ],
  'solo-leveling': [
    {
      id: 'sl-c1',
      seriesId: 'solo-leveling',
      number: 1,
      title: 'The D-Rank Hunter',
      pages: generatePages(5),
      uploadedAt: '2024-01-01',
    }
  ],
  'berserk': [
    {
      id: 'b-c1',
      seriesId: 'berserk',
      number: 1,
      title: 'The Black Swordsman',
      pages: generatePages(5),
      uploadedAt: '2024-01-01',
    }
  ],
  'monster': [
    {
      id: 'm-c1',
      seriesId: 'monster',
      number: 1,
      title: 'Herr Doctor Tenma',
      pages: generatePages(5),
      uploadedAt: '2024-01-01',
    }
  ]
};

// Optimized Data Fetching
export const getSeriesById = (id: string) => {
  return mockSeries.find(s => s.id === id);
};

export const getChaptersBySeriesId = (seriesId: string) => {
  return mockChapters[seriesId] || [];
};

export const getPopularSeries = () => {
  return [...mockSeries].sort((a, b) => b.views - a.views);
};
