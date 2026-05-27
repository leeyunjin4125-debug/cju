import { Award, Compass, Info, MapPin, Landmark, Trophy, Users, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { CAMPUS_FACILITIES } from '../data';
import { CampusFacility } from '../types';

export default function CampusView() {
  const [selectedFacility, setSelectedFacility] = useState<CampusFacility>(CAMPUS_FACILITIES[0]);

  const campusStats = [
    { title: '캠퍼스 거점 면적', value: '476,500 ㎡', desc: '자연 친화 우암산 자락', icon: Compass },
    { title: '누적 졸업 인재', value: '14만 여명', desc: '75년 전통 글로벌 동문', icon: Award },
    { title: '자율 학생 동아리', value: '64개', desc: '자치 보건 및 동아리', icon: Users },
    { title: '캠퍼스 전 주력 빌딩', value: '38개 동', desc: '최신 교육 실습 인프라', icon: Landmark },
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      {/* Campus Hero Intro */}
      <section className="relative w-full h-[200px] md:h-[300px] rounded-2xl overflow-hidden shadow-level-1 group">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBirJP9Q969z1YsUjWrQf7zsmDPZ1swtpbHbTJsgRvi6Wy5DXY-hvRLEH5Y2DLtoRe6uupADm8CL_gWrVIBzkfwqMM5lsdHH5x-1_eUFfKzbmGBXgb2PVse5wPLiWclP-dcIfGXeTbQbAdkzOEKryxls_rkGCZlLFjXburzcCJLKTacHLo_FCPYO6u5kAhX1ZM32KW4SpYELfn1TWLULkUXRM4dg4CUgZgfQXrldzPozCn7fCbPUxzV3ZGHewVctC3EtY3r9Uwoy-Q"
          alt="Cheongju University beautiful building"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/85 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 w-full md:w-2/3 select-none">
          <span className="inline-block w-fit px-3 py-1 mb-3 rounded-full bg-amber-500 text-white font-sans text-[10px] font-bold shadow-sm">
            Campus Life Guide
          </span>
          <h2 className="font-sans text-xl md:text-3xl font-black text-white mb-2 leading-tight">캠퍼스 투어 & 편의시설</h2>
          <p className="font-sans text-xs text-sky-100/90 max-w-sm font-semibold">
            75년의 역사적 정취가 깃든 전통 건축물부터 오창 4차산업 공학 클러스터까지 한눈에 탐색하십시오.
          </p>
        </div>
      </section>

      {/* Campus Stats Numbers */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {campusStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-[0_4px_15px_rgba(21,84,153,0.01)] flex items-center gap-4"
            >
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700 text-primary dark:text-sky-400">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-slate-400 dark:text-slate-400 font-bold">{stat.title}</p>
                <p className="text-sm font-black text-slate-800 dark:text-slate-100">{stat.value}</p>
                <p className="text-[9px] text-slate-400 font-semibold">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Interactive Map & Side Details Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Mock Map Canvas */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700/60 shadow-level-1 space-y-4">
          <div className="flex flex-col">
            <h4 className="font-sans text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              <span>우암캠퍼스 대학교 인터랙티브 맵</span>
            </h4>
            <p className="text-xs text-slate-400">지도 위의 핀 또는 핫스팟 구획을 클릭하시면 상세 배치도가 갱신됩니다.</p>
          </div>

          {/* Interactive Map Area (Stylized Canvas / Coordinate selector) */}
          <div className="relative aspect-video w-full rounded-xl bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-700 overflow-hidden flex items-center justify-center">
            {/* Visual background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ccc_1px,transparent_1px)] dark:bg-[radial-gradient(#444_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

            <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-800 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm text-[10px] text-slate-500 font-bold">
              우암산 서남권역 메인 캠퍼스 로드
            </div>

            {/* Interactive coordinate indicators */}
            {CAMPUS_FACILITIES.map((facility) => {
              const matchesSelected = selectedFacility.id === facility.id;
              return (
                <button
                  key={facility.id}
                  onClick={() => setSelectedFacility(facility)}
                  style={{ left: `${facility.coordinates.x}%`, top: `${facility.coordinates.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group outline-none"
                  id={`map-pin-${facility.id}`}
                >
                  <div
                    className={`p-1.5 rounded-full transition-transform duration-200 relative shrink-0 ${
                      matchesSelected ? 'bg-orange-500 scale-125 z-10' : 'bg-primary hover:scale-110'
                    }`}
                  >
                    <Landmark className="w-4 h-4 text-white" />
                    {/* Ring glow animation */}
                    {matchesSelected && (
                      <span className="absolute inset-0 bg-orange-400 rounded-full animate-ping opacity-60 scale-150" />
                    )}
                  </div>
                  {/* Hover tooltips */}
                  <span className="absolute top-8 left-1/2 -translate-x-1/2 bg-slate-900/90 text-white text-[9px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                    {facility.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom helper pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {CAMPUS_FACILITIES.map((fac) => (
              <button
                key={fac.id}
                onClick={() => setSelectedFacility(fac)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                  selectedFacility.id === fac.id
                    ? 'bg-primary dark:bg-sky-500 text-white'
                    : 'bg-slate-50 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {fac.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Facility Details Side Card */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700/60 shadow-level-1 h-full min-h-[350px]">
          <div className="space-y-4">
            <span className="inline-block px-2.5 py-0.5 bg-orange-50 dark:bg-slate-700 border border-orange-100 dark:border-slate-600/40 text-orange-600 dark:text-orange-400 text-[10px] font-bold rounded">
              선택한 거점 빌딩 정보
            </span>

            <div className="space-y-1.5">
              <h4 className="font-sans text-lg font-bold text-slate-800 dark:text-slate-100">
                {selectedFacility.name}
              </h4>
              <p className="text-xs text-slate-400 italic">
                {selectedFacility.description}
              </p>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed pt-2">
              {selectedFacility.details}
            </p>

            {/* Sub-facilities list inside building */}
            <div className="space-y-2 pt-4 border-t border-slate-50 dark:border-slate-700/50">
              <p className="text-[11px] font-black text-slate-800 dark:text-slate-100 flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-slate-500" />
                <span>건물 내 주요 내부 시설물 / 학과본부</span>
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {selectedFacility.facilities.map((fac, idx) => (
                  <li
                    key={idx}
                    className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-100 dark:border-slate-700/40"
                  >
                    • {fac}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-700/40 p-4 rounded-xl border border-slate-100 dark:border-slate-700/40 mt-8">
            <p className="text-[10px] text-slate-400 leading-normal">
              * 기숙학습 및 세미나 자원 대관, 또는 캠퍼스 로드 분실물이나 시설물 장애 복구 신고를 하실 분들은 종합 행정 지원처(본관 1층)로 내선하여 주시기 바랍니다. (내선번호: 8114)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
