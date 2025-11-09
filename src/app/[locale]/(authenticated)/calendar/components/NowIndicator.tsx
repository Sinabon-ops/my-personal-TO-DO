'use client';

import { useEffect, useState } from 'react';

export default function NowIndicator() {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const minutes = now.getHours() * 60 + now.getMinutes();
      setPosition((minutes / (24 * 60)) * 100);
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  return <div className="absolute left-0 right-0 h-0.5 bg-red-500" style={{ top: `${position}%` }} />;
}
