import { Calendar, HelpCircle, Mail, Phone, School, ChevronRight, Check } from 'lucide-react';
import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

export default function AdmissionsView() {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Simulated email state
  const [emailQuery, setEmailQuery] = useState('');
  const [emailName, setEmailName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleAdmissionsQuerySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (emailQuery.trim() && emailName.trim()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmailQuery('');
        setEmailName('');
      }, 4000);
    }
  };

  const scheduleList = [
    { type: '수시모집', title: '원서접수', date: '2023. 9. 11.(월) ~ 9. 15.(금) 18:00', textColors: 'text-primary' },
    { type: '수시모집', title: '합격자 발표', date: '2023. 12. 15.(금) 14:00 예정', textColors: 'text-primary' },
    { type: '정시모집', title: '원서접수', date: '2024. 1. 3.(수) ~ 1. 6.(토) 18:00', textColors: 'text-amber-600' },
    { type: '정시모집', title: '합격자 발표', date: '2024. 2. 6.(화) 14:00 예정', textColors: 'text-amber-600' },
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      {/* Admissions Hero Banner */}
      <section className="relative w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-level-1 group">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLQErslibIVQowsUesCGiuc_1UT0-DTWKeKG9hr9eXmhIipejIfy1kJsZxOBul0vcS6lzUaNfNlJJOVyYZhiUB49qRrhjYi4euJMl98Kk0oeA_Z-c9sm_rDnBqZK6kwIS8YQeJeyRqcRO-F2ibCLpDTDCVg2BOuB-fyXmZpbfr9q8o7I6DyMZb_tAs-WI85Lx789MHYZYbrI7tnigufnX6e2CsX_7VAiT8bNTQdpCmKN-S2Zg1Mf8eccz84zyv-xjut9v2ZjeeN44"
          alt="Cheongju University Tower"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/85 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 w-full md:w-2/3 select-none">
          <span className="inline-block w-fit px-3.5 py-1 mb-4 rounded-full bg-secondary-container text-on-secondary-container font-sans text-xs font-black shadow-sm">
            2024학년도 신입학
          </span>
          <h2 className="font-sans text-2xl md:text-5xl font-black text-white mb-4 leading-tight">
            당신의 꿈이
            <br />
            시작되는 곳, <span className="text-secondary-fixed">청주대학교</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-sky-100/90 max-w-sm font-medium leading-relaxed">
            미래를 선도하는 글로벌 융합인재의 산실. 다양한 전형과 풍부한 장학혜택으로 여러분의 위대한 도전을 응원합니다.
          </p>
        </div>
      </section>

      {/* Pathways Bento Grid */}
      <section className="space-y-6">
        <div className="flex flex-col">
          <h3 className="font-sans text-xl md:text-2xl font-black text-primary dark:text-sky-300">모집 요강</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">학부, 대학원 및 외국인 특별 지원 전형을 선택해 가이드북을 검토하십시오.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Undergraduate Admissions (Main Card) */}
          <div className="md:col-span-8 bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-level-1 border border-slate-100 dark:border-slate-700/50 flex flex-col h-full relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 dark:bg-slate-700/20 rounded-full blur-3xl -mr-20 -mt-20 opacity-60 pointer-events-none group-hover:bg-primary-fixed-dim transition-colors duration-500" />
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-md">
                <School className="w-6 h-6" />
              </div>
              <h4 className="font-sans text-xl md:text-2xl font-black text-primary dark:text-sky-300">학부 입학</h4>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-300 mb-8 relative z-10 leading-relaxed">
              창의적이고 혁신적인 사고를 지닌 예비 청주대인을 모십니다. 수시모집, 정시모집, 편입학 및 유학생 원서접수 요강 세부사항을 확인하세요.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto relative z-10">
              {['수시모집 안내', '정시모집 안내', '편입학 안내', '전년도 입시결과'].map((btnLabel) => (
                <button
                  key={btnLabel}
                  className="flex justify-between items-center px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-sky-400 hover:bg-slate-50 dark:hover:bg-slate-700/60 transition-all group/btn outline-none text-left cursor-pointer"
                >
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover/btn:text-primary dark:group-hover/btn:text-sky-400">
                    {btnLabel}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover/btn:text-primary dark:group-hover/btn:text-sky-400 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Side Cards: Graduate & Int'l Columns */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Graduate School */}
            <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-level-1 border border-slate-100 dark:border-slate-700/50 flex flex-col group relative">
              <h4 className="font-sans text-base font-bold text-primary dark:text-sky-300 mb-2">대학원 입학</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                심도 있는 학문 연구 및 융합 실무 역량을 함양하는 일반/특수/전문 대학원 과정 요강 안내입니다.
              </p>
              <button className="text-xs font-bold text-primary dark:text-sky-400 mt-auto flex items-center gap-1 hover:underline cursor-pointer">
                자세히 보기 <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* International */}
            <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-level-1 border border-slate-100 dark:border-slate-700/50 flex flex-col group relative">
              <h4 className="font-sans text-base font-bold text-primary dark:text-sky-300 mb-2">외국인 유학생</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                글로벌 지식 파트너십을 선도할 외국인 및 재외국민 대상 정원외 특별전형 및 한국어 연수 정보입니다.
              </p>
              <button className="text-xs font-bold text-primary dark:text-sky-400 mt-auto flex items-center gap-1 hover:underline cursor-pointer">
                Admissions for Int'l Students <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates Table inside Card */}
      <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-level-1 border border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-container text-white dark:text-sky-400 mb-4 shadow-sm">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="font-sans text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">2024 주요 입시 일정</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            접수 일정 및 환불 서류 입증 기간은 대학 본부 위원회 사정에 따라 임시 변동될 수 있으므로, 원서 접수 당일 반드시 최종 상세 모집요강을 실시간 대조하시기 바랍니다.
          </p>
          <button className="bg-primary hover:bg-primary-container dark:bg-sky-500 dark:hover:bg-sky-400 text-white px-5 py-2.5 rounded-xl font-sans text-xs font-bold w-full md:w-auto text-center cursor-pointer shadow-sm">
            전체 일정 다운로드
          </button>
        </div>

        {/* Calendar listing with Zebra design as guidelines */}
        <div className="md:w-2/3 flex flex-col border-t border-slate-100 dark:border-slate-700 md:border-t-0 md:border-l md:pl-8">
          {scheduleList.map((sc, index) => (
            <div
              key={index}
              className={`flex flex-col sm:flex-row sm:items-center py-4 border-b border-slate-100 dark:border-slate-700/60 px-4 last:border-0 ${
                index % 2 === 1 ? 'bg-slate-50/50 dark:bg-slate-700/20' : ''
              }`}
            >
              <div className="w-max font-sans text-xs font-black bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 px-3 py-1 rounded-md mb-2 sm:mb-0 text-center">
                {sc.type}
              </div>
              <div className="flex-1 px-0 sm:px-6">
                <p className="text-sm text-slate-800 dark:text-slate-100 font-bold mb-0.5">{sc.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{sc.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accordion FAQ Area */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-slate-100 dark:border-slate-800">
          <div className="space-y-4">
            <h3 className="font-sans text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary dark:text-sky-400" />
              <span>자주 묻는 질문 (FAQ)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
              입시생들이 전형 접수 및 등급 컷 조회 시 기수별로 반복하여 질문하는 중요 FAQ 답변입니다.
            </p>

            <div className="space-y-3">
              {FAQS.map((faq) => {
                const isOpen = activeFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                      className="w-full p-4 text-left font-semibold text-xs text-slate-800 dark:text-slate-100 flex justify-between items-center outline-none hover:text-primary dark:hover:text-sky-300 transition-colors"
                    >
                      <span className="pr-4">Q. {faq.question}</span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform text-slate-400 ${isOpen ? 'rotate-90' : ''}`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-4 pb-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-700/60 pt-3"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Admissions Contact and Simulated Submit Query Form */}
        <div className="bg-primary dark:bg-slate-800 text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-md">
          {/* Subtle background icon */}
          <School className="absolute -bottom-8 -right-8 w-44 h-44 text-white/5 pointer-events-none" />

          <div className="space-y-4">
            <h3 className="font-sans text-xl font-bold flex items-center gap-2 text-white">
              <Mail className="w-5 h-5 text-secondary-container" />
              <span>입학 사전 상담 & 문의</span>
            </h3>
            <p className="text-xs text-sky-100/90 leading-relaxed">
              추가 전형 및 기수가 다른 타전공 학우들의 질문에 대하여 담당 학사 조정관이 직접 이메일 또는 유선 전화로 답변을 제안합니다.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 pt-2">
              <button
                onClick={() => handleCopy('043-229-8114', 'Representative Phone')}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 px-4 py-3.5 rounded-xl border border-white/10 text-left outline-none relative"
                id="copy-phone-btn"
              >
                <Phone className="w-5 h-5 text-secondary-container shrink-0" />
                <div>
                  <p className="text-[10px] text-sky-100/70">대표 문의 전화</p>
                  <p className="text-sm font-bold">043-229-8114</p>
                </div>
                {copiedText === 'Representative Phone' && (
                  <span className="absolute right-3 bg-green-500 text-white text-[9px] px-1.5 py-0.5 rounded animate-fade-in flex items-center gap-0.5">
                    <Check className="w-2.5 h-2.5" /> 복사됨
                  </span>
                )}
              </button>

              <button
                onClick={() => handleCopy('ipsi@cju.ac.kr', 'Admissions Email')}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 px-4 py-3.5 rounded-xl border border-white/10 text-left outline-none relative"
                id="copy-email-btn"
              >
                <Mail className="w-5 h-5 text-secondary-container shrink-0" />
                <div>
                  <p className="text-[10px] text-sky-100/70">온라인 이메일</p>
                  <p className="text-sm font-bold">ipsi@cju.ac.kr</p>
                </div>
                {copiedText === 'Admissions Email' && (
                  <span className="absolute right-3 bg-green-500 text-white text-[9px] px-1.5 py-0.5 rounded animate-fade-in flex items-center gap-0.5">
                    <Check className="w-2.5 h-2.5" /> 복사됨
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleAdmissionsQuerySubmit} className="space-y-3.5 mt-6 relative z-10">
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="상담자 성명"
                value={emailName}
                onChange={(e) => setEmailName(e.target.value)}
                className="bg-white/10 placeholder-white/55 text-white border border-white/15 focus:border-white focus:bg-white/15 text-xs px-3.5 py-2.5 rounded-xl outline-none"
              />
              <span className="text-[11px] text-sky-200 flex items-center justify-end font-semibold">
                * 영업일 기준 24시간 내 회신
              </span>
            </div>
            <textarea
              required
              rows={2}
              placeholder="궁금하신 입시 전형 정보를 입력해주세요..."
              value={emailQuery}
              onChange={(e) => setEmailQuery(e.target.value)}
              className="bg-white/10 placeholder-white/55 text-white border border-white/15 focus:border-white focus:bg-white/15 text-xs px-3.5 py-2.5 rounded-xl outline-none w-full resize-none"
            />
            <button
              type="submit"
              disabled={isSubmitted}
              className={`w-full py-2.5 rounded-xl text-center text-xs font-bold shadow-sm transition-all outline-none cursor-pointer ${
                isSubmitted
                  ? 'bg-green-500 text-white'
                  : 'bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed-dim'
              }`}
              id="submit-admissions-query-btn"
            >
              {isSubmitted ? '성공적으로 접수되었습니다!' : '사전 입문 상담 신청서 송신'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
