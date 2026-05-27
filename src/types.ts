export interface Notice {
  id: string;
  title: string;
  date: string;
  category: '공지사항' | '행사' | '학사' | '일반공지';
  content: string;
  image: string;
  author: string;
  views: number;
  highlighted?: boolean;
}

export interface College {
  id: string;
  name: string;
  icon: string;
  description: string;
  details: string;
  fields: string[];
  gradlink: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CampusFacility {
  id: string;
  name: string;
  description: string;
  coordinates: { x: number; y: number };
  details: string;
  facilities: string[];
}
