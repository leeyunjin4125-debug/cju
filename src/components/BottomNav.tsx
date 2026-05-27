import { BookOpen, GraduationCap, Home, Landmark, Megaphone, MapPin } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const navItems = [
    { id: 'home', label: '홈', icon: Home, highlightColor: 'bg-secondary-container text-on-secondary-container' },
    { id: 'admissions', label: '입학안내', icon: GraduationCap, highlightColor: 'bg-secondary-container text-on-secondary-container' },
    { id: 'colleges', label: '학사정보', icon: BookOpen, highlightColor: 'bg-secondary-container text-on-secondary-container' },
    { id: 'campus', label: '캠퍼스', icon: MapPin, highlightColor: 'bg-secondary-container text-on-secondary-container' },
    { id: 'notices', label: '공지사항', icon: Megaphone, highlightColor: 'bg-secondary-container text-on-secondary-container' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800 flex justify-around items-center px-1 py-1.5 shadow-lg rounded-t-2xl">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 outline-none flex-1 py-1 ${
              isActive
                ? 'scale-100 font-black text-primary dark:text-sky-400'
                : 'scale-[0.95] text-slate-500 dark:text-slate-400 hover:text-primary'
            }`}
            id={`bottom-nav-${item.id}`}
          >
            {isActive ? (
              <div className="bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 flex flex-col items-center justify-center shadow-xs">
                <Icon className="w-5 h-5 shrink-0" />
                <span className="text-[9px] mt-0.5 font-bold tracking-tight">{item.label}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <Icon className="w-5 h-5 opacity-75" />
                <span className="text-[10px] mt-1 font-medium tracking-tight">{item.label}</span>
              </div>
            )}
          </button>
        );
      })}
    </nav>
  );
}
