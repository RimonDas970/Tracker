import React from 'react';
import { Lecture } from '../types';
import { LectureItem } from './LectureItem';

interface LectureListProps {
  lectures: Lecture[];
  onToggleLecture: (id: number) => void;
}

export const LectureList: React.FC<LectureListProps> = ({ lectures, onToggleLecture }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {lectures.map(lecture => (
        <LectureItem 
          key={lecture.id} 
          lecture={lecture} 
          onToggle={onToggleLecture} 
        />
      ))}
    </div>
  );
};
