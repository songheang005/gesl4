import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, RotateCcw, FastForward } from 'lucide-react';

interface ListeningAudioPlayerProps {
  script: string;
  title?: string;
  maxPlays?: number;
}

export const ListeningAudioPlayer: React.FC<ListeningAudioPlayerProps> = ({
  script,
  title = 'Listening Audio Track',
  maxPlays = 3
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playsCount, setPlaysCount] = useState(0);
  const [rate, setRate] = useState<number>(0.9); // Slightly slower for EFL learners
  const [isSupported, setIsSupported] = useState(true);
  const [showScriptModal, setShowScriptModal] = useState(false);

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setIsSupported(false);
    }
  }, []);

  const handlePlay = () => {
    if (!isSupported) return;

    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
      return;
    }

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPlaying(true);
      return;
    }

    // Cancel any previous speech
    window.speechSynthesis.cancel();

    // Remove speaker prefixes like "Server:" or "Customer:" for clean speech playback
    const cleanSpeechText = script
      .replace(/^(Server|Customer|Speaker A|Speaker B|Dara|Sophea|Voleak|Boren):\s*/gim, '')
      .replace(/\n+/g, '... ');

    const utterance = new SpeechSynthesisUtterance(cleanSpeechText);
    utterance.rate = rate;
    utterance.lang = 'en-US';

    // Try to select a natural English voice if available
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(
      (v) => (v.lang.includes('en-US') || v.lang.includes('en-GB')) && v.name.includes('Natural')
    ) || voices.find((v) => v.lang.includes('en'));

    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setPlaysCount((prev) => prev + 1);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  return (
    <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-4 sm:p-5 rounded-2xl shadow-lg my-4 border border-blue-700/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600/40 border border-blue-400/30 flex items-center justify-center shrink-0">
            {isPlaying ? (
              <Volume2 className="w-6 h-6 text-blue-300 animate-pulse" />
            ) : (
              <VolumeX className="w-6 h-6 text-blue-300/70" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/30">
                🎧 Audio Player
              </span>
              <span className="text-xs text-blue-200">
                Play Count: <strong className="text-amber-300">{playsCount}</strong> / {maxPlays}
              </span>
            </div>
            <h4 className="font-bold text-base text-white mt-0.5">{title}</h4>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {/* Rate selector */}
          <div className="flex items-center bg-blue-950/60 rounded-lg p-1 border border-blue-700/50 text-xs">
            <span className="text-blue-300 px-2 font-medium">Speed:</span>
            {[0.8, 0.9, 1.0].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`px-2 py-1 rounded font-medium transition-colors ${
                  rate === r ? 'bg-blue-600 text-white shadow' : 'text-blue-300 hover:text-white'
                }`}
              >
                {r === 0.8 ? 'Slow' : r === 0.9 ? 'EFL Normal' : 'Fast'}
              </button>
            ))}
          </div>

          {/* Main Play / Stop Controls */}
          <button
            type="button"
            onClick={handlePlay}
            disabled={playsCount >= maxPlays && !isPlaying}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all shadow-md ${
              playsCount >= maxPlays && !isPlaying
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                : isPlaying
                ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                : 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" /> Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                {playsCount === 0 ? 'Play Audio' : 'Play Again'}
              </>
            )}
          </button>

          {isPlaying && (
            <button
              type="button"
              onClick={handleStop}
              className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/40 text-red-200 border border-red-500/30 transition-colors"
              title="Stop Audio"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {!isSupported && (
        <p className="text-xs text-amber-300 mt-3 bg-amber-950/40 p-2 rounded-lg border border-amber-500/30">
          ⚠️ Note: Text-to-Speech audio is not fully supported in your current browser. Teachers can read the script aloud.
        </p>
      )}

      {playsCount >= maxPlays && !isPlaying && (
        <p className="text-xs text-amber-300 mt-2 font-medium">
          🔒 Maximum listening limit ({maxPlays} times) reached for this audio passage.
        </p>
      )}
    </div>
  );
};
