
import React from 'react';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
  percentage: number;
}

export const Header: React.FC<HeaderProps> = ({ completedCount, totalCount, percentage }) => {
  return (
    <header className="sticky top-0 bg-[#191A19]/80 backdrop-blur-sm pt-4 pb-2 z-10">
      <div className="text-center mb-4">
        <h1 className="text-3xl font-semibold text-white">Mechanics Lecture Tracker</h1>
        <p className="text-lg text-[#B4E50D] font-semibold mt-2">
          {completedCount}/{totalCount} Lectures - {percentage.toFixed(0)}%
        </p>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-1.5">
        <div
          className="bg-[#B4E50D] h-1.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </header>
  );
};
