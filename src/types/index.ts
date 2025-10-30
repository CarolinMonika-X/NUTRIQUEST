// User type with flexible role and parent/child relationship
export interface User {
  id: string;
  username: string;
  role: 'student' | 'parent'; // add more roles as needed
  points: number;
  level: number;
  avatarUrl?: string;
  parentId?: string; // for child accounts
}

// EcoFarm with nested crops and member IDs
export interface EcoFarm {
  id: string;
  name: string;
  soilHealth: number;
  waterLevel: number;
  sustainabilityScore: number;
  crops: Crop[]; // Array of Crop objects
  collaborativeMembers: string[]; // Array of User IDs
}

// Crop properties
export interface Crop {
  id: string;
  name: string;
  growthStage: number;
  health: number;
  waterNeeds: number;
}

// Challenge type with detailed metadata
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

// DreamMeal - game/AI-driven personalized meal creation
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
  userId: string; // owner id
  username: string; // owner's username
}

// Ingredient - used in DreamMeal
export interface Ingredient {
  name: string;
  amount: string; // e.g. "100g"
  calories: number;
  nutrients: Record<string, number>; // key: nutrient, value: amount
}

// LabExperiment - nutrition + body science lab
export interface LabExperiment {
  id: string;
  experimentName: string;
  mealComponents: string[];
  bodyImpact: BodyImpact;
  successRating: number;
  lessonsLearned: string;
}

// BodyImpact - for tracking nutrition effects in experiments
export interface BodyImpact {
  energy: number;
  digestion: number;
  immunity: number;
  growth: number;
}

// VoiceSession - AI assistant/coach/interactive mode
export interface VoiceSession {
  isActive: boolean;
  sessionType: 'coach' | 'story' | 'challenge';
  emotionDetected?: string;
  transcript: string[];
}

// StoryAdventure - gamified narratives
export interface StoryAdventure {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  currentChapter: number;
  totalChapters: number;
  estimatedDuration: number; // e.g. minutes
}

// LeaderboardEntry - shown in leaderboard views
export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  avatarUrl?: string;
}

// FoodScan - nutrition AI scanner results
export interface FoodScan {
  id: string;
  foodName: string;
  nutritionData: Record<string, any>;
  healthRating: number;
  aiInsights: string;
  pointsEarned: number;
}
