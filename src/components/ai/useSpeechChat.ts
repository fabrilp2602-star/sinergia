'use client';

import { useCallback, useRef, useState } from 'react';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<SpeechRecognitionAlternativeLike>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

/** Voz del asistente: lectura en voz alta (TTS) y dictado por micrófono (STT), nativo del navegador. */
export function useSpeechChat() {
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speakText = useCallback((rawText: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();

    const clean = rawText.replace(/[*#_`~]/g, '').trim();
    if (!clean) return;

    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'es-EC';
    utterance.rate = 1.03;

    const voices = synth.getVoices();
    const preferred =
      voices.find((v) => /es-(EC|MX|CO|419|US)/i.test(v.lang)) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('es'));
    if (preferred) utterance.voice = preferred;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    synth.speak(utterance);
  }, []);

  const toggleMicrophone = useCallback(
    (onTranscript: (text: string) => void, onUnsupported: () => void) => {
      if (typeof window === 'undefined') return;
      if (recognitionRef.current && listening) {
        recognitionRef.current.stop();
        setListening(false);
        return;
      }

      const win = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionLike;
        webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      };
      const RecognitionCtor = win.SpeechRecognition ?? win.webkitSpeechRecognition;
      if (!RecognitionCtor) {
        onUnsupported();
        return;
      }

      const recognition = new RecognitionCtor();
      recognition.lang = 'es-EC';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript?.trim();
        if (transcript) onTranscript(transcript);
      };
      recognition.onerror = () => setListening(false);
      recognition.onend = () => setListening(false);

      recognitionRef.current = recognition;
      setListening(true);
      recognition.start();
    },
    [listening]
  );

  return { speaking, listening, speakText, stopSpeaking, toggleMicrophone };
}
