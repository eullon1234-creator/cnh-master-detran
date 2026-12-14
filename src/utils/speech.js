/**
 * Utilitário leve de leitura em voz alta (Web Speech API) em Português do Brasil.
 * Funciona offline em navegadores modernos no celular e no notebook.
 */
export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return
  window.speechSynthesis.cancel()
}

export function speakText(text, onEnd) {
  if (!isSpeechSupported() || !text) return
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'pt-BR'
  utterance.rate = 1.02
  utterance.pitch = 1

  // Tenta selecionar uma voz pt-BR disponível
  const voices = window.speechSynthesis.getVoices()
  const ptVoice =
    voices.find((v) => v.lang.toLowerCase() === 'pt-br') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('pt'))
  if (ptVoice) utterance.voice = ptVoice

  if (onEnd) {
    utterance.onend = onEnd
    utterance.onerror = onEnd
  }

  window.speechSynthesis.speak(utterance)
}
