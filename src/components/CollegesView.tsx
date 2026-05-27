import { BookOpen, BookOpenCheck, Brain, Cpu, HeartPulse, Palette, Plane, Search, TrendingUp, X } from 'lucide-react';
import { useState } from 'react';
import { COLLEGES } from '../data';
import { College } from '../types';

export default function CollegesView() {
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [collegeSearch, setCollegeSearch] = useState('');

  const collegeIcons: Record<string, any> = {
    BookOpen: BookOpen,
    TrendingUp: TrendingUp,
    Cpu: Cpu,
    Palette: Palette,
    HeartPulse: HeartPulse,
    Plane: Plane,
  };

  const filteredColleges = COLLEGES.filter((college) => {
    const matchesName = college.name.toLowerCase().includes(collegeSearch.toLowerCase());
    const matchesField = college.fields.some((field) =>
      field.toLowerCase().includes(collegeSearch.toLowerCase())
    );
    return matchesName || matchesField;
  });

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      {/* College Banner Hero */}
      <section
        id="cju-colleges-hero"
        className="relative w-full h-[220px] md:h-[350px] rounded-2xl overflow-hidden shadow-level-1 group flex items-end p-6 md:p-12"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBDuldPwjz9C0F9k8CMSTcoiILLtc4mvJ5GiHPnbhwVjdr50ZQ1gAYIxhjHLmefaI0RkA_63_8B0nTjB87h4LmMLlKXuxpHHlDb2BeIcMWNvAvreLwi5uDMmXZ_r3rD-LHRGsz84XeRgB7vjMAC17IJpZ2FyjUU0jth-Jc9P59JiSBF7jTowceINHubacodcL64qJmEpNbi2UVGmFyFf-NW1kD-lJMNM_f0i3YJgOSdH17-B9cYtnJ3_zFnhaEy2ivYppTZ4yUM21o')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-primary/45 to-transparent" />
        <div className="relative z-10 w-full">
          <div className="flex items-center gap-2 mb-2 md:mb-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-fixed-dim text-on-secondary-fixed font-sans text-[10px] font-bold uppercase shadow-xs">
              Academics
            </span>
          </div>
          <h2 className="font-sans text-2xl md:text-4xl font-black text-white mb-2 leading-tight">단과대학 안내</h2>
          <p className="font-sans text-xs md:text-sm text-sky-100/90 max-w-2xl font-medium leading-relaxed mb-1">
            미래를 선도하는 글로벌 창의인재 양성, 풍부한 실무 융합 교육 인프라를 통하여 당신의 잠재 능력과 가능성을 확장하는 청주대학교의 학과를 소개합니다.
          </p>
        </div>
      </section>

      {/* College Filtering Options */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <h3 className="font-sans text-lg font-black text-primary dark:text-sky-300">소속 대학 가이드</h3>
          <p className="text-xs text-slate-400 dark:text-slate-400">학문 분야 및 키클릭으로 특정 전공을 검색해보실 수도 있습니다.</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="단과대학 또는 학과명 입력 (예: 간호, 호텔...)"
            value={collegeSearch}
            onChange={(e) => setCollegeSearch(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 text-slate-800 dark:text-slate-100 font-sans text-xs rounded-full pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-primary dark:focus:ring-sky-500 transition-all placeholder:text-slate-400"
            id="college-search-input"
          />
        </div>
      </section>

      {/* College List Bento Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredColleges.map((college) => {
          const IconComponent = collegeIcons[college.icon] || BookOpen;
          return (
            <article
              key={college.id}
              onClick={() => setSelectedCollege(college)}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-[0_4px_15px_rgba(21,84,153,0.02)] border border-slate-100 dark:border-slate-700/60 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer relative overflow-hidden outline-none focus:ring-2 focus:ring-primary"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-primary dark:bg-sky-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-primary dark:text-sky-400 mb-6 group-hover:bg-primary dark:group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300">
                <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
              </div>

              <h4 className="font-sans text-base font-black text-slate-800 dark:text-slate-100 mb-2 group-hover:text-primary dark:group-hover:text-sky-400 transition-colors">
                {college.name}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold flex-1 mb-6">
                {college.description}
              </p>

              <div className="flex items-center text-primary dark:text-sky-400 font-sans text-[11px] font-black opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300 mt-auto">
                학과 편성 & 진로 요강 보기 <X className="w-3.5 h-3.5 ml-1 select-none rotate-45 shrink-0" />
              </div>
            </article>
          );
        })}

        {filteredColleges.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400">
            검색 결과에 매칭되는 단과대학 또는 전공 학과가 존재하지 않습니다.
          </div>
        )}
      </section>

      {/* College Details Slide-Over Overlay Modal */}
      {selectedCollege && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs" onClick={() => setSelectedCollege(null)} />

          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-lg shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[85vh] animate-fade-in border border-slate-100 dark:border-slate-800">
            {/* Top Close Panel */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-800/40 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <BookOpenCheck className="w-5 h-5 text-primary dark:text-sky-400" />
                <h3 className="font-sans text-sm font-bold text-slate-800 dark:text-slate-100">{selectedCollege.name} 학사 가이드</h3>
              </div>
              <button
                onClick={() => setSelectedCollege(null)}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-400 hover:text-slate-600 transition-colors outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <div className="space-y-2">
                <h4 className="font-sans text-xl font-black text-primary dark:text-sky-400">{selectedCollege.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  {selectedCollege.details}
                </p>
              </div>

              {/* Programs list */}
              <div className="space-y-3">
                <h5 className="font-sans text-xs font-black text-slate-800 dark:text-slate-200 border-l-[3px] border-primary dark:border-sky-500 pl-2">
                  주요 개설 전형 & 편제 학과
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCollege.fields.map((field, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800/40"
                    >
                      • {field}
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Option */}
              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                <h5 className="font-sans text-xs font-black text-slate-700 dark:text-slate-200">졸업 후 주요 진로 지원</h5>
                <p className="text-[11px] text-slate-400 dark:text-slate-400 leading-relaxed">
                  산학 연계 맞춤 인턴십 프로젝트, 국고 취업 아카데미, 메이저 연계 자격시험 준비반 등 전공 맞춤 역량 패키지를 교내 취업지원 본부에서 체계적으로 자동 보조 지원합니다.
                </p>
              </div>
            </div>

            {/* Bottom Footer block */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800/80 flex justify-end gap-2.5">
              <button
                onClick={() => setSelectedCollege(null)}
                className="bg-primary dark:bg-sky-500 hover:bg-primary-container dark:hover:bg-sky-400 text-white font-sans text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                상세 정보 닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
