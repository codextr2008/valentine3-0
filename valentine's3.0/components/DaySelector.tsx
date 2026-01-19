
import React from 'react';
import { VALENTINE_DAYS, ICON_MAP } from '../constants';
import { ValentineDay } from '../types';
import { Lock } from 'lucide-react';

interface DaySelectorProps {
  currentDayId: number;
  onSelectDay: (day: ValentineDay) => void;
  todayDate: number;
}

const DaySelector: React.FC<DaySelectorProps> = ({ currentDayId, onSelectDay, todayDate }) => {
  return (
    <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar">
      {VALENTINE_DAYS.map((day) => {
        const Icon = ICON_MAP[day.icon];
        const isActive = currentDayId === day.id;
        const isLocked = day.id > todayDate;

        return (
          <button
            key={day.id}
            disabled={isLocked}
            onClick={() => !isLocked && onSelectDay(day)}
            className={`flex-shrink-0 flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 relative ${
              isActive 
                ? 'bg-white shadow-lg scale-110 ring-2 ring-red-300' 
                : isLocked 
                  ? 'bg-gray-100 opacity-60 grayscale cursor-not-allowed'
                  : 'bg-white/50 hover:bg-white/80'
            }`}
          >
            {isLocked && (
              <div className="absolute top-1 right-1 bg-gray-200 p-1 rounded-full text-gray-400">
                <Lock size={10} />
              </div>
            )}
            <div className={`p-2 rounded-full ${isActive ? day.color : isLocked ? 'text-gray-300' : 'text-gray-400'}`}>
              <Icon size={24} />
            </div>
            <span className={`text-xs mt-2 font-semibold ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
              {day.id} Feb
            </span>
            <span className={`text-[10px] uppercase tracking-wider ${isActive ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
              {day.name.split(' ')[0]}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default DaySelector;
