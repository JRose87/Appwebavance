export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
};

export type Game = {
  id: string;
  title: string;
  description: string;
  platform: string;
  genre: string;
  releaseYear: number;
  rating: number;
  price: string;
  coverImage: string;
  screenshots: string[];
  trailerUrl: string;
  reviews: Review[];
};

export const platforms = ['PC', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch'];
export const genres = ['Action', 'Adventure', 'RPG', 'Strategy', 'Shooter', 'Puzzle', 'Racing', 'Survival', 'Platformer', 'Sports', 'Farming'];
export const releaseYears = [2024, 2023, 2022, 2021, 2020];

export const games: Game[] = [
  {
    id: 'cosmic-odyssey',
    title: 'Cosmic Odyssey',
    description: "Embark on an epic journey across the galaxy to uncover the secrets of a lost civilization. 'Cosmic Odyssey' is a third-person action-adventure game featuring a vast open universe, deep customization, and a compelling narrative.",
    platform: 'PlayStation 5',
    genre: 'Action',
    releaseYear: 2024,
    rating: 4.8,
    price: '$69.99',
    coverImage: 'cover-1',
    screenshots: ['ss-1-1', 'ss-1-2', 'ss-1-3'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    reviews: [
      { id: 'r1', author: 'IGN', rating: 9, comment: 'A masterpiece of sci-fi storytelling.' },
      { id: 'r2', author: 'GameSpot', rating: 8.5, comment: 'Stunning visuals and engaging combat.' },
    ],
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring',
    description: "THE NEW FANTASY ACTION RPG. Arise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.",
    platform: 'PC',
    genre: 'RPG',
    releaseYear: 2022,
    rating: 4.9,
    price: '$59.99',
    coverImage: 'cover-11',
    screenshots: ['ss-11-1', 'ss-11-2', 'ss-11-3'],
    trailerUrl: 'https://www.youtube.com/embed/E3Huy2cde_0',
    reviews: [
        { id: 'r1', author: 'IGN', rating: 10, comment: 'A masterclass in open-world design.' },
        { id: 'r2', author: 'PC Gamer', rating: 9, comment: 'One of the best action RPGs ever made.' },
    ]
  },
  {
    id: 'cyber-punk-2077',
    title: 'Cyber-Punk 2077',
    description: "Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.",
    platform: 'PC',
    genre: 'RPG',
    releaseYear: 2020,
    rating: 4.5,
    price: '$39.99',
    coverImage: 'cover-3',
    screenshots: ['ss-3-1', 'ss-3-2', 'ss-3-3'],
    trailerUrl: 'https://www.youtube.com/embed/8X2kIfS6fb8',
    reviews: [
        { id: 'r1', author: 'IGN', rating: 9, comment: 'A truly remarkable game, warts and all.' },
        { id: 'r2', author: 'GameSpot', rating: 7, comment: 'An ambitious RPG with a fantastic setting.' },
    ]
  },
  {
    id: 'velocity-vanguard',
    title: 'Velocity Vanguard',
    description: "Experience the thrill of high-speed racing in futuristic supercars. 'Velocity Vanguard' offers a realistic physics engine, extensive car customization, and competitive online multiplayer.",
    platform: 'Xbox Series X',
    genre: 'Racing',
    releaseYear: 2023,
    rating: 4.3,
    price: '$59.99',
    coverImage: 'cover-4',
    screenshots: ['ss-4-1', 'ss-4-2', 'ss-4-3'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    reviews: [
        { id: 'r1', author: 'RacingFanatic', rating: 8, comment: 'A solid arcade racer with great visuals.' },
    ]
  },
  {
    id: 'helldivers-2',
    title: 'Helldivers 2',
    description: "The Galaxy’s Last Line of Offence. Enlist in the Helldivers and join the fight for freedom across a hostile galaxy in a fast, frantic, and ferocious third-person shooter.",
    platform: 'PlayStation 5',
    genre: 'Shooter',
    releaseYear: 2024,
    rating: 4.7,
    price: '$39.99',
    coverImage: 'cover-5',
    screenshots: ['ss-5-1', 'ss-5-2', 'ss-5-3'],
    trailerUrl: 'https://www.youtube.com/embed/dNc-e_mC-ew',
    reviews: [
        { id: 'r1', author: 'Push Square', rating: 9, comment: 'An instant multiplayer classic.' },
    ]
  },
  {
    id: 'epoch-of-empires',
    title: 'Epoch of Empires',
    description: "Build a civilization to stand the test of time in 'Epoch of Empires'. This grand strategy game spans from the dawn of humanity to the space age, challenging you to manage resources, conduct diplomacy, and wage war.",
    platform: 'PC',
    genre: 'Strategy',
    releaseYear: 2022,
    rating: 4.6,
    price: '$39.99',
    coverImage: 'cover-6',
    screenshots: ['ss-6-1', 'ss-6-2', 'ss-6-3'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    reviews: [
        { id: 'r1', author: 'StrategyGamer', rating: 9.5, comment: 'Deep, complex, and incredibly rewarding.' },
    ]
  },
  {
    id: 'the-last-of-us-part-i',
    title: 'The Last of Us Part I',
    description: "Experience the emotional storytelling and unforgettable characters in The Last of Us Part I. In a ravaged civilization, where infected and hardened survivors run rampant, Joel, a weary protagonist, is hired to smuggle 14-year-old Ellie out of a military quarantine zone.",
    platform: 'PlayStation 5',
    genre: 'Survival',
    releaseYear: 2022,
    rating: 5.0,
    price: '$69.99',
    coverImage: 'cover-7',
    screenshots: ['ss-7-1', 'ss-7-2', 'ss-7-3'],
    trailerUrl: 'https://www.youtube.com/embed/WxjeV10H1F0',
    reviews: [
        { id: 'r1', author: 'Metacritic', rating: 10, comment: 'A story that will stay with you forever.' },
    ]
  },
  {
    id: 'super-mario-odyssey',
    title: 'Super Mario Odyssey',
    description: "Explore huge 3D kingdoms filled with secrets and surprises, including costumes for Mario and lots of ways to interact with the diverse environments - such as Cappy-powered possession of enemies, objects, and animals.",
    platform: 'Nintendo Switch',
    genre: 'Platformer',
    releaseYear: 2017,
    rating: 4.9,
    price: '$59.99',
    coverImage: 'cover-8',
    screenshots: ['ss-8-1', 'ss-8-2', 'ss-8-3'],
    trailerUrl: 'https://www.youtube.com/embed/g4xW9aCg2zY',
    reviews: [
        { id: 'r1', author: 'Nintendo Life', rating: 10, comment: 'One of the best 3D platformers ever created.' },
    ]
  },
  {
    id: 'lumina-puzzle',
    title: 'Lumina Puzzle',
    description: "Challenge your mind with 'Lumina Puzzle,' a game of light and shadow. Manipulate intricate machinery to guide beams of light through over 100 mind-bending levels.",
    platform: 'PC',
    genre: 'Puzzle',
    releaseYear: 2024,
    rating: 4.4,
    price: '$19.99',
    coverImage: 'cover-9',
    screenshots: ['ss-9-1', 'ss-9-2', 'ss-9-3'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'ea-sports-fc-24',
    title: 'EA Sports FC 24',
    description: "EA SPORTS FC™ 24 is a new era for The World’s Game: 19,000+ fully licensed players, 700+ teams, and 30+ leagues playing together in the most authentic football experience ever created.",
    platform: 'Xbox Series X',
    genre: 'Sports',
    releaseYear: 2023,
    rating: 4.1,
    price: '$69.99',
    coverImage: 'cover-10',
    screenshots: ['ss-10-1', 'ss-10-2', 'ss-10-3'],
    trailerUrl: 'https://www.youtube.com/embed/XhP3Xh4LMA8',
    reviews: []
  },
   {
    id: 'baldurs-gate-3',
    title: "Baldur's Gate 3",
    description: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.",
    platform: 'PC',
    genre: 'RPG',
    releaseYear: 2023,
    rating: 4.9,
    price: '$59.99',
    coverImage: 'cover-2',
    screenshots: ['ss-2-1', 'ss-2-2', 'ss-2-3'],
    trailerUrl: 'https://www.youtube.com/embed/1T22pB-u_w0',
    reviews: [
        { id: 'r1', author: 'PC Gamer', rating: 9.7, comment: 'The new king of CRPGs.' },
    ]
  },
  {
    id: 'stardew-valley',
    title: 'Stardew Valley',
    description: "You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home?",
    platform: 'Nintendo Switch',
    genre: 'Farming',
    releaseYear: 2016,
    rating: 4.9,
    price: '$14.99',
    coverImage: 'cover-12',
    screenshots: ['ss-12-1', 'ss-12-2', 'ss-12-3'],
    trailerUrl: 'https://www.youtube.com/embed/ot7uXNQskhs',
    reviews: [
        { id: 'r1', author: 'ConcernedApe', rating: 10, comment: 'A passion project that became a global phenomenon.' },
    ]
  }
];
