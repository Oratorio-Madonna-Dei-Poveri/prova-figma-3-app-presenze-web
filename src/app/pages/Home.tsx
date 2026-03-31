import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Sun, Snowflake, Calendar, X } from 'lucide-react';

export function Home() {
  const navigate = useNavigate();
  const { season, setSeason, setSelectedDate } = useApp();
  const [showDateDialog, setShowDateDialog] = useState(false);
  const [customDate, setCustomDate] = useState('');
  const [showSeasonSelect, setShowSeasonSelect] = useState(!season);

  useEffect(() => {
    // Auto-detect season based on current date
    const month = new Date().getMonth();
    const autoSeason = month >= 5 && month <= 8 ? 'estate' : 'inverno';
    
    if (!season && showDateDialog) {
      // Do nothing, let user choose
    }
  }, [season]);

  const handleSeasonSelect = (selectedSeason: 'estate' | 'inverno') => {
    setSeason(selectedSeason);
    setShowSeasonSelect(false);
    setShowDateDialog(true);
  };

  const handleDateConfirm = (useToday: boolean) => {
    if (useToday) {
      setSelectedDate(new Date());
      navigate('/dashboard/presenze-ragazzi');
    } else {
      // Show date picker
    }
  };

  const handleCustomDate = () => {
    if (customDate) {
      const [year, month, day] = customDate.split('-');
      setSelectedDate(new Date(parseInt(year), parseInt(month) - 1, parseInt(day)));
      navigate('/dashboard/presenze-ragazzi');
    }
  };

  if (showSeasonSelect) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl mb-3">App Presenze Oratorio</h1>
            <p className="text-muted-foreground">Seleziona il periodo</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => handleSeasonSelect('estate')}
              className="group relative overflow-hidden bg-gradient-to-br from-orange-400 to-yellow-500 rounded-3xl p-8 text-white transition-all hover:scale-105 hover:shadow-2xl"
            >
              <Sun className="w-20 h-20 mb-4 mx-auto opacity-90" />
              <h2 className="text-3xl mb-2">Estate</h2>
              <p className="opacity-90">Oratorio Estivo</p>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={() => handleSeasonSelect('inverno')}
              className="group relative overflow-hidden bg-gradient-to-br from-blue-400 to-cyan-500 rounded-3xl p-8 text-white transition-all hover:scale-105 hover:shadow-2xl"
            >
              <Snowflake className="w-20 h-20 mb-4 mx-auto opacity-90" />
              <h2 className="text-3xl mb-2">Inverno</h2>
              <p className="opacity-90">Oratorio Invernale</p>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showDateDialog) {
    const today = new Date();
    const formattedToday = today.toLocaleDateString('it-IT', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center p-6">
        <div className="bg-card rounded-3xl shadow-2xl p-8 max-w-lg w-full border border-border">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-primary" />
              <h2 className="text-2xl">Selezione Data</h2>
            </div>
            <button
              onClick={() => setShowSeasonSelect(true)}
              className="p-2 hover:bg-accent rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-muted-foreground mb-6 capitalize">{formattedToday}</p>

          <div className="space-y-4">
            <button
              onClick={() => handleDateConfirm(true)}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl hover:opacity-90 transition-opacity"
            >
              Lavora su oggi
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-muted-foreground">oppure</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm text-muted-foreground">
                Seleziona un'altra data
              </label>
              <input
                type="date"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                onClick={handleCustomDate}
                disabled={!customDate}
                className="w-full bg-secondary text-secondary-foreground py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                Conferma data
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
