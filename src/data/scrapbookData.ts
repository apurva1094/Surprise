/**
 * ════════════════════════════════════════════════════════════════════
 *  SCRAPBOOK CUSTOMIZATION FILE — FOR TANISHQ
 * ════════════════════════════════════════════════════════════════════
 *  - Featured start/cover portrait: Tanishq's solo B&W portrait
 *  - A Little Surprise reveal: Special Photo #11
 *  - Our Movie: ONLY your real uploaded video (add more anytime!)
 *  - Featured song: Tu Bole Main Boloon — A.R. Rahman
 *    (Drop your MP3 at /public/media/audio/tu-bole-main-boloon.mp3
 *     OR load it right inside the expanded music player!)
 *  - Zero dates anywhere!
 * ════════════════════════════════════════════════════════════════════
 */

export type ScreenId =
  | 'welcome'
  | 'home'
  | 'movie'
  | 'memories'
  | 'story'
  | 'letters'
  | 'birthday'
  | 'surprise';

export interface MovieReel {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  durationSeconds: number;
  caption: string;
  videoSrc: string;
  posterSrc: string;
  filterClass: string;
}

export type MemoryCategory = 'All' | 'Together' | 'Outings' | 'Just Him';

export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  location: string;
  category: Exclude<MemoryCategory, 'All'>;
  rotation: number;
  aspect: 'portrait' | 'landscape' | 'square';
  filterClass: string;
  tapeStyle: 'kraft' | 'rose' | 'none';
  note?: string;
}

export interface StoryMilestone {
  id: string;
  chapter: string;
  title: string;
  location: string;
  description: string;
  handwrittenNote: string;
  photoSrc: string;
  stampLabel: string;
  filterClass: string;
}

export interface LoveLetter {
  id: string;
  envelopeTitle: string;
  envelopeSubtitle: string;
  stampLabel: string;
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  waxInitial: string;
  postscript: string;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  audioSrc: string;
  melodyPreset:
    | 'tu_bole'
    | 'yaman'
    | 'bhupali'
    | 'monsoon'
    | 'piano_waltz'
    | 'music_box'
    | 'twilight_lullaby';
}

export interface Playlist {
  id: 'bollywood' | 'instrumental';
  label: string;
  mood: string;
  tracks: PlaylistTrack[];
}

// Key uploaded photographs
const TANISHQ_SOLO_BW = '/assets/aistudio/IMG-20260312-WA0020_d0032b11.jpg';
const SPECIAL_PHOTO_11 = '/assets/aistudio/IMG_20250406_221359_182_1f6dfc8b.jpg';
const HERITAGE_TANISHQ_PHOTO = '/assets/aistudio/IMG-20260118-WA0254_67f16d23.jpg';
const ALWAYS_FOREVER_PHOTO = '/assets/aistudio/IMG-20260107-WA0058_ab2332d7.jpg';

export const SCRAPBOOK_DATA = {
  boyfriendName: 'Tanishq',
  senderName: 'With love, always',
  scrapbookTitle: 'Just for You',

  // ── Screen 1: Welcome (Tanishq's Birthday Cover!) ─────────────────
  welcome: {
    eyebrow: 'A Birthday Keepsake For',
    heading: 'Tanishq',
    scriptTitle: 'Just for You',
    subline: 'Happy Birthday, my favourite person.',
    intro:
      'In a world that moves too fast, today is all about celebrating your smile, your warmth, and every quiet moment we get to share.',
    buttonLabel: 'Open your birthday card',
    heroPhoto: TANISHQ_SOLO_BW,
    heroAlt: 'Solo black and white birthday portrait of Tanishq smiling',
    polaroidCaption: 'the birthday boy',
  },

  // ── Screen 2: Home Dashboard (Bifold Open Card Spread) ────────────
  home: {
    greeting: 'To my favorite person,',
    title: 'Happy Birthday, Tanishq!',
    intro:
      'I am endlessly grateful that I get to slow down, laugh, and share these moments with you. Thank you for being my best friend, my calm, and the place that feels most like home. Hope today feels as warm and special as the life we are building together.',
    closing: 'Love you, always.',
    featuredPhoto: TANISHQ_SOLO_BW,
    featuredAlt: 'Solo black and white portrait of Tanishq',
    featuredCaption: 'Here is to you, always.',
  },

  // ── Screen 3: Our Movie (ONLY 1 real uploaded video!) ─────────────
  movieReels: [
    {
      id: 'reel-1',
      title: 'Car Ride, Unfiltered',
      subtitle: 'Our Special Film',
      duration: '00:08',
      durationSeconds: 8,
      caption: 'Sunlight through the car window, your smile, and a tiny moment I never want to forget.',
      videoSrc: '/media/videos/our-ride.mp4',
      posterSrc: '/media/photos/our-ride-poster.jpg',
      filterClass: 'photo-vintage',
    },
  ] as MovieReel[],

  // ── Screen 4: Our Memories (All Real Photos — NO dates!) ──────────
  memories: [
    {
      id: 'mem-solo-bw',
      src: TANISHQ_SOLO_BW,
      title: 'The Birthday Boy',
      caption: 'That quiet smile in monochrome—effortless, warm, and my favourite sight.',
      location: 'Portrait',
      category: 'Just Him',
      rotation: -1.4,
      aspect: 'portrait',
      filterClass: 'photo-classic-bw',
      tapeStyle: 'kraft',
      note: 'happy birthday, handsome',
    },
    {
      id: 'mem-11',
      src: SPECIAL_PHOTO_11,
      title: 'The Special One',
      caption: 'Candid, slightly blurry, and full of the real laughter I love most.',
      location: 'Our Favourite Moment',
      category: 'Together',
      rotation: 1.5,
      aspect: 'portrait',
      filterClass: 'photo-warm',
      tapeStyle: 'rose',
      note: 'my heart keeps this frame forever',
    },
    {
      id: 'mem-2',
      src: '/assets/aistudio/IMG-20260107-WA0048_c5439c41.jpg',
      title: 'Sweetest Dessert Table',
      caption: 'Sharing cake spoons across a tiny café table and smiling for no reason at all.',
      location: 'Café Table',
      category: 'Together',
      rotation: -1.8,
      aspect: 'landscape',
      filterClass: 'photo-vintage',
      tapeStyle: 'kraft',
      note: 'save me the last bite',
    },
    {
      id: 'mem-heritage-new',
      src: HERITAGE_TANISHQ_PHOTO,
      title: 'Golden Light Steps',
      caption: 'Sunlight behind us, easy smiles, and wandering through calm corners together.',
      location: 'Heritage Tank',
      category: 'Outings',
      rotation: 1.3,
      aspect: 'landscape',
      filterClass: 'photo-warm',
      tapeStyle: 'rose',
    },
    {
      id: 'mem-4',
      src: ALWAYS_FOREVER_PHOTO,
      title: 'By the Waterfront',
      caption: 'Warm breeze, bright sun, leaning right against you overlooking the water.',
      location: 'Waterfront',
      category: 'Outings',
      rotation: -1.2,
      aspect: 'landscape',
      filterClass: 'photo-vintage',
      tapeStyle: 'kraft',
      note: 'always & forever',
    },
    {
      id: 'mem-3',
      src: '/assets/aistudio/IMG_20250521_005734_195_f26127e3.jpg',
      title: 'Quiet Comfort',
      caption: 'Leaning close with nowhere else I would rather be.',
      location: 'Golden Afternoon',
      category: 'Together',
      rotation: 2.0,
      aspect: 'portrait',
      filterClass: 'photo-rose',
      tapeStyle: 'kraft',
      note: 'always my safest place',
    },
    {
      id: 'mem-5',
      src: '/assets/aistudio/IMG-20260107-WA0014_54145f01.jpg',
      title: 'Auto Ride Smiles',
      caption: 'My favourite passenger seat will always be right next to you.',
      location: 'City Ride',
      category: 'Together',
      rotation: -1.5,
      aspect: 'landscape',
      filterClass: 'photo-warm',
      tapeStyle: 'rose',
    },
    {
      id: 'mem-20',
      src: '/assets/aistudio/Screenshot_20250226-225820_Instagram_0466648a.jpg',
      title: 'That Gentle Smile',
      caption: 'Effortlessly handsome standing right beside the painted flowers.',
      location: 'Evening Out',
      category: 'Just Him',
      rotation: 1.8,
      aspect: 'square',
      filterClass: 'photo-warm',
      tapeStyle: 'kraft',
    },
    {
      id: 'mem-8',
      src: '/assets/aistudio/IMG-20260311-WA0012_faa3e74e.jpg',
      title: 'Classic Monochrome',
      caption: 'Timeless film look—sharp frames and quiet confidence.',
      location: 'Mirror Frame',
      category: 'Just Him',
      rotation: -1.2,
      aspect: 'portrait',
      filterClass: 'photo-classic-bw',
      tapeStyle: 'none',
    },
    {
      id: 'mem-12',
      src: '/assets/aistudio/IMG-20260210-WA0220_b3a81bbc.jpg',
      title: 'Local Train Journey',
      caption: 'Even crowded train rides turn sweet when we share earbuds and window light.',
      location: 'On the Train',
      category: 'Outings',
      rotation: 1.6,
      aspect: 'landscape',
      filterClass: 'photo-vintage',
      tapeStyle: 'rose',
    },
    {
      id: 'mem-16',
      src: '/assets/aistudio/IMG-20260210-WA0071_2aed6343.jpg',
      title: 'Colourful Banners',
      caption: 'Wandering through sunlit festival lanes together.',
      location: 'Street Festival',
      category: 'Outings',
      rotation: -1.4,
      aspect: 'landscape',
      filterClass: 'photo-warm',
      tapeStyle: 'kraft',
    },
    {
      id: 'mem-6',
      src: '/assets/aistudio/IMG-20250718-WA0004_d737fe07.jpg',
      title: 'Softest Heart',
      caption: 'This smile melts every heart in the room.',
      location: 'Family Time',
      category: 'Just Him',
      rotation: 1.5,
      aspect: 'portrait',
      filterClass: 'photo-warm',
      tapeStyle: 'rose',
    },
    {
      id: 'mem-17',
      src: '/media/photos/restaurant-menu.jpg',
      title: 'Serious Menu Study',
      caption: 'Taking lunch decisions very, very seriously.',
      location: 'Lunch Date',
      category: 'Just Him',
      rotation: -1.8,
      aspect: 'portrait',
      filterClass: 'photo-vintage',
      tapeStyle: 'kraft',
    },
    {
      id: 'mem-15',
      src: '/assets/aistudio/IMG-20260118-WA0339_5351b3a4.jpg',
      title: 'Quiet Horizon',
      caption: 'Taking in the whole view—calm, grounded, and endlessly dreamy.',
      location: 'By the Tank',
      category: 'Just Him',
      rotation: 1.1,
      aspect: 'portrait',
      filterClass: 'photo-vintage',
      tapeStyle: 'rose',
    },
    {
      id: 'mem-7',
      src: '/assets/aistudio/IMG-20260107-WA0021_1808b55d.jpg',
      title: 'Side by Side',
      caption: 'Another sunlit minute inside our favourite little ride.',
      location: 'Backseat Selfies',
      category: 'Together',
      rotation: -1.9,
      aspect: 'portrait',
      filterClass: 'photo-warm',
      tapeStyle: 'kraft',
    },
    {
      id: 'mem-9',
      src: '/assets/aistudio/IMG-20260107-WA0059_ab2ab598.jpg',
      title: 'Sunshine Close-Up',
      caption: 'Two easy smiles and zero need for filters.',
      location: 'By the Sea',
      category: 'Together',
      rotation: 1.4,
      aspect: 'landscape',
      filterClass: 'photo-vintage',
      tapeStyle: 'rose',
    },
    {
      id: 'mem-1',
      src: '/assets/aistudio/IMG-20250513-WA0002_421d8ea3.jpg',
      title: 'Rust Tee & Glasses',
      caption: 'A quiet mirror snapshot before heading out.',
      location: 'Home',
      category: 'Just Him',
      rotation: -1.3,
      aspect: 'portrait',
      filterClass: 'photo-warm',
      tapeStyle: 'kraft',
    },
    {
      id: 'mem-10',
      src: '/assets/aistudio/IMG-20251205-WA0005_65fd70b6.jpg',
      title: 'Mustard Knit Fit',
      caption: 'Always pulling off the warm golden tones.',
      location: 'On the Way Out',
      category: 'Just Him',
      rotation: 1.2,
      aspect: 'portrait',
      filterClass: 'photo-vintage',
      tapeStyle: 'none',
    },
    {
      id: 'mem-18',
      src: '/assets/aistudio/20250305_102559_990dbfb2.jpg',
      title: 'Checking the Route',
      caption: 'Making sure we never miss the next train.',
      location: 'Platform Stop',
      category: 'Just Him',
      rotation: -1.5,
      aspect: 'portrait',
      filterClass: 'photo-vintage',
      tapeStyle: 'kraft',
    },
    {
      id: 'mem-19',
      src: '/media/photos/cafe-booth.jpg',
      title: 'Evening Café Corner',
      caption: 'Warm glowing bulbs and peaceful company.',
      location: 'Corner Booth',
      category: 'Just Him',
      rotation: 1.3,
      aspect: 'portrait',
      filterClass: 'photo-warm',
      tapeStyle: 'rose',
    },
  ] as MemoryPhoto[],

  // ── Screen 5: Our Story (Updated per exact request — NO dates!) ───
  storyMilestones: [
    {
      id: 'story-1',
      chapter: 'Chapter One',
      title: 'Our Favourite Laughter',
      location: 'The one we always keep close',
      description:
        'Slightly blurry, completely unplanned, and still the clearest picture of how easy it feels to be happy around you.',
      handwrittenNote: 'the frame my heart returns to first',
      photoSrc: SPECIAL_PHOTO_11,
      stampLabel: 'KEEPSAKE',
      filterClass: 'photo-warm',
    },
    {
      id: 'story-2',
      chapter: 'Chapter Two',
      title: 'Sweet Table Moments',
      location: 'Across a sunlit café table',
      description:
        'Every coffee, dessert plate, and unhurried afternoon with you quietly becomes the best part of my week.',
      handwrittenNote: 'two spoons, endless talking',
      photoSrc: '/assets/aistudio/IMG-20260107-WA0048_c5439c41.jpg',
      stampLabel: 'SWEET NOTES',
      filterClass: 'photo-vintage',
    },
    {
      id: 'story-3',
      chapter: 'Chapter Three',
      title: 'Rides Across the City',
      location: 'Trains, cabs & window light',
      description:
        'Watching the city blur past from train doors and auto backseats—sharing music, quick jokes, and warm daylight.',
      handwrittenNote: 'anywhere feels right with you',
      photoSrc: '/assets/aistudio/IMG-20260210-WA0220_b3a81bbc.jpg',
      stampLabel: 'WANDERLUST',
      filterClass: 'photo-vintage',
    },
    {
      id: 'story-4',
      chapter: 'Chapter Four',
      title: 'Festival Streets & Lights',
      location: 'Colourful lanes together',
      description:
        'Walking hand in hand under bright banners and noisy crowds, laughing like we had the whole street to ourselves.',
      handwrittenNote: 'my favourite wanderer',
      photoSrc: '/assets/aistudio/IMG-20260210-WA0071_2aed6343.jpg',
      stampLabel: 'GOLDEN HOUR',
      filterClass: 'photo-warm',
    },
    {
      id: 'story-5',
      chapter: 'Chapter Five',
      title: 'Wandering Heritage Lanes',
      location: 'Old steps & warm sunlight',
      description:
        'Walking down ancient stone steps with our backpacks on, warm sun spilling behind us, collecting quiet smiles along the way.',
      handwrittenNote: 'slowing down with you',
      photoSrc: HERITAGE_TANISHQ_PHOTO,
      stampLabel: 'CITY STROLL',
      filterClass: 'photo-vintage',
    },
    {
      id: 'story-6',
      chapter: 'Chapter Six',
      title: 'Always & Forever',
      location: 'Right beside you',
      description:
        'Thank you for being my comfort, my laughter, and my favourite person to build a gentle, sunlit life beside.',
      handwrittenNote: 'here is to everything waiting for us',
      photoSrc: ALWAYS_FOREVER_PHOTO,
      stampLabel: 'ALWAYS',
      filterClass: 'photo-warm',
    },
  ] as StoryMilestone[],

  // ── Screen 6: Letters For You ─────────────────────────────────────
  letters: [
    {
      id: 'miss-me',
      envelopeTitle: 'Open when you miss me',
      envelopeSubtitle: 'For the quiet miles between us',
      stampLabel: 'AIR MAIL',
      greeting: 'My dearest Tanishq,',
      paragraphs: [
        'Whenever things feel a little too quiet, close your eyes, breathe slowly, and remember how deeply loved you are right this second.',
        'Missing you only reminds me how lucky I am to have someone this worth holding close. Every hour apart is just making the next hello even sweeter.',
        'I am always saving the smallest stories, funny thoughts, and warm smiles just to share them with you.',
      ],
      closing: 'Holding you close in thought,',
      signature: 'Always yours',
      waxInitial: 'T',
      postscript: 'P.S. Press play on Tu Bole Main Boloon whenever you need me closer.',
    },
    {
      id: 'sad',
      envelopeTitle: "Open when you're sad",
      envelopeSubtitle: 'For the heavier afternoons',
      stampLabel: 'WITH CARE',
      greeting: 'Hey love,',
      paragraphs: [
        'You do not have to be strong every single minute. Rest when you need to, let go of what weighs on you, and be kind to your own heart.',
        'You are the gentlest soul I know, and you deserve the exact same patience and warmth you always offer so freely to others.',
        'Whatever feels heavy right now will pass—and you never have to carry it by yourself. I am right beside you.',
      ],
      closing: 'Always in your corner,',
      signature: 'With all my heart',
      waxInitial: 'W',
      postscript: 'P.S. Heavy scenes are only a moment, never your whole story.',
    },
    {
      id: 'smile',
      envelopeTitle: 'Open when you need a smile',
      envelopeSubtitle: 'A small reminder of us',
      stampLabel: 'SUNSHINE',
      greeting: 'Hello handsome,',
      paragraphs: [
        'Just your regular reminder that your laugh is genuinely infectious—especially the half-blurry candid ones where you cannot keep a straight face.',
        'Thank you for every auto ride, every dessert spoon stolen, every serious menu study, and every tiny second that turns into my favourite memory.',
        'If I could bottle your smile, I would keep a jar of it on every shelf.',
      ],
      closing: 'Smiling just writing this,',
      signature: 'Yours forever',
      waxInitial: 'S',
      postscript: 'P.S. Yes, you still look amazing in every rust t-shirt.',
    },
    {
      id: 'loved',
      envelopeTitle: 'Open when you want to feel loved',
      envelopeSubtitle: 'In case you ever forget',
      stampLabel: 'KEEPSAKE',
      greeting: 'Tanishq,',
      paragraphs: [
        'You are loved on your brightest, loudest days and even more on your sleepy, quiet, ordinary ones. You make every place you walk into feel calmer and warmer.',
        'Thank you for being my best friend, my favourite comfort, and the place that feels most like home.',
        'I am so proud of you, so thankful for you, and so endlessly glad I get to love you.',
      ],
      closing: 'Endlessly grateful for you,',
      signature: 'With love, always',
      waxInitial: 'L',
      postscript: 'P.S. Go blow out your candles and make the biggest wish.',
    },
  ] as LoveLetter[],

  // ── Screen 7: Birthday Room ───────────────────────────────────────
  birthday: {
    heading: 'Make a Birthday Wish',
    instruction: 'Tap each candle flame to blow it out, one by one.',
    candleCount: 5,
    wishHeadline: 'May every quiet dream find its way to you.',
    wishMessage:
      'Happy Birthday, Tanishq. Wishing you slow joyful mornings, laughter that makes your cheeks ache, gentle peace, and every bit of happiness your heart holds room for.',
    wishFootnote: 'Every candle extinguished is a wish I am cheering for.',
  },

  // ── Screen 8: A Little Surprise (Features Special Photo #11!) ─────
  surprise: {
    eyebrow: 'One last keepsake',
    closedPrompt: 'Tap the wax seal & ribbon to reveal our special photo.',
    revealedPhoto: SPECIAL_PHOTO_11,
    revealedAlt: 'Our special candid laughing selfie together',
    polaroidCaption: 'Our special frame—forever my favourite smile.',
    finalHeading: 'Happy Birthday, Tanishq.',
    finalMessage:
      'More than cards, photographs, or songs, my favourite gift is simply getting to love you and laugh beside you. Hope your day feels as warm and special as the life we are building together.',
    redeemNote: 'Redeemable anytime for your favourite meal, a long unhurried ride, and endless smiles.',
  },

  // ── Featured Song (User Uploaded Audio, Loops Continuously) ───────
  featuredSong: {
    id: 'tu-bole-main-boloon',
    title: 'Tu Bole Main Boloon',
    singer: 'A.R. Rahman',
    audioSrc: '/media/audio/tu-bole-main-boloon.mp3',
  },

  playlists: [
    {
      id: 'bollywood',
      label: 'Tu Bole Main Boloon',
      mood: 'Featured song',
      tracks: [
        {
          id: 'b-tu-bole',
          title: 'Tu Bole Main Boloon',
          artist: 'A.R. Rahman',
          duration: 'Loop',
          audioSrc: '/media/audio/tu-bole-main-boloon.mp3',
          melodyPreset: 'tu_bole',
        },
      ],
    },
  ] as Playlist[],
};

export const SCREEN_ORDER: { id: ScreenId; label: string; shortLabel: string }[] = [
  { id: 'welcome', label: 'Cover', shortLabel: 'Cover' },
  { id: 'home', label: 'Keepsake Card', shortLabel: 'Card' },
  { id: 'movie', label: 'Our Movie', shortLabel: 'Movie' },
  { id: 'memories', label: 'Our Memories', shortLabel: 'Memories' },
  { id: 'story', label: 'Our Story', shortLabel: 'Story' },
  { id: 'letters', label: 'Letters For You', shortLabel: 'Letters' },
  { id: 'birthday', label: 'Birthday Room', shortLabel: 'Cake' },
  { id: 'surprise', label: 'A Little Surprise', shortLabel: 'Surprise' },
];
