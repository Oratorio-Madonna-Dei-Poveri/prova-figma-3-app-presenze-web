import { useState } from 'react';
import { mockRagazzi, squadre } from '../data/mockData';
import { Users, Check, X } from 'lucide-react';

export function AppelloSquadre() {
  const [selectedSquadra, setSelectedSquadra] = useState<string | null>(null);
  const [presenze, setPresenze] = useState<Record<string, boolean>>({});

  const ragazziPerSquadra = selectedSquadra
    ? mockRagazzi.filter((r) => r.squadra === selectedSquadra)
    : [];

  const togglePresenza = (id: string) => {
    setPresenze((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const presentiCount = ragazziPerSquadra.filter(
    (r) => presenze[r.id]
  ).length;

  if (!selectedSquadra) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Appello per Squadre</h1>
          <p className="text-muted-foreground">
            Seleziona una squadra per visualizzare l'appello
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {squadre.map((squadra) => {
            const ragazziSquadra = mockRagazzi.filter(
              (r) => r.squadra === squadra
            );
            const colori = {
              Leoni: 'from-yellow-400 to-orange-500',
              Aquile: 'from-blue-400 to-cyan-500',
              Tigri: 'from-orange-400 to-red-500',
              Delfini: 'from-cyan-400 to-blue-500',
            };

            return (
              <button
                key={squadra}
                onClick={() => setSelectedSquadra(squadra)}
                className={`group relative overflow-hidden bg-gradient-to-br ${
                  colori[squadra as keyof typeof colori]
                } rounded-2xl p-6 text-white transition-all hover:scale-105 hover:shadow-2xl`}
              >
                <Users className="w-12 h-12 mb-4 opacity-90" />
                <h2 className="text-2xl mb-2">{squadra}</h2>
                <p className="opacity-90">
                  {ragazziSquadra.length} ragazz
                  {ragazziSquadra.length === 1 ? 'o' : 'i'}
                </p>
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => setSelectedSquadra(null)}
          className="text-primary hover:underline mb-4"
        >
          ← Torna alle squadre
        </button>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2">Squadra {selectedSquadra}</h1>
            <p className="text-muted-foreground">
              Presenti: {presentiCount} / {ragazziPerSquadra.length}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        {ragazziPerSquadra.map((ragazzo) => {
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
                    {ragazzo.dataNascita}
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

      {ragazziPerSquadra.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Nessun ragazzo in questa squadra
        </div>
      )}
    </div>
  );
}
