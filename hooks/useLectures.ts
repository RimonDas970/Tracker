
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Lecture } from '../types';
import { TOTAL_LECTURES, LECTURES_STORAGE_KEY } from '../constants';

const initializeLectures = (): Lecture[] => {
  try {
    const storedLectures = window.localStorage.getItem(LECTURES_STORAGE_KEY);
    if (storedLectures) {
      const parsed = JSON.parse(storedLectures);
      if (Array.isArray(parsed) && parsed.length === TOTAL_LECTURES) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Failed to load lectures from localStorage", error);
  }
  
  return Array.from({ length: TOTAL_LECTURES }, (_, i) => ({
    id: i + 1,
    title: `Mechanics Lecture ${i + 1}`,
    completed: false,
  }));
};

export const useLectures = () => {
  const [lectures, setLectures] = useState<Lecture[]>(initializeLectures);

  useEffect(() => {
    try {
      window.localStorage.setItem(LECTURES_STORAGE_KEY, JSON.stringify(lectures));
    } catch (error) {
      console.error("Failed to save lectures to localStorage", error);
    }
  }, [lectures]);

  const toggleLecture = useCallback((id: number) => {
    setLectures(prevLectures =>
      prevLectures.map(lecture =>
        lecture.id === id ? { ...lecture, completed: !lecture.completed } : lecture
      )
    );
  }, []);

  const { completedCount, percentage } = useMemo(() => {
    const completed = lectures.filter(l => l.completed).length;
    const perc = TOTAL_LECTURES > 0 ? (completed / TOTAL_LECTURES) * 100 : 0;
    return { completedCount: completed, percentage: perc };
  }, [lectures]);

  return {
    lectures,
    toggleLecture,
    completedCount,
    totalCount: TOTAL_LECTURES,
    percentage,
  };
};
