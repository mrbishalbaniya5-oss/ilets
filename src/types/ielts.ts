export type IeltsModule = 'academic' | 'general_training';

export type IeltsSkill = 'listening' | 'reading' | 'writing' | 'speaking';

export type BandScore =
  | 0
  | 1
  | 1.5
  | 2
  | 2.5
  | 3
  | 3.5
  | 4
  | 4.5
  | 5
  | 5.5
  | 6
  | 6.5
  | 7
  | 7.5
  | 8
  | 8.5
  | 9;

export interface TechStackItem {
  name: string;
  category: 'framework' | 'language' | 'styling' | 'ui' | 'validation' | 'motion' | 'quality';
  summary: string;
}
