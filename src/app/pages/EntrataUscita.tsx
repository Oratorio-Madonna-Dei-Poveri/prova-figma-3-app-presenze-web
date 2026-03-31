import { useState, useMemo } from 'react';
import { SearchBar } from '../components/SearchBar';
import { mockRagazzi } from '../data/mockData';
import { Clock, ArrowRight, ArrowLeft } from 'lucide-react';

type TimeType = 'entrata' | 'uscita';

export function EntrataUscita() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRagazzo, setSelectedRagazzo] = useState<string | null>(null);
  const [timeType, setTimeType] = useState<TimeType | null>(null);
  const [customTime, setCustomTime] = useState('');
  const [entries, setEntries] = useState<
    Record<string, { entrata?: string; uscita?: string }>
  >({});

  const filteredRagazzi = useMemo(() => {
    return mockRagazzi.filter((ragazzo) => {
      const fullName = `${ragazzo.nome} ${ragazzo.cognome}`.toLowerCase();
      return fullName.includes(searchQuery.toLowerCase());
    });
  }, [searchQuery]);

  const getCurrentTime = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
  };

  const handleSelectRagazzo = (id: string) => {
    setSelectedRagazzo(id);
    setTimeType(null);
    setCustomTime(getCurrentTime());
  };

  const handleSelectType = (type: TimeType) => {
    setTimeType(type);
  };

  const handleConfirm = () => {
    if (selectedRagazzo && timeType && customTime) {
      setEntries((prev) => ({
        ...prev,
        [selectedRagazzo]: {
          ...prev[selectedRagazzo],
          [timeType]: customTime,
        },
      }));
      setSelectedRagazzo(null);
      setTimeType(null);
      setCustomTime('');
      setSearchQuery('');
    }
  };

  const handleCancel = () => {
    setSelectedRagazzo(null);
    setTimeType(null);
    setCustomTime('');
  };

  const ragazzo = selectedRagazzo
    ? mockRagazzi.find((r) => r.id === selectedRagazzo)
    : null;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Entrata Posticipata / Uscita Anticipata</h1>
        <p className="text-muted-foreground">
          Registra gli orari personalizzati
        </p>
      </div>

      {!selectedRagazzo ? (
        <>
          <div className="mb-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cerca ragazzo..."
            />
          </div>

          <div className="grid gap-3">
            {filteredRagazzi.map((ragazzo) => {
              const entry = entries[ragazzo.id];

              return (
                <button
                  key={ragazzo.id}
                  onClick={() => handleSelectRagazzo(ragazzo.id)}
                  className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-all"
                >
                  <div className="text-left">
                    <div className="font-medium">
                      {ragazzo.nome} {ragazzo.cognome}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {ragazzo.squadra}
                    </div>
                  </div>

                  {entry && (
                    <div className="flex items-center gap-3 text-sm">
                      {entry.entrata && (
                        <div className="flex items-center gap-1 text-blue-600">
                          <ArrowRight className="w-4 h-4" />
                          <span>{entry.entrata}</span>
                        </div>
                      )}
                      {entry.uscita && (
                        <div className="flex items-center gap-1 text-orange-600">
                          <ArrowLeft className="w-4 h-4" />
                          <span>{entry.uscita}</span>
                        </div>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="bg-card border border-border rounded-2xl p-6 max-w-md mx-auto">
          <div className="mb-6 text-center">
            <h3 className="text-xl mb-1">
              {ragazzo?.nome} {ragazzo?.cognome}
            </h3>
            <p className="text-sm text-muted-foreground">{ragazzo?.squadra}</p>
          </div>

          {!timeType ? (
            <div className="space-y-3">
              <button
                onClick={() => handleSelectType('entrata')}
                className="w-full flex items-center justify-center gap-3 py-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
                <span>Entrata Posticipata</span>
              </button>

              <button
                onClick={() => handleSelectType('uscita')}
                className="w-full flex items-center justify-center gap-3 py-4 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Uscita Anticipata</span>
              </button>

              <button
                onClick={handleCancel}
                className="w-full py-3 bg-muted text-foreground rounded-xl hover:bg-muted/80 transition-colors"
              >
                Annulla
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg mb-4">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">
                    {timeType === 'entrata' ? 'Entrata Posticipata' : 'Uscita Anticipata'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Seleziona orario
                </label>
                <input
                  type="time"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-xl text-center text-2xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCancel}
                  className="flex-1 py-3 bg-muted text-foreground rounded-xl hover:bg-muted/80 transition-colors"
                >
                  Annulla
                </button>
                <button
                  onClick={handleConfirm}
                  className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity"
                >
                  Conferma
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
