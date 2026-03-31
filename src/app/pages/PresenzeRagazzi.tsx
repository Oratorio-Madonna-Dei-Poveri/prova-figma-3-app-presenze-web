import { useState, useMemo } from 'react';
import { SearchBar } from '../components/SearchBar';
import { mockRagazzi } from '../data/mockData';
import { Check, X } from 'lucide-react';

export function PresenzeRagazzi() {
  const [searchQuery, setSearchQuery] = useState('');
  const [presenze, setPresenze] = useState<Record<string, boolean>>({});

  const filteredRagazzi = useMemo(() => {
    return mockRagazzi.filter((ragazzo) => {
      const fullName = `${ragazzo.nome} ${ragazzo.cognome}`.toLowerCase();
      return fullName.includes(searchQuery.toLowerCase());
    });
  }, [searchQuery]);

  const togglePresenza = (id: string) => {
    setPresenze((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const presentiCount = Object.values(presenze).filter(Boolean).length;
  const totalCount = mockRagazzi.length;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Presenze Ragazzi</h1>
        <p className="text-muted-foreground">
          Presenti: {presentiCount} / {totalCount}
        </p>
      </div>

      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Cerca per nome o cognome..."
        />
      </div>

      <div className="grid gap-3">
        {filteredRagazzi.map((ragazzo) => {
          const isPresente = presenze[ragazzo.id];

          return (
            <button
              key={ragazzo.id}
              onClick={() => togglePresenza(ragazzo.id)}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                isPresente
                  ? 'bg-green-50 border-green-500'
                  : 'bg-card border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isPresente
                      ? 'bg-green-500 text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isPresente ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <X className="w-6 h-6" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium">
                    {ragazzo.nome} {ragazzo.cognome}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {ragazzo.squadra}
                    {ragazzo.intolleranze.length > 0 && (
                      <span className="ml-2 text-orange-600">
                        • {ragazzo.intolleranze.join(', ')}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div
                className={`px-4 py-2 rounded-lg font-medium ${
                  isPresente
                    ? 'bg-green-500 text-white'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {isPresente ? 'Presente' : 'Assente'}
              </div>
            </button>
          );
        })}
      </div>

      {filteredRagazzi.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Nessun ragazzo trovato
        </div>
      )}
    </div>
  );
}
