
import React from 'react';
import { Mail, Lock, User, Upload, ArrowLeft, TrendingUp } from 'lucide-react';
import Navbar from './components/Navbar';
import NewsCard from './components/NewsCard';
import SecretModal from './components/SecretModal';
import Dashboard from './components/Dashboard';
import { ViewState, NewsPost, Publisher, Category } from './types';
import { storage } from './utils/storage';
import { CATEGORY_LABELS } from './constants';

const App: React.FC = () => {
  const [view, setView] = React.useState<ViewState>('visitor');
  const [currentUser, setCurrentUser] = React.useState<Publisher | null>(null);
  const [news, setNews] = React.useState<NewsPost[]>([]);
  const [filteredNews, setFilteredNews] = React.useState<NewsPost[]>([]);
  
  const [showSecretModal, setShowSecretModal] = React.useState(false);
  const [authMode, setAuthMode] = React.useState<'login' | 'signup'>('login');
  
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<Category | null>(null);

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [logo, setLogo] = React.useState<string | null>(null);

  React.useEffect(() => {
    const data = storage.getNews();
    setNews(data);
    setFilteredNews(data);
    const user = storage.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setView('dashboard');
    }
  }, []);

  React.useEffect(() => {
    let result = [...news];
    if (selectedCategory) result = result.filter(p => p.category === selectedCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q));
    }
    setFilteredNews(result);
  }, [searchQuery, selectedCategory, news]);

  const handlePublisherBtn = () => currentUser ? setView('dashboard') : setShowSecretModal(true);
  const handleSecretSuccess = () => { setShowSecretModal(false); setView('auth'); };
  
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setLogo(await storage.fileToBase64(e.target.files[0]));
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'signup') {
      if (!name || !email || !password || !logo) return alert('يرجى ملء جميع الحقول');
      const newUser = { id: Date.now().toString(), name, email, logo, password };
      storage.savePublisher(newUser); storage.setCurrentUser(newUser); setCurrentUser(newUser); setView('dashboard');
    } else {
      const publishers = storage.getPublishers();
      const found = publishers.find(p => p.email === email && p.password === password);
      if (found) { storage.setCurrentUser(found); setCurrentUser(found); setView('dashboard'); }
      else alert('بيانات الدخول غير صحيحة');
    }
  };

  if (view === 'dashboard' && currentUser) return <Dashboard user={currentUser} onLogout={() => { storage.setCurrentUser(null); setCurrentUser(null); setView('visitor'); }} onUpdate={() => setNews(storage.getNews())} />;

  if (view === 'auth') return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 animate-fade-in text-right">
      <div className="absolute top-8 right-8">
        <button onClick={() => setView('visitor')} className="text-slate-400 hover:text-white flex items-center gap-2">العودة للموقع</button>
      </div>
      <div className="max-w-xl w-full glass p-10 rounded-[40px] border border-white/10">
        <h2 className="text-3xl font-extrabold text-white mb-2 text-center">{authMode === 'login' ? 'مرحباً بك مجدداً' : 'انضم كـناشر'}</h2>
        <form onSubmit={handleAuth} className="space-y-6 mt-10">
          {authMode === 'signup' && (
            <>
              <div className="flex flex-col items-center gap-4 mb-8">
                <div className="relative w-24 h-24 rounded-3xl bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden">
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="absolute inset-0 opacity-0 z-10 cursor-pointer" />
                  {logo ? <img src={logo} className="w-full h-full object-cover" alt="" /> : <Upload className="text-slate-500 w-8 h-8" />}
                </div>
                <span className="text-xs text-slate-500 font-bold">رفع شعار القناة</span>
              </div>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="اسم الناشر (مثلاً: أخبار تيك)" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-right" />
            </>
          )}
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-right" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="كلمة المرور" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-right" />
          <button className="w-full bg-blue-600 py-4 rounded-2xl text-white font-bold">{authMode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}</button>
        </form>
        <button onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} className="w-full mt-6 text-slate-400 text-sm">{authMode === 'login' ? 'ليس لديك حساب؟ سجل الآن' : 'لديك حساب بالفعل؟ سجل دخولك'}</button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen text-right">
      <Navbar onSearch={setSearchQuery} onFilter={setSelectedCategory} selectedCategory={selectedCategory} />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!searchQuery && !selectedCategory && filteredNews.length > 0 && (
          <div className="mb-16 animate-fade-in">
            <div className="relative h-[550px] rounded-[48px] overflow-hidden group cursor-pointer shadow-2xl">
              <img src={filteredNews[0].image} className="w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-0 right-0 p-8 md:p-16 max-w-3xl text-right">
                <span className="px-4 py-1.5 bg-blue-600 rounded-full text-xs font-bold mb-6 inline-block">خبر رئيسي</span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">{filteredNews[0].title}</h1>
                <p className="text-lg text-slate-300 mb-8 line-clamp-2">{filteredNews[0].content}</p>
                <div className="flex items-center gap-4 justify-end">
                  <button className="flex items-center gap-2 text-white font-bold hover:text-blue-400 transition-colors">اقرأ المزيد <ArrowLeft className="w-5 h-5" /></button>
                  <div className="flex items-center gap-3 glass px-4 py-2 rounded-2xl border border-white/10">
                    <span className="text-white font-bold">{filteredNews[0].publisherName}</span>
                    <img src={filteredNews[0].publisherLogo} className="w-8 h-8 rounded-full object-cover" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="flex items-center justify-between mb-10 flex-row-reverse">
          <h2 className="text-3xl font-bold text-white">{selectedCategory ? CATEGORY_LABELS[selectedCategory] : searchQuery ? `نتائج البحث عن "${searchQuery}"` : 'آخر الأخبار'}</h2>
          <span className="text-xs font-bold uppercase text-slate-500 tracking-widest">محدث الآن</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((post, index) => (!searchQuery && !selectedCategory && index === 0) ? null : <NewsCard key={post.id} post={post} onClick={() => {}} />)}
        </div>
      </main>
      <footer className="glass border-t border-white/10 pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
           <div className="flex items-center gap-3 mb-8">
            <span className="text-2xl font-extrabold tracking-tighter text-white">سـايـتـرو<span className="text-blue-500">نـيـوز</span></span>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center neon-accent"><TrendingUp className="text-white w-6 h-6" /></div>
          </div>
          <p className="text-slate-400 text-sm text-center max-w-md mb-12">المنصة الرائدة للأخبار العالمية الموثوقة. تغطية شاملة على مدار الساعة بأحدث التقنيات.</p>
          <button onClick={handlePublisherBtn} className="group flex items-center gap-2 px-10 py-3 glass rounded-full border border-white/10 hover:border-blue-500/50 transition-all text-slate-400 hover:text-white">
            <span>مسؤول النشر</span>
            <Lock className="w-4 h-4" />
          </button>
          <p className="mt-12 text-slate-600 text-xs">© {new Date().getFullYear()} سـايـتـرو ميديا. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
      <SecretModal isOpen={showSecretModal} onClose={() => setShowSecretModal(false)} onSuccess={handleSecretSuccess} />
    </div>
  );
};

export default App;
