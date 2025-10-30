import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// --------- Types ---------
export interface User {
  id: string;
  username: string;
  role: 'student' | 'parent';
  points: number;
  level: number;
  avatarUrl?: string;
  parentId?: string;
}

export interface VoiceSession {
  isActive: boolean;
  sessionType: 'coach' | 'story' | 'challenge';
  emotionDetected?: string;
  transcript: string[];
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  voiceSession: VoiceSession;
  setVoiceSession: (session: VoiceSession) => void;
  points: number;
  addPoints: (amount: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// --------- Context Provider ---------
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Simulate authenticated user, switch to null to start with no user
  const [user, setUser] = useState<User | null>({
    id: '1',
    username: 'EcoWarrior',
    role: 'student',
    points: 1250,
    level: 5,
    avatarUrl: undefined,
  });

  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [points, setPoints] = useState<number>(user ? user.points : 0);
  const [voiceSession, setVoiceSession] = useState<VoiceSession>({
    isActive: false,
    sessionType: 'coach',
    transcript: [],
  });

  const addPoints = (amount: number) => {
    setPoints(prev => prev + amount);
    if (user) {
      setUser({ ...user, points: user.points + amount });
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        currentView,
        setCurrentView,
        voiceSession,
        setVoiceSession,
        points,
        addPoints,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// --------- Hook ---------
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
