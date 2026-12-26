/**
 * VoiceTutor Service using Web Speech API (speechSynthesis).
 * Provides clear, natural spoken instructions for Dashboard welcome, Topic guides,
 * Algorithm Visualizer steps, and Code Execution Flow.
 */

type Listener = (speaking: boolean, label: string | null) => void;

class VoiceTutorService {
  private listeners = new Set<Listener>();
  private currentLabel: string | null = null;
  private isSpeaking = false;

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.isSpeaking, this.currentLabel);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isSpeaking, this.currentLabel));
  }

  speak(text: string, label = 'Voice Guide', rate = 1.0): boolean {
    if (!this.isSupported()) return false;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = Math.max(0.75, Math.min(1.4, rate));
      utterance.pitch = 1.02;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('en') && /natural|google|zira|aria|samantha/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) utterance.voice = preferred;

      this.currentLabel = label;
      this.isSpeaking = true;
      this.notify();

      utterance.onend = () => {
        this.isSpeaking = false;
        this.currentLabel = null;
        this.notify();
      };
      utterance.onerror = () => {
        this.isSpeaking = false;
        this.currentLabel = null;
        this.notify();
      };

      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      this.isSpeaking = false;
      this.currentLabel = null;
      this.notify();
      return false;
    }
  }

  stop(): void {
    if (!this.isSupported()) return;
    window.speechSynthesis.cancel();
    this.isSpeaking = false;
    this.currentLabel = null;
    this.notify();
  }

  getState() {
    return { isSpeaking: this.isSpeaking, label: this.currentLabel };
  }
}

export const voiceTutor = new VoiceTutorService();
