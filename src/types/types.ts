// User type with roles and parent linkage
export interface User {
  id: string;
  username: string;
  role: 'student' | 'parent';
  points: number;
  level: number;
  avatarUrl?: string;
  parentId?: string;
}

// Farm model for environmental activities
export interface EcoFarm {
  id: string;
  name: string;
  soilHealth: number;
  waterLevel: number;
  sustainabilityScore: number;
  crops: Crop[];
  collaborativeMembers: string[];
}

export interface Crop {
  id: string;
  name: string;
  growthStage: number;
  health: number;
  waterNeeds: number;
}

// Challenge, for daily/weekly/seasonal competitions
export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'community' | 'seasonal';
  difficulty: 'easy' | 'medium' | 'hard';
  startDate: Date;
  endDate: Date;
  rewardsPoints: number;
  isGlobal: boolean;
  participantsCount: number;
}

// Personalized meal record
export interface DreamMeal {
  id: string;
  name: string;
  description: string;
  ingredients: Ingredient[];
  nutritionScore: number;
  funScore: number;
  aiFeedback: string;
  imageUrl?: string;
  likes: number;
  userId: string;
  username: string;
}

export interface Ingredient {
  name: string;
  amount: string; // e.g. "100g"
  calories: number;
  nutrients: Record<string, number>; // Nutrient name/value map
}

// Experiment tracking for nutrition/health lessons
export interface LabExperiment {
  id: string;
  experimentName: string;
  mealComponents: string[];
  bodyImpact: BodyImpact;
  successRating: number;
  lessonsLearned: string;
}

export interface BodyImpact {
  energy: number;
  digestion: number;
  immunity: number;
  growth: number;
}

// Voice assistant session
export interface VoiceSession {
  isActive: boolean;
  sessionType: 'coach' | 'story' | 'challenge';
  emotionDetected?: string;
  transcript: string[];
}

// Story adventures (game chapters)
export interface StoryAdventure {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  currentChapter: number;
  totalChapters: number;
  estimatedDuration: number; // in minutes
}

// Leaderboard for gaming/competition stats
export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  avatarUrl?: string;
}

// Food scanner results (AI-powered)
export interface FoodScan {
  id: string;
  foodName: string;
  nutritionData: Record<string, any>;
  healthRating: number;
  aiInsights: string;
  pointsEarned: number;
}
