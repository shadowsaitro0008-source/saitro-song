
export type Category = 'World' | 'Politics' | 'Technology' | 'Business' | 'Sports' | 'Entertainment' | 'Health';

export interface Publisher {
  id: string;
  name: string;
  email: string;
  logo: string; // Base64 or URL
  password?: string;
}

export interface NewsPost {
  id: string;
  title: string;
  content: string;
  image: string; // Base64 or URL
  category: Category;
  date: string;
  publisherId: string;
  publisherName: string;
  publisherLogo: string;
}

export type ViewState = 'visitor' | 'auth' | 'dashboard';
