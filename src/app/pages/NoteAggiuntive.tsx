import { useState, useEffect } from 'react';
import { StickyNote, Save } from 'lucide-react';

export function NoteAggiuntive() {
  const [note, setNote] = useState('');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Auto-save simulation
  useEffect(() => {
    if (note) {
      setIsSaving(true);
      const timer = setTimeout(() => {
        setLastSaved(new Date());
        setIsSaving(false);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [note]);

  const formattedLastSaved = lastSaved
    ? lastSaved.toLocaleTimeString('it-IT', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Note Aggiuntive</h1>
        <p className="text-muted-foreground">
          Annotazioni libere per la giornata
        </p>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <StickyNote className="w-6 h-6" />
            <span className="font-medium">Note della giornata</span>
          </div>

          {isSaving ? (
            <div className="flex items-center gap-2 text-sm">
              <Save className="w-4 h-4 animate-pulse" />
              <span>Salvataggio...</span>
            </div>
          ) : formattedLastSaved ? (
            <div className="text-sm opacity-90">
              Salvato alle {formattedLastSaved}
            </div>
          ) : null}
        </div>

        <div className="p-6">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Scrivi qui le note della giornata...&#10;&#10;Ad esempio:&#10;- Bambino ritirato da zia&#10;- Comunicazioni ai genitori&#10;- Eventi particolari"
            className="w-full min-h-[400px] p-4 bg-input-background border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-medium text-blue-900 mb-2">💡 Suggerimento</h3>
          <p className="text-sm text-blue-700">
            Le note vengono salvate automaticamente mentre scrivi
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="font-medium text-green-900 mb-2">✓ Esempi</h3>
          <p className="text-sm text-green-700">
            Persone autorizzate al ritiro, comportamenti da segnalare
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <h3 className="font-medium text-purple-900 mb-2">📱 Promemoria</h3>
          <p className="text-sm text-purple-700">
            Comunicazioni importanti per il giorno successivo
          </p>
        </div>
      </div>
    </div>
  );
}
