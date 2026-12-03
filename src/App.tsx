// src/App.tsx
import { useEffect, useState } from 'react';
import InteractiveHarisSection from "./components/Interactive/InteractiveSection";
import HeroSection from "./components/Hero/HeroSection";
import ProjectSection from "./components/Projects/ProjectSetion";
import ProjectDetailPage from './components/Projects/ProjectDetailPage';
import TechStackSection from './components/Tech/TechStackSection';
import Footer from './components/Footer/footerSection';
import GlassNav, { GlassNavMobile } from './components/fragments/GlassNav';
import LoadingScreen from './components/fragments/LoadingScreen';
import { projects } from './data/Project';
import type { Project } from './models/Project';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    requestAnimationFrame(() => {
      if (window.location.hash) {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
    });
  }, [isLoading, pathname]);

  const navigate = (path: string) => {
    window.history.pushState(null, '', path);
    setPathname(window.location.pathname);
  };

  const handleProjectSelect = (project: Project) => {
    navigate(`/projects/${encodeURIComponent(project.id)}`);
  };

  const handleBackToProjects = () => navigate('/#projects');

  const handleLoadingComplete = (): void => {
    setIsExiting(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 800); 
  };

  if (isLoading) {
    return (
      <LoadingScreen 
        onComplete={handleLoadingComplete} 
        isExiting={isExiting} 
      />
    );
  }

  if (pathname.startsWith('/projects/')) {
    const projectId = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
    const project = projects.find((item) => item.id === projectId);

    return (
      <div className="min-h-screen">
        <ProjectDetailPage project={project} onBack={handleBackToProjects} />
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden animate-slideInFromBottom">
      <div id='interactive'>
        <InteractiveHarisSection />
      </div>
      <div id='hero' className='text-center'>
        <HeroSection />
      </div>
      <div id='projects'>
        <ProjectSection onProjectSelect={handleProjectSelect} />
      </div>
      <div id='tech'>
        <TechStackSection />
      </div>
      <div id='footer'>
        <Footer />
      </div>

      <GlassNav />
      <GlassNavMobile />

      <style>{`
        * {
          scroll-behavior: smooth;
        }
        
        /* Optimasi untuk performa animasi */
        .transform-gpu {
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000px;
        }
        
        /* Custom scrollbar untuk pengalaman yang lebih smooth */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }

        /* Animasi slide in dari bawah */
        @keyframes slideInFromBottom {
          from {
            transform: translateY(100vh);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-slideInFromBottom {
          animation: slideInFromBottom 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;