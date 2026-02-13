
import React from 'react';
import { 
  PlusCircle, 
  LayoutDashboard, 
  Newspaper, 
  Settings, 
  LogOut, 
  Image as ImageIcon,
  Trash2,
  Edit2,
  CheckCircle,
  Clock
} from 'lucide-react';
import { NewsPost, Publisher, Category } from '../types';
import { CATEGORIES, CATEGORY_ICONS, CATEGORY_LABELS } from '../constants';
import { storage } from '../utils/storage';

interface DashboardProps {
  user: Publisher;
  onLogout: () => void;
  onUpdate: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onUpdate }) => {
  const [activeTab, setActiveTab] = React.useState<'overview' | 'create' | 'manage'>('overview');
  const [posts, setPosts] = React.useState<NewsPost[]>([]);
  
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [category, setCategory] = React.useState<Category>('World');
  const [image, setImage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    const allPosts = storage.getNews();
    setPosts(allPosts.filter(p => p.publisherId === user.id || p.publisherId === 'system'));
  }, [user.id, activeTab]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const base64 = await storage.fileToBase64(e.target.files[0]);
      setImage(base64);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !image) return alert('يرجى ملء جميع الحقول ورفع صورة');
    
    setIsSubmitting(true);
    
    const newPost: NewsPost = {
      id: Date.now().toString(),
      title,
      content,
      category,
      image,
      date: new Date().toISOString(),
      publisherId: user.id,
      publisherName: user.name,
      publisherLogo: user.logo
    };

    const currentNews = storage.getNews();
    storage.saveNews([newPost, ...currentNews]);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setTitle('');
      setContent('');
      setImage(null);
      setActiveTab('manage');
      onUpdate();
    }, 1000);
  };

  const deletePost = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الخبر؟')) {
      const all = storage.getNews();
      const filtered = all.filter(p => p.id !== id);
      storage.saveNews(filtered);
      setPosts(filtered.filter(p => p.publisherId === user.id || p.publisherId === 'system'));
      onUpdate();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row-reverse text-right">
      {/* Sidebar */}
      <aside className="w-full md:w-72 glass border-l border-white/10 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10 px-2 justify-end">
          <h2 className="text-xl font-bold text-white tracking-tight">مركز الناشر</h2>
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center neon-accent">
            <LayoutDashboard className="text-white w-6 h-6" />
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center justify-end gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'overview' ? 'bg-blue-600 text-white neon-accent' : 'text-slate-400 hover:bg-white/5'}`}
          >
            نظرة عامة
            <LayoutDashboard className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveTab('create')}
            className={`w-full flex items-center justify-end gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'create' ? 'bg-blue-600 text-white neon-accent' : 'text-slate-400 hover:bg-white/5'}`}
          >
            إنشاء خبر
            <PlusCircle className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveTab('manage')}
            className={`w-full flex items-center justify-end gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'manage' ? 'bg-blue-600 text-white neon-accent' : 'text-slate-400 hover:bg-white/5'}`}
          >
            أخباري المنشورة
            <Newspaper className="w-5 h-5" />
          </button>
          <button className="w-full flex items-center justify-end gap-3 px-4 py-3 rounded-2xl text-slate-400 hover:bg-white/5 transition-all">
            الإعدادات
            <Settings className="w-5 h-5" />
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <div className="flex items-center gap-3 px-2 mb-6 flex-row-reverse">
            <img src={user.logo} className="w-10 h-10 rounded-full border border-white/20 object-cover" alt="" />
            <div className="flex flex-col overflow-hidden text-right">
              <span className="text-sm font-bold text-white truncate">{user.name}</span>
              <span className="text-xs text-slate-500 truncate">{user.email}</span>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-end gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all"
          >
            تسجيل الخروج
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto max-h-screen">
        {activeTab === 'overview' && (
          <div className="animate-fade-in">
            <header className="mb-10 text-right">
              <h1 className="text-4xl font-extrabold text-white mb-2">مرحباً بك، {user.name}!</h1>
              <p className="text-slate-400">إليك نظرة على نشاطك الإخباري الأخير.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="glass p-8 rounded-3xl border border-white/10 text-right">
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-4 mr-0 ml-auto">
                  <Newspaper className="text-blue-500 w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{posts.length}</div>
                <div className="text-sm text-slate-400">إجمالي المنشورات</div>
              </div>
              <div className="glass p-8 rounded-3xl border border-white/10 text-right">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-4 mr-0 ml-auto">
                  <CheckCircle className="text-emerald-500 w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">نشط</div>
                <div className="text-sm text-slate-400">حالة القناة</div>
              </div>
              <div className="glass p-8 rounded-3xl border border-white/10 text-right">
                <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-4 mr-0 ml-auto">
                  <Clock className="text-amber-500 w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">تحديث</div>
                <div className="text-sm text-slate-400">آخر ظهور اليوم</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'create' && (
          <div className="animate-fade-in max-w-4xl mx-auto text-right">
            <header className="mb-10">
              <h1 className="text-4xl font-extrabold text-white mb-2">كتابة خبر جديد</h1>
              <p className="text-slate-400">صغ قصة ملهمة لجمهورك.</p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="glass p-8 rounded-[40px] border border-white/10 space-y-8">
                <div>
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">عنوان الخبر</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="عنوان جذاب ومختصر..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-xl font-bold text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-right"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">الصورة البارزة</label>
                    <div className="relative">
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="news-img" />
                      <label htmlFor="news-img" className="w-full bg-white/5 border border-white/10 border-dashed rounded-2xl py-4 px-6 flex items-center justify-center gap-3 text-slate-400 cursor-pointer hover:bg-white/10 transition-all">
                        {image ? <span className="text-emerald-400 font-medium">تم رفع الصورة</span> : <><ImageIcon className="w-5 h-5" /> رفع صورة</>}
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">التصنيف</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all cursor-pointer text-right"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat} className="bg-slate-900">{CATEGORY_LABELS[cat]}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">محتوى الخبر</label>
                  <textarea
                    rows={8}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="اكتب تفاصيل الخبر هنا..."
                    className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 px-6 text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none text-right"
                  ></textarea>
                </div>
              </div>

              <div className="flex justify-start gap-4 flex-row-reverse">
                <button disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-12 py-4 rounded-2xl transition-all shadow-xl shadow-blue-900/20 active:scale-95 disabled:opacity-50">
                  {isSubmitting ? 'جاري النشر...' : 'نشر الخبر الآن'}
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
