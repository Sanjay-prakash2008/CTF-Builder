export interface User {
  id: string;
  username: string;
  role: 'admin' | 'player';
  score: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  points: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isSolved?: boolean;
}

export interface Solve {
  id: string;
  challengeId: string;
  userId: string;
  username: string;
  points: number;
  timestamp: number;
}

export interface ServerToClientEvents {
  newSolve: (solve: Solve) => void;
  leaderboardUpdate: (users: User[]) => void;
}

export interface ClientToServerEvents {
  submitFlag: (challengeId: string, flag: string) => void;
}
