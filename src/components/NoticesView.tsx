import { Calendar, ChevronRight, Eye, Grid3X3, List, Megaphone, Search, Share2, Printer, X, Check } from 'lucide-react';
import React, { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NOTICES } from '../data';
import { Notice } from '../types';

export default function NoticesView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<'row' | 'grid' | 'dense'>('row');
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  // Simulated share state
  const [sharedNoticeId, setSharedNoticeId] = useState<string | null>(null);

  // Filter conditions
  const filteredNotices = NOTICES.filter((item) => {
    const matchesCategory = selectedCategory === '전체' || item.category === selectedCategory;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleShare = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.href}#notice=${id}`);
    setSharedNoticeId(id);
    setTimeout(() => setSharedNoticeId(null), 2500);
  };

  const handlePrint = (e: MouseEvent) => {
    e.stopPropagation();
    window.print();
  };

  const categories = ['전체', '공지사항', '행사', '학사'];

  // Identify first highlighted article as recommendation
  const recommendationNotice = NOTICES.find((n) => n.highlighted && n.id !== 'notice-featured') || NOTICES[0];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Notice Page Header */}
      <header className="space-y-2">
        <h2 className="font-sans text-2xl md:text-4xl font-black text-primary dark:text-sky-300">공지사항 및 행사</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">청주대학교의 최신 소식과 다양한 행사 정보를 실시간으로 신속히 확인하세요.</p>
      </header>

      {/* Recommended Hero Notice Panel (Top Featured Story) */}
      {selectedCategory === '전체' && !searchQuery && (
        <article
          onClick={() => setSelectedNotice(recommendationNotice)}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-level-1 border border-slate-100 dark:border-slate-700/60 overflow-hidden flex flex-col lg:flex-row group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 outline-none focus:ring-2 focus:ring-primary"
        >
          <div className="relative aspect-video lg:aspect-auto lg:w-[45%] h-52 lg:h-auto overflow-hidden bg-slate-50">
            <img
              src={recommendationNotice.image}
              alt={recommendationNotice.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1 rounded-full bg-primary/95 text-white font-sans text-[10px] font-bold shadow-sm">
                추천 뉴스
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900/85 text-amber-400 font-sans text-[10px] font-bold">
                {recommendationNotice.category}
              </span>
            </div>
          </div>
          <div className="flex flex-col p-6 md:p-8 justify-between lg:w-[55%]">
            <div className="space-y-3">
              <h3 className="font-sans text-lg md:text-xl font-black text-slate-800 dark:text-slate-100 leading-snug group-hover:text-primary dark:group-hover:text-sky-300 transition-colors">
                {recommendationNotice.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                {recommendationNotice.content}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-50 dark:border-slate-700/40 pt-4 mt-6">
              <time className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{recommendationNotice.date}</span>
              </time>
              <span className="font-semibold text-slate-500 dark:text-slate-300">{recommendationNotice.author}</span>
            </div>
          </div>
        </article>
      )}

      {/* Control Navigation Filters & Settings Panels */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-4">
        {/* Category filtering chips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSel = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  isSel
                    ? 'bg-primary dark:bg-sky-500 text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100/80'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search input + Layout switcher buttons */}
        <div className="flex items-center gap-3 w-full md:w-auto relative">
          <div className="relative w-full md:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="공지사항 내용 또는 작성부서 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-sans text-xs rounded-full pl-9 pr-4 py-2 outline-none focus:ring-1 focus:ring-primary placeholder:text-slate-400"
              id="notice-filter-input"
            />
          </div>

          <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 shrink-0 select-none">
            <button
              onClick={() => setLayoutMode('row')}
              aria-label="리스트 보기"
              className={`p-1.5 rounded transition-colors ${
                layoutMode === 'row' ? 'bg-primary text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayoutMode('grid')}
              aria-label="그리드 보기"
              className={`p-1.5 rounded transition-colors ${
                layoutMode === 'grid' ? 'bg-primary text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayoutMode('dense')}
              aria-label="조밀하게 보기"
              className={`p-1.5 rounded transition-colors ${
                layoutMode === 'dense' ? 'bg-primary text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Notice Feed layout rendered dynamically to support mockup styles */}
      <section className="space-y-4">
        {layoutMode === 'row' && (
          <div className="flex flex-col gap-4">
            {filteredNotices.map((notice) => (
              <article
                key={notice.id}
                onClick={() => setSelectedNotice(notice)}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-[0_4px_15px_rgba(21,84,153,0.015)] border border-slate-100 dark:border-slate-700/60 overflow-hidden flex flex-row group cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-200"
              >
                <div className="w-24 h-24 sm:w-36 sm:h-36 shrink-0 bg-slate-50 relative overflow-hidden">
                  <img src={notice.image} alt={notice.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col p-4 sm:p-5 grow justify-between min-w-0">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-block px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-primary dark:text-sky-400 font-sans text-[10px] font-bold">
                        {notice.category}
                      </span>
                      <span className="text-[10px] text-slate-400 hidden sm:inline">• {notice.author}</span>
                    </div>
                    <h4 className="font-sans text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary dark:group-hover:text-sky-300 transition-colors truncate">
                      {notice.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-0 border-slate-50">
                    <time className="flex items-center gap-1 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{notice.date}</span>
                    </time>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="flex items-center gap-1 font-semibold">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{notice.views}</span>
                      </span>
                      <button
                        onClick={(e) => handleShare(notice.id, e)}
                        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-400 hover:text-primary relative transition-colors outline-none"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        {sharedNoticeId === notice.id && (
                          <span className="absolute right-0 bottom-6 bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap shadow-md z-15">
                            경로 복사됨
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {layoutMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredNotices.map((notice) => (
              <article
                key={notice.id}
                onClick={() => setSelectedNotice(notice)}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-level-1 border border-slate-100 dark:border-slate-700/60 overflow-hidden flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <div className="aspect-video w-full bg-slate-100 relative overflow-hidden">
                  <img src={notice.image} alt={notice.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-white/95 dark:bg-slate-800/90 text-primary dark:text-sky-400 text-[10px] font-black px-2 py-0.5 rounded-lg border border-slate-100 pointer-events-none shadow-sm">
                    {notice.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="font-sans text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                      {notice.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-normal">
                      {notice.content}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-3 border-t border-slate-50 dark:border-slate-700-60">
                    <time className="flex items-center gap-1 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{notice.date}</span>
                    </time>
                    <span className="font-semibold text-slate-500">{notice.author}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {layoutMode === 'dense' && (
          <div className="flex flex-col border border-slate-200/60 dark:border-slate-700/60 rounded-xl overflow-hidden shadow-sm">
            {filteredNotices.map((notice) => (
              <article
                key={notice.id}
                onClick={() => setSelectedNotice(notice)}
                className="bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700/60 flex flex-row items-center py-3.5 px-4 group hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-all duration-200 cursor-pointer last:border-b-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-center grow gap-1.5 sm:gap-4 min-w-0 pr-4">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-sans text-[10px] font-black w-max shrink-0">
                    {notice.category}
                  </span>
                  <h4 className="font-sans text-xs sm:text-xs font-bold text-slate-800 dark:text-slate-100 truncate group-hover:text-primary dark:group-hover:text-sky-400">
                    {notice.title}
                  </h4>
                  <time className="font-sans text-[10px] text-slate-400 shrink-0 ml-auto sm:ml-0 font-semibold flex items-center gap-0.5">
                    <Calendar className="w-3 h-3" />
                    <span>{notice.date}</span>
                  </time>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors shrink-0" />
              </article>
            ))}
          </div>
        )}

        {filteredNotices.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            검색 필터에 매칭되는 대학 소식 또는 공지사항 기사가 존재하지 않습니다.
          </div>
        )}
      </section>

      {/* Interactive Article Reading Slide-Over Overlay Drawer */}
      <AnimatePresence>
        {selectedNotice && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
              onClick={() => setSelectedNotice(null)}
            />

            <motion.div
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 25, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[85vh] border border-slate-100 dark:border-slate-800"
            >
              {/* Header with Title */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-800/40 flex justify-between items-center">
                <span className="px-2.5 py-0.5 bg-primary dark:bg-sky-500 text-white font-sans text-[10px] font-bold rounded">
                  {selectedNotice.category}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => handleShare(selectedNotice.id, e)}
                    className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700/80 rounded-full text-slate-400 hover:text-slate-600 transition-colors outline-none relative"
                    title="링크 복사"
                  >
                    <Share2 className="w-4.5 h-4.5" />
                    {sharedNoticeId === selectedNotice.id && (
                      <span className="absolute right-0 bottom-8 bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow-md whitespace-nowrap z-15">
                        링크가 복사되었습니다
                      </span>
                    )}
                  </button>
                  <button
                    onClick={handlePrint}
                    className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700/80 rounded-full text-slate-400 hover:text-slate-600 transition-colors outline-none"
                    title="인쇄"
                  >
                    <Printer className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={() => setSelectedNotice(null)}
                    className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700/80 rounded-full text-slate-400 hover:text-slate-600 transition-colors outline-none"
                    aria-label="안내 닫기"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Scrollable details */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                <div className="space-y-4">
                  <h3 className="font-sans text-xl md:text-2xl font-black text-slate-800 dark:text-slate-100 leading-snug">
                    {selectedNotice.title}
                  </h3>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-slate-100 dark:border-slate-800/80 pb-4">
                    <time className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{selectedNotice.date}</span>
                    </time>
                    <div className="flex items-center gap-4">
                      <span>• <span className="font-bold text-slate-500">{selectedNotice.author}</span></span>
                      <span className="flex items-center gap-1 font-semibold">
                        <Eye className="w-3.5 h-3.5" />
                        <span>조회수 {selectedNotice.views}회</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Article content block */}
                <div className="space-y-6 leading-relaxed">
                  {selectedNotice.image && (
                    <div className="w-full aspect-video rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
                      <img src={selectedNotice.image} alt="Illustrative news backdrop" className="w-full h-full object-cover" />
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line tracking-wide">
                    {selectedNotice.content}
                  </p>
                </div>
              </div>

              {/* Bottom Footer block */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800/80 flex justify-end gap-2.5">
                <button
                  onClick={() => setSelectedNotice(null)}
                  className="bg-primary hover:bg-primary-container dark:bg-sky-500 dark:hover:bg-sky-400 text-white font-sans text-xs font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                >
                  기사 확인 완료
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
