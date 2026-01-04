
export type AspectRatio = '1:1' | '16:9' | '9:16';

export interface GeneratedMedia {
  id: string;
  type: 'image';
  url: string;
  prompt: string;
  timestamp: number;
}

export interface AppState {
  isGenerating: boolean;
  statusMessage: string;
  mediaHistory: GeneratedMedia[];
  selectedAspectRatio: AspectRatio;
}
