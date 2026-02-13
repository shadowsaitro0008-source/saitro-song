
import React from 'react';
import { Calendar, ChevronLeft } from 'lucide-react';
import { NewsPost } from '../types';
import { CATEGORY_ICONS, CATEGORY_LABELS } from '../constants';

interface NewsCardProps {
  post: NewsPost;
  onClick: () => void;
}

const NewsCard: React.FC<NewsCardProps> = ({ post, onClick }) => {
  const formattedDate = new Date(post.date).toLocaleDateString('ar-EG', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div 
      onClick={onClick}
      className="group relative glass rounded-[32px] overflow-hidden hover:border-blue-500/40 transition-all duration-500 cursor-pointer animate-fade-in flex flex-col"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-blue-600/80 backdrop-blur-xl text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-2xl">
          {CATEGORY_ICONS[post.category]}
          {CATEGORY_LABELS[post.category]}
        </div>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-1 text-right">
        <div className="flex items-center gap-4 mb-4 justify-end">
          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-widest">
            {formattedDate}
            <Calendar className="w-3.5 h-3.5 text-blue-500" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
          {post.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 opacity-80">
          {post.content}
        </p>

        {/* Footer info */}
        <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between flex-row-reverse">
          <div className="flex items-center gap-3 flex-row-reverse">
            <div className="w-10 h-10 rounded-2xl overflow-hidden border border-white/10 p-0.5 bg-slate-900">
              <img src={post.publisherLogo} alt={post.publisherName} className="w-full h-full object-cover rounded-[14px]" />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">الناشر</span>
              <span className="text-sm text-white font-extrabold">{post.publisherName}</span>
            </div>
          </div>
          
          <div className="w-10 h-10 rounded-2xl bg-white/5 group-hover:bg-blue-600 flex items-center justify-center transition-all duration-300">
            <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
