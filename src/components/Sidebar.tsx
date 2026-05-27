import { BookOpen, HelpCircle, Landmark, MapPin, Megaphone, Phone, School, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ isOpen, onClose, activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'home', label: '대학 홈', icon: Landmark },
    { id: 'admissions', label: '입학 안내', icon: School },
    { id: 'colleges', label: '대학/단과대학', icon: BookOpen },
    { id: 'campus', label: '캠퍼스 라이프', icon: MapPin },
    { id: 'notices', label: '공지사항 & 행사', icon: Megaphone },
  ];

  return (
    <>
      {/* Background Dim Backdrop on Mobile when open */}
      <div
        className={`fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-40 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Main Drawer Container */}
      <aside
        id="cju-drawer"
        className={`fixed md:sticky top-0 left-0 h-full w-72 md:w-64 max-w-[85vw] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 md:z-30 flex flex-col py-6 transition-transform duration-300 transform md:transform-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header inside Sidebar */}
        <div className="flex justify-between items-center px-6 mb-6">
          <div className="flex flex-col">
            <h2 className="font-sans text-lg font-bold text-primary dark:text-sky-400">CJU 전체메뉴</h2>
            <span className="text-[10px] text-slate-400 font-mono">Cheongju University</span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500"
            aria-label="메뉴 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto px-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 text-left outline-none ${
                  isActive
                    ? 'text-primary dark:text-sky-400 bg-slate-100 dark:bg-slate-800/80 font-bold shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-primary dark:hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-primary dark:text-sky-400' : 'text-slate-400 dark:text-slate-500'}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Support Info inside Drawer */}
        <div className="px-6 pt-4 border-t border-slate-100 dark:border-slate-800/60 mt-auto">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40">
            <h4 className="text-xs font-semibold text-primary dark:text-sky-400 flex items-center gap-1 mb-1.5">
              <Phone className="w-3.5 h-3.5" />
              <span>입학 지원처</span>
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold mb-1">043-229-8114</p>
            <p className="text-[10px] text-slate-400 line-height-[1.4]">청석빌린지캠퍼스 1층</p>
          </div>
        </div>
      </aside>
    </>
  );
}
