export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  date: string;
  featured?: boolean;
  icon: string;
  tag?: string;
}

export interface Product {
  id: number;
  title: string;
  desc: string;
  price: string;
  priceNum: number;
  category: string;
  icon: string;
  badge?: string;
  featured?: boolean;
  popular?: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
  side: "left" | "right";
}

export interface Achievement {
  icon: string;
  title: string;
  subtitle: string;
  desc: string;
}
