import { student } from "./script.js";
import { aggiungiContatti, formattaContatti } from "./script_02.js";

const listaNomi = ["Luca", "Giulia", "Elena"];

const studentConContatti = aggiungiContatti(student, listaNomi);
console.log("Oggetto aggiornato:", studentConContatti);

const elencoStringa = formattaContatti(studentConContatti);
console.log(elencoStringa);