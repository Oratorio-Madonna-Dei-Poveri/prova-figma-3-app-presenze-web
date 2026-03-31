import { useState } from 'react';
import { mockStaff } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Check, X, Users } from 'lucide-react';

export function PresenzeStaff() {
  const { season } = useApp();
  const [presenzeGiornata, setPresenzeGiornata] = useState<Record<string, boolean>>({});
  const [presenzeRiunione, setPresenzeRiunione] = useState<Record<string, boolean>>({});

  const isInverno = season === 'inverno';

  const togglePresenzaGiornata = (id: string) => {
    setPresenzeGiornata((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const togglePresenzaRiunione = (id: string) => {
    setPresenzeRiunione((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const staffPresenti = Object.values(presenzeGiornata).filter(Boolean).length;
  const staffTotale = mockStaff.length;

  const animatori = mockStaff.filter((s) => s.ruolo === 'animatore');
  const staff = mockStaff.filter((s) => s.ruolo === 'staff');

  const renderMember = (member: typeof mockStaff[0], showRiunione: boolean) => {
    const isPresenteGiornata = presenzeGiornata[member.id];
    const isPresenteRiunione = presenzeRiunione[member.id];

    return (
      <div
        key={member.id}
        className="bg-card border border-border rounded-xl p-4"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                isPresenteGiornata
                  ? 'bg-green-500 text-white'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="font-medium">
                {member.nome} {member.cognome}
              </div>
              <div className="text-sm text-muted-foreground capitalize">
                {member.ruolo}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => togglePresenzaGiornata(member.id)}
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
              isPresenteGiornata
                ? 'bg-green-500 text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {isPresenteGiornata ? (
              <>
                <Check className="w-4 h-4" />
                <span>Presente alla giornata</span>
              </>
            ) : (
              <>
                <X className="w-4 h-4" />
                <span>Assente alla giornata</span>
              </>
            )}
          </button>

          {showRiunione && (
            <button
              onClick={() => togglePresenzaRiunione(member.id)}
              className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
                isPresenteRiunione
                  ? 'bg-blue-500 text-white'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {isPresenteRiunione ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Presente alla riunione</span>
                </>
              ) : (
                <>
                  <X className="w-4 h-4" />
                  <span>Assente alla riunione</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Presenze Staff e Animatori</h1>
        <p className="text-muted-foreground">
          Presenti: {staffPresenti} / {staffTotale}
        </p>
      </div>

      <div className="space-y-8">
        {/* Staff Section */}
        <div>
          <h2 className="text-xl mb-4">Staff</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {staff.map((member) => renderMember(member, isInverno))}
          </div>
        </div>

        {/* Animatori Section */}
        <div>
          <h2 className="text-xl mb-4">Animatori</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {animatori.map((member) => renderMember(member, isInverno))}
          </div>
        </div>
      </div>
    </div>
  );
}
