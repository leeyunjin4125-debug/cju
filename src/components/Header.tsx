import { Menu, Search, X } from 'lucide-react';
import React, { useState, FormEvent } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onMenuClick: () => void;
  onSearchToggle: (open: boolean) => void;
}

export default function Header({ activeTab, setActiveTab, onMenuClick, onSearchToggle }: HeaderProps) {
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchToggle(true);
      // Trigger temporary filter or notifications
    }
  };

  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'admissions', label: '입학안내' },
    { id: 'colleges', label: '학사정보' },
    { id: 'campus', label: '캠퍼스' },
    { id: 'notices', label: '공지사항' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full h-14 md:h-16 bg-white dark:bg-slate-900 border-b border-light/60 dark:border-slate-800 z-50 flex justify-between items-center px-4 md:px-10 shadow-sm transition-all duration-300">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 text-primary dark:text-sky-400 hover:bg-surface-container-low dark:hover:bg-slate-800 transition-colors rounded-full active:scale-95"
          aria-label="메뉴 열기"
          id="mobile-menu-btn"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Brand */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2 text-left focus:outline-none focus:ring-2 focus:ring-primary rounded-md"
        >
          <h1 className="font-sans text-xl md:text-2xl font-black text-primary dark:text-sky-400 tracking-tight flex items-center gap-1.5">
            <span className="text-2xl md:text-3xl text-secondary inline-block">CJU</span>
            <span className="border-l border-slate-300 pl-2 text-[18px] md:text-xl text-primary font-bold">청주대학교</span>
          </h1>
        </button>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8 h-full">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative font-sans text-sm font-semibold h-full px-2 flex items-center transition-all duration-200 outline-none ${
                isActive
                  ? 'text-primary dark:text-sky-400'
                  : 'text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-sky-300'
              }`}
              id={`nav-item-${item.id}`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span className="absolute bottom-0 left-0 w-full h-[3px] bg-primary dark:bg-sky-400 rounded-t-sm" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Right Tools Button */}
      <div className="flex items-center gap-1.5 relative">
        {showSearchBox ? (
          <form
            onSubmit={handleSearchSubmit}
            className="absolute right-10 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700/60 shadow-lg rounded-full px-3 py-1.5 flex items-center gap-1.5 w-60 z-20 animate-fade-in"
          >
            <input
              type="text"
              placeholder="대학소개, 수시모집 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs text-on-surface dark:text-slate-100 bg-transparent outline-none py-0.5"
              autoFocus
            />
            <button
              type="button"
              onClick={() => {
                setShowSearchBox(false);
                setSearchQuery('');
              }}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full"
            >
              <X className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </form>
        ) : null}

        <button
          onClick={() => setShowSearchBox(!showSearchBox)}
          className="p-2 text-primary dark:text-sky-400 hover:bg-surface-container-low dark:hover:bg-slate-800 transition-colors rounded-full active:scale-95"
          aria-label="통합 검색"
          id="global-search-btn"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
