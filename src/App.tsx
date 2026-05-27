import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import HomeView from './components/HomeView';
import AdmissionsView from './components/AdmissionsView';
import CollegesView from './components/CollegesView';
import CampusView from './components/CampusView';
import NoticesView from './components/NoticesView';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onNavChange={(tab) => setActiveTab(tab)} />;
      case 'admissions':
        return <AdmissionsView />;
      case 'colleges':
        return <CollegesView />;
      case 'campus':
        return <CampusView />;
      case 'notices':
        return <NoticesView />;
      default:
        return <HomeView onNavChange={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased flex flex-col">
      {/* Universal Top App Bar Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onMenuClick={() => setIsSidebarOpen(true)}
        onSearchToggle={() => setActiveTab('notices')}
      />

      {/* Main Structural Grid */}
      <div className="flex-grow flex flex-row">
        {/* Navigation Sidebar (Desktop Left rail / Mobile slide-out drawer) */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Primary Content Canvas Wrapper */}
        <main className="flex-grow pt-20 pb-24 md:pb-12 px-4 md:px-10 max-w-[1280px] mx-auto w-full overflow-hidden">
          {renderActiveView()}
        </main>
      </div>

      {/* Mobile Sticky Bottom Navigation Dock */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
