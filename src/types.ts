export type PageView = 'home' | 'about' | 'contact';

export type Language = 'en' | 'hi';

export interface MealOption {
  id: string;
  label: string;
  labelHi: string;
  carbs: string;
  fibre: number;
  deficit: string;
  spike: string;
  outcomeNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
}

export interface NutritionRow {
  nutrient: string;
  per100ml: string;
  per500ml: string;
  indented?: boolean;
  highlighted?: boolean;
}
