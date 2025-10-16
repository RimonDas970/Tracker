
import React from 'react';

interface CheckboxProps {
  checked: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked }) => {
  return (
    <div className="flex-shrink-0 w-6 h-6">
      <div
        className={`
          w-full h-full rounded-full border-2 flex items-center justify-center
          transition-all duration-200 ease-in-out
          ${checked ? 'bg-[#B4E50D] border-[#B4E50D]' : 'bg-transparent border-gray-600'}
        `}
      >
        {checked && (
          <svg
            className="w-4 h-4 text-[#191A19] transition-transform duration-200 ease-in-out transform scale-100"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
          </svg>
        )}
      </div>
    </div>
  );
};
