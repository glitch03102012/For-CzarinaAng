
export enum AppTab {
  CHAT = 'chat',
  IMAGE = 'image',
  SPEECH = 'speech',
  GAME = 'game'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}
