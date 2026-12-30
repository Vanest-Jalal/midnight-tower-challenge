export const roles = [
  { title: "Arkitekten", icon: "💬", rule: "Må kun tale, forklare og give instruktioner. Må ikke røre materialerne." },
  { title: "Byggeren", icon: "🏗️", rule: "Må samle tårnet med begge hænder, men må ikke tale." },
  { title: "Materialemesteren", icon: "✂️", rule: "Må dele og klargøre materialerne og give dem videre. Må ikke samle tårnet." },
  { title: "Stabilisatoren", icon: "🤫", rule: "Må støtte konstruktionen og holde dele på plads, mens der bygges. Må ikke samle dele eller tale." }
];

export function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function drawTeams(names) {
  const clean = names.map(name => name.trim());
  if (clean.length !== 12 || clean.some(name => !name)) {
    throw new Error("Indtast alle 12 navne først.");
  }
  const randomized = shuffle(clean);
  return Array.from({ length: 3 }, (_, i) => {
    const assigned = shuffle(roles);
    return randomized.slice(i * 4, i * 4 + 4).map((name, j) => ({ name, ...assigned[j] }));
  });
}
