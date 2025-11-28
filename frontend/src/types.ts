export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface PoemLines {
  startLine: number;
  lines: string[];
}

export interface FortuneResponse {
  fortune: string;
  poemLines: PoemLines;
}
