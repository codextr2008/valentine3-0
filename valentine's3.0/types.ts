
export interface ValentineDay {
  id: number;
  date: string; // Format: "MM-DD"
  name: string;
  icon: string;
  description: string;
  defaultWish: string;
  color: string;
  gradient: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface AIWishParams {
  recipient: string;
  relationship: string;
  mood: string;
  dayName: string;
}
