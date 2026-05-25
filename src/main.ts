// Snack 1
let dato: unknown;
if (typeof dato === "string") {
  console.log(dato.toUpperCase());
}
else if (typeof dato === "number") {
  console.log(dato * 2);
}
else if (typeof dato === "boolean") {
  console.log(dato ? "Sì" : "No");
}
else {
  console.log("Tipo non supportato");
}

// Snack 2
type Dipendente = {
  nome: string,
  cognome: string,
  annoNascita: number,
  sesso: "m" | "f",
  anniDiServizio: number[],
};

// Snack 3
type Developer = Dipendente & {
  livelloEsperienza: "Junior" | "Mid" | "Senior",
  linguaggi?: string[],
  certificazioni: string[],
};

type ProjectManager = Dipendente & {
  teamSize: number | null,
  budgetGestito?: number,
  stakeholderPrincipali: string[],
};

