import { Outlet, useNavigate, useLocation } from 'react-router';
import { useApp } from '../context/AppContext';
import { SyncIndicator } from '../components/SyncIndicator';
import { EasterEgg } from '../components/EasterEgg';
import {
  Users,
  UserCheck,
  Clock,
  FileText,
  LogOut,
  StickyNote,
  BarChart3,
  List,
  Home,
  Sun,
  Snowflake,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

export function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { season, selectedDate, dayType, setSeason } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const isToday = selectedDate.toDateString() === new Date().toDateString();
  const isEstate = season === 'estate';
  const isGita = dayType === 'gita';

  const formattedDate = selectedDate.toLocaleDateString('it-IT', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleExit = () => {
    setSeason(null);
    navigate('/');
  };

  // Menu items based on season and day type
  const menuItems = [
    {
      icon: Users,
      label: 'Presenze Ragazzi',
      path: '/dashboard/presenze-ragazzi',
      show: true,
    },
    {
      icon: UserCheck,
      label: 'Presenze Staff',
      path: '/dashboard/presenze-staff',
      show: true,
    },
    {
      icon: Clock,
      label: 'Entrata/Uscita',
      path: '/dashboard/entrata-uscita',
      show: isToday && !isGita,
    },
    {
      icon: FileText,
      label: 'Dati Ragazzi',
      path: '/dashboard/dati-ragazzi',
      show: true,
    },
    {
      icon: LogOut,
      label: 'Uscite Anticipate',
      path: '/dashboard/uscite-anticipate',
      show: !isGita,
    },
    {
      icon: StickyNote,
      label: 'Note Aggiuntive',
      path: '/dashboard/note',
      show: true,
    },
    {
      icon: List,
      label: 'Appello Squadre',
      path: '/dashboard/appello-squadre',
      show: isEstate && isGita,
    },
    {
      icon: BarChart3,
      label: 'Resoconto',
      path: '/dashboard/resoconto',
      show: true,
    },
  ].filter((item) => item.show);

  const seasonColor = isEstate
    ? 'from-orange-400 to-yellow-500'
    : 'from-blue-400 to-cyan-500';

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-card border-b border-border p-4 flex items-center justify-between">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-accent rounded-lg transition-colors"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <SyncIndicator />
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed md:relative z-50 w-80 h-full md:h-screen bg-card border-r border-border flex flex-col transition-transform duration-300`}
      >
        {/* Header */}
        <div className={`bg-gradient-to-br ${seasonColor} p-6 text-white`}>
          <div className="flex items-center gap-3 mb-4">
            {isEstate ? (
              <Sun className="w-8 h-8" />
            ) : (
              <Snowflake className="w-8 h-8" />
            )}
            <div>
              <h2 className="text-xl">
                {isEstate ? 'Oratorio Estivo' : 'Oratorio Invernale'}
              </h2>
              <p className="text-sm opacity-90 capitalize">{formattedDate}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'hover:bg-accent text-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-3">
          <div className="hidden md:block">
            <SyncIndicator />
          </div>
          <button
            onClick={handleExit}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-destructive text-destructive-foreground rounded-xl hover:opacity-90 transition-opacity"
          >
            <Home className="w-5 h-5" />
            <span>Esci</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
      
      <EasterEgg />
    </div>
  );
}