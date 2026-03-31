import { useState, useMemo } from 'react';
import { SearchBar } from '../components/SearchBar';
import { mockRagazzi } from '../data/mockData';
import { User, Phone, Calendar, Users, AlertCircle } from 'lucide-react';

export function DatiRagazzi() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRagazzo, setSelectedRagazzo] = useState<string | null>(null);

  const filteredRagazzi = useMemo(() => {
    return mockRagazzi.filter((ragazzo) => {
      const fullName = `${ragazzo.nome} ${ragazzo.cognome}`.toLowerCase();
      return fullName.includes(searchQuery.toLowerCase());
    });
  }, [searchQuery]);

  const ragazzo = selectedRagazzo
    ? mockRagazzi.find((r) => r.id === selectedRagazzo)
    : null;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Dati Ragazzi</h1>
        <p className="text-muted-foreground">Visualizzazione in sola lettura</p>
      </div>

      {!selectedRagazzo ? (
        <>
          <div className="mb-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cerca per nome o cognome..."
            />
          </div>

          <div className="grid gap-3">
            {filteredRagazzi.map((ragazzo) => (
              <button
                key={ragazzo.id}
                onClick={() => setSelectedRagazzo(ragazzo.id)}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-all text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-medium">
                      {ragazzo.nome} {ragazzo.cognome}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {ragazzo.squadra} • {ragazzo.dataNascita}
                    </div>
                  </div>
                </div>

                {ragazzo.intolleranze.length > 0 && (
                  <div className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    <span>{ragazzo.intolleranze.length}</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {filteredRagazzi.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              Nessun ragazzo trovato
            </div>
          )}
        </>
      ) : (
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setSelectedRagazzo(null)}
            className="mb-6 text-primary hover:underline"
          >
            ← Torna all'elenco
          </button>

          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl">
                    {ragazzo?.nome} {ragazzo?.cognome}
                  </h2>
                  <p className="opacity-90">{ragazzo?.squadra}</p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 p-4 bg-accent rounded-xl">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    Data di nascita
                  </div>
                  <div className="font-medium">{ragazzo?.dataNascita}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-accent rounded-xl">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    Telefono genitori
                  </div>
                  <div className="font-medium">{ragazzo?.telefonoGenitori}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-accent rounded-xl">
                <Users className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    Squadra di appartenenza
                  </div>
                  <div className="font-medium">{ragazzo?.squadra}</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-accent rounded-xl">
                <AlertCircle className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground mb-2">
                    Intolleranze
                  </div>
                  {ragazzo?.intolleranze.length ? (
                    <div className="flex flex-wrap gap-2">
                      {ragazzo.intolleranze.map((intolleranza, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
                        >
                          {intolleranza}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-muted-foreground">Nessuna</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
