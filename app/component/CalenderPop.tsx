// components/CalendarPopupButton.tsx
'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CalendarPopupButtonProps {
  label: string;
  url: string;
  className?: string;
  icon?: React.ReactNode;
}

const CalendarPopupButton: React.FC<CalendarPopupButtonProps> = ({ 
  label, 
  url, 
  className = '',
  icon = <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
}) => {
  const handleOpenCalendar = () => {
    const width = 600;
    const height = 700;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    window.open(
      url,
      'Schedule Call',
      `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`
    );
  };

  return (
    <button
      onClick={handleOpenCalendar}
      type="button"
      className={`w-full py-3 px-6 bg-gray-100 rounded-lg font-medium transition-all duration-200 flex items-center justify-center group ${className}`}
    >
      {label}
      {icon}
    </button>
  );
};

export default CalendarPopupButton;