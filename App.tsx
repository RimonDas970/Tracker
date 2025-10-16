
import React, { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { LectureList } from './components/LectureList';
import { useLectures } from './hooks/useLectures';

// Make confetti globally available to TypeScript
declare var confetti: any;

const App: React.FC = () => {
  const { 
    lectures, 
    toggleLecture, 
    completedCount, 
    totalCount, 
    percentage 
  } = useLectures();

  const prevCompletedCountRef = useRef(completedCount);

  useEffect(() => {
    // Trigger confetti when a lecture is newly marked as complete
    if (completedCount > prevCompletedCountRef.current) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    prevCompletedCountRef.current = completedCount;
  }, [completedCount]);
  
  return (
    <div className="bg-[#191A19] min-h-screen font-mono">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Header 
          completedCount={completedCount}
          totalCount={totalCount}
          percentage={percentage}
        />
        <main className="mt-8">
          <LectureList 
            lectures={lectures} 
            onToggleLecture={toggleLecture} 
          />
        </main>
      </div>
    </div>
  );
};

export default App;
