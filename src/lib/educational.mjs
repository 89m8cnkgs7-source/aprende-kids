// Respuestas locales de alcance limitado. No representan el AIC ni un modelo de IA.
export function educationalReply(question) {
  const q = String(question ?? '').trim().slice(0, 240).toLocaleLowerCase('es');
  if (!q) return { text: 'Puedes preguntarme algo sobre las ballenas.', suggest: false, supported: false };
  if (/respir|aire|pulm[oó]n|superficie/.test(q)) return { text: 'Las ballenas son mamíferos. Respiran aire con pulmones y necesitan subir a la superficie para hacerlo.', suggest: true, supported: true };
  if (/pez|branquia/.test(q)) return { text: 'Muchos peces obtienen oxígeno del agua mediante branquias. Las ballenas respiran aire con pulmones.', suggest: false, supported: true };
  if (/ballena/.test(q)) return { text: 'Las ballenas son mamíferos marinos. Viven en el agua, pero necesitan respirar aire.', suggest: false, supported: true };
  return { text: 'Todavía no tengo una explicación revisada sobre eso. Puedes seguir explorando o preguntar por la respiración de las ballenas.', suggest: false, supported: false };
}
export function safePosition(value) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(-6, Math.min(6, value)) : 0;
}
