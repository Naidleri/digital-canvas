export interface TechNode {
  name: string;
  icon: string;
  color: string;
  category: TechCategory;
  description: string;
}

export interface TechStackData {
  [key: string]: TechNode;
}

export type TechCategory = 
  | 'Frontend' 
  | 'Language' 
  | 'Styling' 
  | 'Mobile' 
  | 'Backend' 
  | 'API Testing' 
  | 'Design' 
  | 'Version Control';
