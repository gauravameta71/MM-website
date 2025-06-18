// components/CalendarPopupButton.tsx
'use client';

import React from 'react';

interface CalendarPopupButtonProps {
  label: string;
  url: string;
}

const CalendarPopupButton: React.FC<CalendarPopupButtonProps> = ({ label, url }) => {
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
      className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 hover:scale-105"
    >
      {label}
    </button>
  );
};

export default CalendarPopupButton;