import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { voiceTutor } from '../../services/voiceTutor';

interface VoiceButtonProps {
  text: string;
  label?: string;
  buttonText?: string;
  rate?: number;
  className?: string;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  text,
  label = 'Voice Guide',
  buttonText = 'Listen',
  rate = 1.0,
  className = '',
}) => {
  const [status, setStatus] = useState(() => voiceTutor.getState());

  useEffect(() => {
    return voiceTutor.subscribe((isSpeaking, currentLabel) => {
      setStatus({ isSpeaking, label: currentLabel });
    });
  }, []);

  if (!voiceTutor.isSupported()) return null;

  const isThisSpeaking = status.isSpeaking && status.label === label;

  const handleToggle = () => {
    if (isThisSpeaking) {
      voiceTutor.stop();
    } else {
      voiceTutor.speak(text, label, rate);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
        isThisSpeaking
          ? 'bg-rose-500/20 border-rose-400/50 text-rose-200 animate-pulse'
          : 'bg-cyan-500/15 border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/25'
      } ${className}`}
      title={isThisSpeaking ? 'Stop voice instruction' : 'Play voice instruction'}
    >
      {isThisSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
      <span>{isThisSpeaking ? 'Stop Voice' : buttonText}</span>
    </button>
  );
};
