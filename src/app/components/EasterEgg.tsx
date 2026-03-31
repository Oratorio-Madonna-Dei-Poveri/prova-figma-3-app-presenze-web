import { useState } from 'react';
import { X, Heart, Sparkles } from 'lucide-react';

export function EasterEgg() {
  const [clickCount, setClickCount] = useState(0);
  const [showCredits, setShowCredits] = useState(false);

  const handleLogoClick = () => {
    setClickCount((prev) => prev + 1);
    if (clickCount + 1 >= 7) {
      setShowCredits(true);
      setClickCount(0);
    }
  };

  if (!showCredits) {
    return (
      <button
        onClick={handleLogoClick}
        className="opacity-0 hover:opacity-100 transition-opacity absolute bottom-2 left-2 w-8 h-8"
        title="Easter Egg"
      >
        <Sparkles className="w-4 h-4 text-muted-foreground" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
      <div className="bg-card rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-border relative overflow-hidden">
        <button
          onClick={() => setShowCredits(false)}
          className="absolute top-4 right-4 p-2 hover:bg-accent rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
            <Heart className="w-8 h-8 text-white animate-pulse" />
          </div>
          <h2 className="text-2xl mb-2">App Presenze Oratorio</h2>
          <p className="text-muted-foreground">Versione 1.0.0</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl border border-orange-200">
            <h3 className="font-medium text-orange-900 mb-2">🌟 Realizzato con</h3>
            <p className="text-sm text-orange-700">
              React, TypeScript, Tailwind CSS e tanto amore per l'oratorio
            </p>
          </div>

          <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
            <h3 className="font-medium text-blue-900 mb-2">💙 Dedicato a</h3>
            <p className="text-sm text-blue-700">
              Tutti gli animatori e volontari che dedicano il loro tempo ai ragazzi
            </p>
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
            <h3 className="font-medium text-purple-900 mb-2">✨ Grazie a</h3>
            <p className="text-sm text-purple-700">
              Ogni persona che contribuisce a rendere l'oratorio un posto speciale
            </p>
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>Made with ❤️ per l'Oratorio</p>
          <p className="mt-2">© 2026 - Tutti i diritti riservati</p>
        </div>

        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl" />
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
