// Detecta señales de riesgo en lo que escribe la persona.
// Lo usan el chat (navegador) y la función de Netlify (servidor).
const SENALES = [
  /suicid/,
  /\b(matarme|me quiero matar|me voy a matar|quitarme la vida|acabar con mi vida|terminar con mi vida)\b/,
  /\b(quiero|quisiera|deseo|ganas de|mejor) (morir|morirme|estar muert[oa]|desaparecer)\b/,
  /\bno (quiero|quisiera) (vivir|seguir viviendo|existir|estar viv[oa])\b/,
  /\b(hacerme|me hago|me he hecho) dano\b/,
  /\b(cortarme|lastimarme|autolesion\w*)\b/,
  /\bmejor (sin mi|si no estuviera|si no existiera)\b/,
];

export const MENSAJE_AYUDA =
  'Lo que cuentas es importante y no tienes que llevarlo a solas. Este bot no puede acompañarte en una crisis, pero hay personas que sí. ' +
  'En Colombia, llama gratis al 106 (apoyo en salud mental, 24 horas) o al 123 si hay peligro inmediato. ' +
  'Si puedes, busca ahora mismo a alguien de confianza.';

export function hayRiesgo(texto) {
  const limpio = String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return SENALES.some((senal) => senal.test(limpio));
}
