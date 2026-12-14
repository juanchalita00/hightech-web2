/**
 * Preguntas de casa. Textos de Fer, 23 nov 2026, 11:32 (venían en la portada de la rama boceto-portada-fichas).
 * Se usan en /preguntas-frecuentes/ y /residencial/. No se repiten en la misma página.
 */
const homeFaqText = [
  {
    question: "¿Cuántas personas van a mi casa?",
    answer: [
      "Tu casa es tu espacio. Mandamos el menor número de instaladores que pida el trabajo, normalmente de 2 a 4 según el tamaño.",
      "Cada uno se queda en los cristales que le tocan, para que no tengas que vigilar ni sentir que te invaden.",
      "Si el proyecto es grande o urgente, podemos mandar más instaladores para terminar a tiempo.",
    ],
  },
  {
    question: "¿Tengo que limpiar mis ventanas antes?",
    answer: [
      "No. Nosotros limpiamos y preparamos cada cristal. El polvo normal no es problema.",
      "Avísanos si algún cristal tiene un daño o sarro muy marcado, porque cambia la preparación.",
    ],
  },
  {
    question: "¿Tengo que mover muebles?",
    answer: [
      "No es obligatorio. Si dejas libre el espacio frente a las ventanas, se instala más rápido.",
      "Si no se puede, te ayudamos a mover lo necesario.",
    ],
  },
  {
    question: "¿Qué pasa si se rompe un cristal?",
    answer: [
      "Si uno de nuestros instaladores rompe un cristal al instalar, lo cubrimos.",
      "Avísanos si algún cristal está estrellado o tiene un daño, porque eso puede cambiar si conviene ponerle película.",
      "Siempre te explicamos qué puede pasar al instalar sobre ese cristal, y tú decides si seguimos.",
    ],
  },
  {
    question: "¿Facturan?",
    answer: ["Sí, facturamos todos nuestros trabajos.", "Pídela al cotizar."],
  },
] as const;

export const homeFaqItems = homeFaqText.map((item) => ({
  question: item.question,
  answer: <>{item.answer.map((line) => <p key={line}>{line}</p>)}</>,
}));
