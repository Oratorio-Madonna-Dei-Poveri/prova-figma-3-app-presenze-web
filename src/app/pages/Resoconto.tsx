import { useApp } from '../context/AppContext';
import { mockRagazzi, mockStaff } from '../data/mockData';
import {
  Users,
  UserCheck,
  Utensils,
  AlertCircle,
  TrendingUp,
  PieChart,
} from 'lucide-react';

export function Resoconto() {
  const { season, dayType } = useApp();

  // Mock data - in a real app, this would come from attendance state
  const ragazziPresenti = 6;
  const ragazziTotali = mockRagazzi.length;
  const staffPresente = 5;
  const staffTotale = mockStaff.length;

  const ragazziIntolleranze = mockRagazzi.filter(
    (r) => r.intolleranze.length > 0
  ).length;
  const ragazziGlutine = mockRagazzi.filter((r) =>
    r.intolleranze.includes('glutine')
  ).length;
  const ragazziAltreIntolleranze = ragazziIntolleranze - ragazziGlutine;

  const pastiNormali = ragazziPresenti + staffPresente - ragazziIntolleranze;
  const pastiSenzaGlutine = ragazziGlutine;
  const pastiAltreIntolleranze = ragazziAltreIntolleranze;
  const pastiTotali = pastiNormali + pastiSenzaGlutine + pastiAltreIntolleranze;

  const isEstate = season === 'estate';
  const isGita = dayType === 'gita';

  const StatCard = ({
    icon: Icon,
    label,
    value,
    color,
    subtitle,
  }: {
    icon: any;
    label: string;
    value: string | number;
    color: string;
    subtitle?: string;
  }) => (
    <div className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="text-3xl font-medium mb-1">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
      {subtitle && (
        <div className="text-xs text-muted-foreground mt-1">{subtitle}</div>
      )}
    </div>
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Resoconto Giornaliero</h1>
        <p className="text-muted-foreground">Riepilogo presenze e statistiche</p>
      </div>

      {/* Sezione Presenze */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-primary" />
          <h2 className="text-xl">Presenze</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            icon={Users}
            label="Ragazzi Presenti"
            value={`${ragazziPresenti}/${ragazziTotali}`}
            color="bg-blue-500"
            subtitle={`${Math.round((ragazziPresenti / ragazziTotali) * 100)}% presenze`}
          />

          <StatCard
            icon={UserCheck}
            label="Staff e Animatori"
            value={`${staffPresente}/${staffTotale}`}
            color="bg-purple-500"
            subtitle="Presenti oggi"
          />

          <StatCard
            icon={TrendingUp}
            label="Totale Persone"
            value={ragazziPresenti + staffPresente}
            color="bg-green-500"
            subtitle="Ragazzi + Staff"
          />
        </div>
      </div>

      {/* Sezione Mensa (solo per giornate normali in estate) */}
      {isEstate && !isGita && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Utensils className="w-5 h-5 text-primary" />
            <h2 className="text-xl">Resoconto Mensa</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon={Utensils}
              label="Pasti Normali"
              value={pastiNormali}
              color="bg-orange-500"
            />

            <StatCard
              icon={AlertCircle}
              label="Pasti Senza Glutine"
              value={pastiSenzaGlutine}
              color="bg-red-500"
            />

            <StatCard
              icon={AlertCircle}
              label="Altre Intolleranze"
              value={pastiAltreIntolleranze}
              color="bg-yellow-500"
            />

            <StatCard
              icon={PieChart}
              label="Totale Pasti"
              value={pastiTotali}
              color="bg-indigo-500"
            />
          </div>

          <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
              <div className="text-sm text-orange-900">
                <p className="font-medium mb-1">Nota per la mensa</p>
                <p>
                  Verificare sempre le intolleranze dei ragazzi prima di servire
                  i pasti. I numeri includono sia ragazzi che staff.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sezione Squadre (per gite) */}
      {isGita && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-primary" />
            <h2 className="text-xl">Presenze per Squadra</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-medium mb-4">Leoni</h3>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-yellow-600">3</div>
                <div className="text-muted-foreground">ragazzi presenti</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-medium mb-4">Aquile</h3>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-blue-600">2</div>
                <div className="text-muted-foreground">ragazzi presenti</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-medium mb-4">Tigri</h3>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-orange-600">2</div>
                <div className="text-muted-foreground">ragazzi presenti</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-medium mb-4">Delfini</h3>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-cyan-600">0</div>
                <div className="text-muted-foreground">ragazzi presenti</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Summary card */}
      <div className="mt-8 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl p-6">
        <h3 className="text-xl mb-4">Riepilogo Rapido</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-2xl font-bold">{ragazziPresenti}</div>
            <div className="text-sm opacity-90">Ragazzi</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{staffPresente}</div>
            <div className="text-sm opacity-90">Staff</div>
          </div>
          {isEstate && !isGita && (
            <>
              <div>
                <div className="text-2xl font-bold">{pastiTotali}</div>
                <div className="text-sm opacity-90">Pasti</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{ragazziIntolleranze}</div>
                <div className="text-sm opacity-90">Intolleranze</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
