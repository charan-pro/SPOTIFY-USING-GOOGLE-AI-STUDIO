
import { Song, Playlist } from './types';

export const MOCK_SONGS: Song[] = [
  // --- ENGLISH ---
  {
    id: 'e1',
    title: 'Eternal Flame',
    artist: 'Luna Ray',
    album: 'Heart Strings',
    coverUrl: 'https://picsum.photos/seed/love1/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 245,
    genre: 'English Love'
  },
  {
    id: 'e2',
    title: 'Ghost of Us',
    artist: 'The Echoes',
    album: 'Shattered',
    coverUrl: 'https://picsum.photos/seed/breakup1/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 310,
    genre: 'English Breakup'
  },
  {
    id: 'e4',
    title: 'Ocean Eyes',
    artist: 'Blue Mist',
    album: 'Deep Water',
    coverUrl: 'https://picsum.photos/seed/ocean/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 215,
    genre: 'English Love'
  },
  {
    id: 'e5',
    title: 'Final Goodbye',
    artist: 'Shatter Kings',
    album: 'The End',
    coverUrl: 'https://picsum.photos/seed/goodbye/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 280,
    genre: 'English Breakup'
  },
  // --- TELUGU ---
  {
    id: 't2',
    title: 'Vidiponi Dooram',
    artist: 'Anurag Kulkarni',
    album: 'Viraham',
    coverUrl: 'https://picsum.photos/seed/telugu_break/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 320,
    genre: 'Telugu Breakup'
  },
  {
    id: 't3',
    title: 'Butta Bomma Soul',
    artist: 'Armaan Malik Fan',
    album: 'AVPL Melodies',
    coverUrl: 'https://picsum.photos/seed/butta/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: 195,
    genre: 'Telugu Love'
  },
  {
    id: 't4',
    title: 'Emitemitemo Echo',
    artist: 'Sid Sriram Tribute',
    album: 'Arjun Soul',
    coverUrl: 'https://picsum.photos/seed/emitem/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    duration: 340,
    genre: 'Telugu Love'
  },
  {
    id: 't5',
    title: 'Manasa Manasa',
    artist: 'Chitra Soul',
    album: 'Old Gold',
    coverUrl: 'https://picsum.photos/seed/manasa/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    duration: 310,
    genre: 'Telugu Love'
  },
  {
    id: 't6',
    title: 'Neeve Neeve',
    artist: 'Karthik Mix',
    album: 'Orange Skies',
    coverUrl: 'https://picsum.photos/seed/neeve/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    duration: 290,
    genre: 'Telugu Breakup'
  },
  // --- HINDI ---
  {
    id: 'h1',
    title: 'Tum Hi Ho Vibes',
    artist: 'Arijit Beats',
    album: 'Aashiqui Soul',
    coverUrl: 'https://picsum.photos/seed/hindi_love/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 295,
    genre: 'Hindi Love'
  },
  {
    id: 'h2',
    title: 'Channa Mereya Echo',
    artist: 'Pritam Mix',
    album: 'Ae Dil Melodies',
    coverUrl: 'https://picsum.photos/seed/hindi_break/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 340,
    genre: 'Hindi Breakup'
  },
  {
    id: 'h3',
    title: 'Kesariya Spirit',
    artist: 'Arijit Soul',
    album: 'Brahmastra',
    coverUrl: 'https://picsum.photos/seed/kesariya/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    duration: 260,
    genre: 'Hindi Love'
  },
  {
    id: 'h4',
    title: 'Bekhayali Mood',
    artist: 'Sachet-Param',
    album: 'Kabir Heart',
    coverUrl: 'https://picsum.photos/seed/bekhayali/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    duration: 380,
    genre: 'Hindi Breakup'
  },
  {
    id: 'h5',
    title: 'Kabira Encore',
    artist: 'Tochi Soul',
    album: 'YJHD',
    coverUrl: 'https://picsum.photos/seed/kabira/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    duration: 275,
    genre: 'Hindi Breakup'
  },
  // --- TAMIL ---
  {
    id: 'ta1',
    title: 'Munbe Vaa Tribute',
    artist: 'ARR Fans',
    album: 'Sillunu Oru Kaadhal',
    coverUrl: 'https://picsum.photos/seed/tamil_love/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: 315,
    genre: 'Tamil Love'
  },
  {
    id: 'ta2',
    title: 'Po Nee Po Soul',
    artist: 'Anirudh Style',
    album: '3 Melodies',
    coverUrl: 'https://picsum.photos/seed/tamil_break/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    duration: 275,
    genre: 'Tamil Breakup'
  },
  {
    id: 'ta3',
    title: 'Kadhale Kadhale',
    artist: 'Chinmayi Spirit',
    album: '96 Soul',
    coverUrl: 'https://picsum.photos/seed/kadhale/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    duration: 330,
    genre: 'Tamil Love'
  },
  {
    id: 'ta4',
    title: 'Ennodu Nee Irunthal',
    artist: 'Sid Sriram',
    album: 'I Melodies',
    coverUrl: 'https://picsum.photos/seed/ennodu/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 350,
    genre: 'Tamil Love'
  },
  {
    id: 'ta5',
    title: 'Yaanji Yaanji',
    artist: 'Anirudh Mix',
    album: 'Vikram Vedha',
    coverUrl: 'https://picsum.photos/seed/yaanji/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 285,
    genre: 'Tamil Love'
  },
  // --- SPANISH ---
  {
    id: 's1',
    title: 'Amor Eterno',
    artist: 'Ricardo G.',
    album: 'Pasión',
    coverUrl: 'https://picsum.photos/seed/spanish_love/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    duration: 260,
    genre: 'Spanish Love'
  },
  {
    id: 's2',
    title: 'Corazón Partido',
    artist: 'Alejandro Echo',
    album: 'Dolor',
    coverUrl: 'https://picsum.photos/seed/spanish_break/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    duration: 305,
    genre: 'Spanish Breakup'
  },
  {
    id: 's3',
    title: 'Despacito Acoustic',
    artist: 'Luis F. Fans',
    album: 'Summer Love',
    coverUrl: 'https://picsum.photos/seed/despacito/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 230,
    genre: 'Spanish Love'
  },
  {
    id: 's4',
    title: 'Te Boté Remix',
    artist: 'Latin Soul',
    album: 'Urban Break',
    coverUrl: 'https://picsum.photos/seed/tebote/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 420,
    genre: 'Spanish Breakup'
  },
  // --- EXTRA ---
  {
    id: 'e3',
    title: 'Midnight Drive',
    artist: 'Synthwave Pro',
    album: 'Retro Future',
    coverUrl: 'https://picsum.photos/seed/synth/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    duration: 290,
    genre: 'Synthwave'
  },
  {
    id: 'e6',
    title: 'Blinding Lights',
    artist: 'Weekend Fans',
    album: 'After Dark',
    coverUrl: 'https://picsum.photos/seed/blinding/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: 200,
    genre: 'English Pop'
  }
];

export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: 'p1',
    name: 'Global Love Anthems',
    description: 'Love knows no language. The best romantic tracks.',
    coverUrl: 'https://picsum.photos/seed/p_love/400/400',
    songs: [MOCK_SONGS[0], MOCK_SONGS[2], MOCK_SONGS[5], MOCK_SONGS[14], MOCK_SONGS[19]],
    owner: 'Spotify'
  },
  {
    id: 'p2',
    name: 'Heartbreak & Healing',
    description: 'When words fail, music speaks. Emotive breakup tracks.',
    coverUrl: 'https://picsum.photos/seed/p_break/400/400',
    songs: [MOCK_SONGS[1], MOCK_SONGS[4], MOCK_SONGS[10], MOCK_SONGS[15], MOCK_SONGS[20]],
    owner: 'Spotify'
  },
  {
    id: 'p3',
    name: 'Regional Hits',
    description: 'Top tracks from Telugu, Tamil, and Hindi cinema.',
    coverUrl: 'https://picsum.photos/seed/p_regional/400/400',
    songs: [MOCK_SONGS[5], MOCK_SONGS[6], MOCK_SONGS[10], MOCK_SONGS[14], MOCK_SONGS[16]],
    owner: 'Spotify'
  }
];
