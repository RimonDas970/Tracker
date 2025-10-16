
import React from 'react';
import { Lecture } from '../types';
import { Checkbox } from './Checkbox';

interface LectureItemProps {
  lecture: Lecture;
  onToggle: (id: number) => void;
}

export const LectureItem: React.FC<LectureItemProps> = ({ lecture, onToggle }) => {
  const textClass = lecture.completed 
    ? 'text-[#B4E50D] line-through' 
    : 'text-white';

  return (
    <div
      onClick={() => onToggle(lecture.id)}
      className={`
        flex items-center space-x-4 p-4 rounded-lg cursor-pointer
        border border-gray-800 bg-gray-900/20
        transition-all duration-200 ease-in-out
        hover:scale-[1.02] hover:border-[#B4E50D]/50
        hover:shadow-[0_0_15px_rgba(180,229,13,0.2)]
      `}
    >
      <Checkbox checked={lecture.completed} />
      <span className={`flex-1 font-normal select-none transition-colors duration-200 ${textClass}`}>
        {lecture.title}
      </span>
    </div>
  );
};
