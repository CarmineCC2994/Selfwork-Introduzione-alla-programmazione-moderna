export function aggiungiContatti(oggetto, listaNomi) {
  return {
    ...oggetto,
    contatti: listaNomi,
  };
}

export function formattaContatti({ contatti = [] }) {
  return `Elenco contatti: ${contatti.join(", ")}`;
}