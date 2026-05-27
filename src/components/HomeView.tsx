import { BookOpen, GraduationCap, Map, Megaphone } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  onNavChange: (tab: string) => void;
}

export default function HomeView({ onNavChange }: HomeViewProps) {
  const quickLinks = [
    {
      id: 'admissions',
      title: '입학안내',
      description: '모집 요강 & 전형 정보',
      icon: GraduationCap,
      color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/20',
    },
    {
      id: 'colleges',
      title: '학과소개',
      description: '단과대학 및 어문학부 가이드',
      icon: BookOpen,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20',
    },
    {
      id: 'campus',
      title: '캠퍼스 라이프',
      description: '조경 안내 및 편의시설 가이드',
      icon: Map,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20',
    },
    {
      id: 'notices',
      title: '공지사항',
      description: '최신 안내 & 교내 학사 일정',
      icon: Megaphone,
      color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/20',
    },
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      {/* Hero Section */}
      <section
        id="cju-home-hero"
        className="relative w-full h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden shadow-md group border border-slate-100 dark:border-slate-800"
      >
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWluTSYFF6-RRLZ0yHGfUfQy1Refas8X6jH7n4eFk5j6IsbrelCYtW2oOWW281JDIl4sCNKZpV-X1YQiUMfCHQGdornRerH4DXc-Xx_rDxq0bI7EkJ3i0PljUQWzoysKhjJW31OYT94w2mUg1_LfkGYBDClKU2W_LOWAT0109ZSYK6wKGDnjAKOhGJpuydhZrP9z21m-hRBIOxi4xItscBWGYtRgUC6V71f_WCnyV62q2Eby9HNMsfUnUNXGQsMdn8wlI6OYFLlR8"
          alt="Cheongju University Campus"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        {/* Gradient Overlay based on brand guidelines */}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/40 to-transparent" />

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 p-6 md:p-14 w-full flex flex-col items-start gap-4 z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-1.5"
          >
            <span className="text-secondary-fixed text-xs font-bold bg-secondary-container/95 dark:secondary-container-highest px-3 py-1 rounded-full w-max text-on-secondary-container shadow-xs">
              Cheongju University Portal
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-black text-white leading-tight md:leading-snug text-balance">
              미래를 선도하는
              <br />
              글로벌 <span className="text-secondary-container">창의인재</span> 양성
            </h2>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            onClick={() => onNavChange('admissions')}
            className="bg-secondary-container text-on-secondary-container font-sans text-xs md:text-sm font-bold px-6 py-3 rounded-full hover:bg-secondary-fixed-dim hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 outline-none shadow-md mt-2 cursor-pointer flex items-center gap-1"
          >
            입학 안내 바로가기
            <span className="text-base font-bold">→</span>
          </motion.button>
        </div>
      </section>

      {/* Quick Links (Bento Grid) as requested */}
      <section className="space-y-6">
        <div className="flex flex-col">
          <h3 className="font-sans text-xl md:text-2xl font-black text-primary dark:text-sky-300">포털 주요 메뉴</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">청주대학교의 주요 전형 및 대학 정보를 한눈에 만나보세요.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <motion.button
                key={link.id}
                whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(21, 84, 153, 0.08)' }}
                onClick={() => onNavChange(link.id)}
                className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-[0_4px_15px_rgba(21,84,153,0.03)] border border-slate-100 dark:border-slate-700/50 flex flex-col items-center justify-center text-center gap-4 transition-all group outline-none focus:ring-2 focus:ring-primary h-full cursor-pointer"
              >
                <div className={`p-4 rounded-xl transition-colors duration-300 ${link.color} text-primary`}>
                  <Icon className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary dark:group-hover:text-sky-300 transition-colors">
                    {link.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                    {link.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Video / Virtual Campus Introduction Card */}
      <section className="bg-gradient-to-r from-deep-navy via-primary to-primary-container text-white p-6 md:p-10 rounded-2xl shadow-level-1 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(254,183,0,0.12),transparent_60%)] pointer-events-none" />
        <div className="space-y-3 relative z-10">
          <span className="inline-block px-2.5 py-0.5 rounded bg-amber-500 text-[10px] font-bold text-white tracking-widest uppercase">
            CJU Virtual Tour
          </span>
          <h3 className="font-sans text-lg md:text-xl font-bold">도심 속 친자연적 힐링 캠퍼스</h3>
          <p className="text-xs text-sky-100 max-w-lg leading-relaxed">
            속리산의 맑은 기운이 가득한 오창 우암산 아래 펼처진 수려한 캠퍼스 풍경과 쾌적한 최첨단 편의 학업 시설들을 VR 파노라마와 가상 지도를 통하여 미리 방문하실 수 있습니다.
          </p>
        </div>
        <button
          onClick={() => onNavChange('campus')}
          className="bg-white text-primary hover:bg-slate-50 font-sans text-xs font-bold px-5 py-2.5 rounded-lg shrink-0 transition-colors duration-200 shadow-sm relative z-10 cursor-pointer"
        >
          캠퍼스 투어하기
        </button>
      </section>
    </div>
  );
}
