
import { NewsPost, Publisher } from '../types';
import { DEFAULT_POSTS } from '../constants';

const NEWS_KEY = 'saitro_news_posts';
const PUBLISHERS_KEY = 'saitro_publishers';
const CURRENT_USER_KEY = 'saitro_current_user';

export const storage = {
  getNews: (): NewsPost[] => {
    const data = localStorage.getItem(NEWS_KEY);
    return data ? JSON.parse(data) : DEFAULT_POSTS;
  },
  saveNews: (posts: NewsPost[]) => {
    localStorage.setItem(NEWS_KEY, JSON.stringify(posts));
  },
  getPublishers: (): Publisher[] => {
    const data = localStorage.getItem(PUBLISHERS_KEY);
    return data ? JSON.parse(data) : [];
  },
  savePublisher: (publisher: Publisher) => {
    const publishers = storage.getPublishers();
    localStorage.setItem(PUBLISHERS_KEY, JSON.stringify([...publishers, publisher]));
  },
  getCurrentUser: (): Publisher | null => {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  },
  setCurrentUser: (user: Publisher | null) => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  },
  fileToBase64: (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  }
};
