
import React from 'react';
import { 
  Flower2, 
  Heart, 
  Coffee, 
  Gift, 
  HandMetal, 
  Flame, 
  Smile, 
  Sparkles 
} from 'lucide-react';
import { ValentineDay } from './types';

export const VALENTINE_DAYS: ValentineDay[] = [
  {
    id: 7,
    date: "02-07",
    name: "Rose Day",
    icon: "Flower2",
    description: "The beginning of the romantic journey, where words fail and flowers speak.",
    defaultWish: "May your life be as beautiful and fragrant as a rose. Happy Rose Day!",
    color: "text-rose-500",
    gradient: "from-rose-50 to-rose-100"
  },
  {
    id: 8,
    date: "02-08",
    name: "Propose Day",
    icon: "Flame",
    description: "A day to express your feelings and let your heart do the talking.",
    defaultWish: "I don't just want you in my life, I want you to be my life. Happy Propose Day!",
    color: "text-red-500",
    gradient: "from-red-50 to-red-100"
  },
  {
    id: 9,
    date: "02-09",
    name: "Chocolate Day",
    icon: "Coffee",
    description: "Sweetening the bond with the finest cocoa and warmest thoughts.",
    defaultWish: "Life is like a box of chocolates, and you're the sweetest one in it! Happy Chocolate Day!",
    color: "text-amber-800",
    gradient: "from-amber-50 to-amber-100"
  },
  {
    id: 10,
    date: "02-10",
    name: "Teddy Day",
    icon: "Smile",
    description: "Softness, comfort, and a hug that never ends.",
    defaultWish: "Sending you a big warm teddy hug to tell you how much I care. Happy Teddy Day!",
    color: "text-orange-400",
    gradient: "from-orange-50 to-orange-100"
  },
  {
    id: 11,
    date: "02-11",
    name: "Promise Day",
    icon: "HandMetal",
    description: "Building trust and making commitments that last a lifetime.",
    defaultWish: "I promise to stay by your side through every joy and every sorrow. Happy Promise Day!",
    color: "text-blue-500",
    gradient: "from-blue-50 to-blue-100"
  },
  {
    id: 12,
    date: "02-12",
    name: "Hug Day",
    icon: "Heart",
    description: "Feeling the heartbeat of the one you love in a warm embrace.",
    defaultWish: "A hug is the shortest distance between two people. Happy Hug Day!",
    color: "text-pink-500",
    gradient: "from-pink-50 to-pink-100"
  },
  {
    id: 13,
    date: "02-13",
    name: "Kiss Day",
    icon: "Sparkles",
    description: "Sealing the love with a touch of magic and intimacy.",
    defaultWish: "A kiss is a lovely trick designed by nature to stop speech when words become superfluous.",
    color: "text-purple-500",
    gradient: "from-purple-50 to-purple-100"
  },
  {
    id: 14,
    date: "02-14",
    name: "Valentine's Day",
    icon: "Gift",
    description: "The grand finale of love, celebrating the beauty of being together.",
    defaultWish: "Every day is Valentine's Day when I'm with you. I love you! Happy Valentine's Day!",
    color: "text-red-600",
    gradient: "from-red-100 to-red-200"
  }
];

export const ICON_MAP: Record<string, React.ElementType> = {
  Flower2,
  Heart,
  Coffee,
  Gift,
  HandMetal,
  Flame,
  Smile,
  Sparkles
};
