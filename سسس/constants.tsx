
import React from 'react';
import { 
  Globe, 
  ShieldAlert, 
  Cpu, 
  TrendingUp, 
  Trophy, 
  Music, 
  HeartPulse 
} from 'lucide-react';
import { Category } from './types';

export const CATEGORIES: Category[] = ['World', 'Politics', 'Technology', 'Business', 'Sports', 'Entertainment', 'Health'];

export const CATEGORY_LABELS: Record<Category, string> = {
  World: 'عالمي',
  Politics: 'سياسة',
  Technology: 'تكنولوجيا',
  Business: 'أعمال',
  Sports: 'رياضة',
  Entertainment: 'ترفيه',
  Health: 'صحة',
};

export const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  World: <Globe className="w-4 h-4" />,
  Politics: <ShieldAlert className="w-4 h-4" />,
  Technology: <Cpu className="w-4 h-4" />,
  Business: <TrendingUp className="w-4 h-4" />,
  Sports: <Trophy className="w-4 h-4" />,
  Entertainment: <Music className="w-4 h-4" />,
  Health: <HeartPulse className="w-4 h-4" />,
};

export const PUBLISHER_SECRET_CODE = 'saitro2009promax';

export const DEFAULT_POSTS: any[] = [
  {
    id: '1',
    title: 'مستقبل الحوسبة الكمية: ما وراء حدود البتات التقليدية',
    content: 'حقق العلماء طفرة في التماسك الكمي، مما يمهد الطريق لبتات كمية مستقرة يمكنها العمل في درجة حرارة الغرفة. قد يحدث هذا الاكتشاف ثورة في صناعات عديدة من علم الأدوية إلى النمذجة المالية.',
    image: 'https://picsum.photos/800/600?random=1',
    category: 'Technology',
    date: new Date().toISOString(),
    publisherId: 'system',
    publisherName: 'تيك ديلي',
    publisherLogo: 'https://picsum.photos/100/100?random=10'
  },
  {
    id: '2',
    title: 'الأسواق العالمية تتفاعل مع سياسة الطاقة المستدامة الجديدة',
    content: 'شهدت الأسواق تحولاً كبيراً بعد إعلان دول مجموعة العشرين عن إطار موحد لضريبة الكربون. ارتفعت أسهم الطاقة المتجددة بينما واجهت استثمارات الوقود الأحفوري التقليدية تدقيقاً متزايداً.',
    image: 'https://picsum.photos/800/600?random=2',
    category: 'Business',
    date: new Date().toISOString(),
    publisherId: 'system',
    publisherName: 'عالم المال',
    publisherLogo: 'https://picsum.photos/100/100?random=11'
  },
  {
    id: '3',
    title: 'دوري أبطال أوروبا: الفريق غير المرشح يحقق فوزاً تاريخياً',
    content: 'في تحول مذهل للأحداث، تمكن الوافدون الجدد للبطولة من هزيمة حامل اللقب في ركلات الترجيح التي ستظل خالدة في الأذهان لعقود طويلة.',
    image: 'https://picsum.photos/800/600?random=3',
    category: 'Sports',
    date: new Date().toISOString(),
    publisherId: 'system',
    publisherName: 'نبض الرياضة',
    publisherLogo: 'https://picsum.photos/100/100?random=12'
  }
];
