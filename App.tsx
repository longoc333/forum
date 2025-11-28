import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './components/ThemeContext';
import ForumView from './components/ForumView';
import ChatWidget from './components/ChatWidget';
import AuthModal from './components/AuthModal';
import { User, ThemeColor } from './types';
import { Menu, Search, Bell, User as UserIcon, LogOut, Shield } from 'lucide-react';

const Header: React.FC<{ 
  user: User | null; 
  onAuthClick: () => void; 
  onLogout: () => void;
}> = ({ user, onAuthClick, onLogout }) => {
  const { isDark, toggleDarkMode, primaryColor } = useTheme();

  const getHeaderColor = () => {
    // Keep header dark or specialized based on theme? Let's make it clean dark/white
    return 'bg-white dark:bg-cardbg';
  };
  
  const getLogoColor = () => {
     switch(primaryColor) {
      case ThemeColor.GROVE: return 'text-emerald-500';
      case ThemeColor.BALLAS: return 'text-purple-600';
      case ThemeColor.VAGOS: return 'text-yellow-500';
      case ThemeColor.COP: return 'text-blue-600';
      default: return 'text-emerald-500';
    }
  };

  return (
    <header className={`sticky top-0 z-40 w-full ${getHeaderColor()} border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left: Logo & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button className="md:hidden text-gray-500 dark:text-gray-300">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2 select-none">
             <Shield className={`w-8 h-8 ${getLogoColor()}`} fill="currentColor" fillOpacity={0.2} />
             <span className="text-2xl font-black tracking-tighter dark:text-white">
                LSVN-<span className={getLogoColor()}>GT</span>
             </span>
          </div>
        </div>

        {/* Center: Search (Hidden on small mobile) */}
        <div className="hidden md:flex flex-1 max-w-lg mx-8 relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm bài viết, thành viên..." 
            className="w-full bg-gray-100 dark:bg-darkbg text-gray-900 dark:text-gray-200 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 transition-all"
          />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Quick Theme Toggle if user is lazy */}
          <button 
            onClick={toggleDarkMode}
            className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
          >
            {isDark ? '🌙' : '☀️'}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full relative">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="flex items-center gap-2 pl-2 border-l border-gray-200 dark:border-gray-700">
                <img src={user.avatar} alt={user.username} className="w-8 h-8 rounded-full border border-gray-300" />
                <div className="hidden sm:block text-sm">
                   <p className="font-bold dark:text-white leading-none">{user.username}</p>
                   <p className="text-xs text-gray-500 uppercase">{user.role}</p>
                </div>
              </div>
              
              <button onClick={onLogout} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full" title="Đăng xuất">
                 <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onAuthClick}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-white transition transform hover:scale-105 ${getLogoColor().replace('text-', 'bg-')}`}
            >
              <UserIcon size={18} />
              <span>Tài Khoản</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

const HeroBanner = () => {
    const { primaryColor } = useTheme();
    
    const getGradient = () => {
        switch(primaryColor) {
            case ThemeColor.GROVE: return 'from-emerald-900/80 to-emerald-600/20';
            case ThemeColor.BALLAS: return 'from-purple-900/80 to-purple-600/20';
            case ThemeColor.VAGOS: return 'from-yellow-900/80 to-yellow-600/20';
            case ThemeColor.COP: return 'from-blue-900/80 to-blue-600/20';
            default: return 'from-gray-900/80 to-gray-600/20';
        }
    }

    return (
        <div className="relative h-64 md:h-80 w-full overflow-hidden">
            {/* Background Image with Overlay */}
            <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('https://picsum.photos/seed/gta/1200/400?grayscale')` }}
            >
                 <div className={`absolute inset-0 bg-gradient-to-r ${getGradient()}`}></div>
            </div>
            
            <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center">
                <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg mb-2">
                    WELCOME TO LOS SANTOS
                </h1>
                <p className="text-gray-200 text-lg md:text-xl max-w-2xl drop-shadow-md">
                    Cộng đồng Roleplay Việt Nam chất lượng cao. Nhập vai, kết bạn và xây dựng đế chế của riêng bạn.
                </p>
            </div>
        </div>
    )
}

const AppContent: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header 
        user={user} 
        onAuthClick={() => setShowAuth(true)} 
        onLogout={() => setUser(null)}
      />
      
      <main className="flex-1">
        <HeroBanner />
        <ForumView />
      </main>

      <footer className="bg-white dark:bg-cardbg border-t border-gray-200 dark:border-gray-800 py-8 text-center text-sm text-gray-500">
        <p>&copy; 2024 LSVN-GT Roleplay. All rights reserved.</p>
        <p className="mt-2">San Andreas is a trademark of Rockstar Games.</p>
      </footer>

      <ChatWidget />
      
      <AuthModal 
        isOpen={showAuth} 
        onClose={() => setShowAuth(false)} 
        onLoginSuccess={(u) => setUser(u)}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;