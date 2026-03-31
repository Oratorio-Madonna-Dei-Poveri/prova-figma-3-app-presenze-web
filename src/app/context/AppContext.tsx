import React, { createContext, useContext, useState, useEffect } from 'react';

export type Season = 'estate' | 'inverno';
export type DayType = 'normale' | 'gita';

interface AppContextType {
  season: Season | null;
  setSeason: (season: Season) => void;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  dayType: DayType;
  setDayType: (type: DayType) => void;
  isOnline: boolean;
  isSyncing: boolean;
  attendanceData: any;
  updateAttendanceData: (data: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [season, setSeason] = useState<Season | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [dayType, setDayType] = useState<DayType>('normale');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [attendanceData, setAttendanceData] = useState(() => {
    const saved = localStorage.getItem('attendanceData');
    return saved ? JSON.parse(saved) : {};
  });

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setIsSyncing(true);
      // Simulate sync
      setTimeout(() => setIsSyncing(false), 2000);
    };
    
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
  }, [attendanceData]);

  const updateAttendanceData = (data: any) => {
    setAttendanceData((prev: any) => ({ ...prev, ...data }));
  };

  return (
    <AppContext.Provider
      value={{
        season,
        setSeason,
        selectedDate,
        setSelectedDate,
        dayType,
        setDayType,
        isOnline,
        isSyncing,
        attendanceData,
        updateAttendanceData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
