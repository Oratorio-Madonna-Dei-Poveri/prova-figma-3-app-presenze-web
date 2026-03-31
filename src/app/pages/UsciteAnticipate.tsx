import { useState } from 'react';
import { mockRagazzi } from '../data/mockData';
import { Check, X, FileCheck, Clock } from 'lucide-react';

export function UsciteAnticipate() {
  const [uscite, setUscite] = useState<
    Record<string, { orario: string; firmato: boolean }>
  >({
    '2': { orario: '15:30', firmato: true },
    '4': { orario: '16:00', firmato: false },
  });

  const toggleFirma = (id: string) => {
    setUscite((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        firmato: !prev[id].firmato,
      },
    }));
  };

  const ragazziConUscita = mockRagazzi.filter((r) => uscite[r.id]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Uscite Anticipate</h1>
        <p className="text-muted-foreground">
          Elenco ragazzi con modulo uscita anticipata
        </p>
      </div>

      {ragazziConUscita.length === 0 ? (
        <div className="text-center py-12">
          <FileCheck className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">
            Nessuna uscita anticipata registrata
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {ragazziConUscita.map((ragazzo) => {
            const uscita = uscite[ragazzo.id];

            return (
              <div
                key={ragazzo.id}
                className="bg-card border border-border rounded-xl p-5"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-lg">
                      {ragazzo.nome} {ragazzo.cognome}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {ragazzo.squadra}
                    </p>
                  </div>

                  <div
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
                      uscita.firmato
                        ? 'bg-green-100 text-green-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {uscita.firmato ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span className="text-sm">Firmato</span>
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4" />
                        <span className="text-sm">Non firmato</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Orario: {uscita.orario}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => toggleFirma(ragazzo.id)}
                    className={`flex-1 py-2 rounded-lg transition-colors ${
                      uscita.firmato
                        ? 'bg-muted text-foreground hover:bg-muted/80'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {uscita.firmato ? 'Annulla firma' : 'Conferma firma'}
                  </button>

                  <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
                    Dettagli
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <div className="flex items-start gap-3">
          <FileCheck className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-medium mb-1">Nota</p>
            <p>
              Assicurarsi che tutti i moduli di uscita anticipata siano firmati
              da un genitore o tutore autorizzato prima di rilasciare il ragazzo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
