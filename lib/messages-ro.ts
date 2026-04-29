export const loginGreeting = "te besk Carmelica";

export const dashboardTitle = "te besk Carmelica 💗";

export const loveLines: string[] = [
  "te besk Carmelica 💗",
  "te besk Carmelica 💕",
  "te besk Carmelica ✨",
  "te besk Carmelica 🌸",
  "te besk Carmelica 💖",
];

export const milestoneMessages = {
  passedTest: ["te besk Carmelica 💗"],
  failedTest: ["te besk Carmelica 💗"],
  completedModule: ["te besk Carmelica 💗"],
  ready: ["te besk Carmelica 💗"],
  startStudy: ["te besk Carmelica 💗"],
};

export const ui = {
  // Auth
  selectName: "Alege numele tău",
  password: "Parola noastră",
  passwordHint: "Data întâlnirii noastre (zz/ll/aaaa)",
  loginButton: "Intră",
  loginError: "Parola nu e corectă",
  logout: "Deconectare",

  // Nav
  navHome: "Acasă",
  navCourse: "Curs",
  navTests: "Teste",
  navHistory: "Istoric",
  navStats: "Statistici",

  // Dashboard
  goalLabel: "Obiectiv: Certificare Certiport Networking",
  daysLeft: "zile rămase",
  startCourse: "Începe cursul",
  takeTest: "Dă un test",
  viewStats: "Vezi statistici",
  readiness: "Pregătire",
  notReady: "Mai ai puțin până ești gata",
  readyMessage: "Ești pregătită să dai examenul!",
  motivation: "te besk Carmelica 💗",

  // Course
  courseTitle: "Curs Certiport Networking",
  courseSubtitle: "Toate cele 5 domenii oficiale Certiport ITS Networking",
  startLesson: "Începe lecția",
  continueLesson: "Continuă lecția",
  reviewLesson: "Revizuiește",
  lessonCompleted: "Lecție finalizată",
  markCompleted: "Marchează ca finalizată",
  nextLesson: "Lecția următoare",
  prevLesson: "Lecția precedentă",
  backToCourse: "Înapoi la curs",
  domainProgress: "Progres pe domeniu",

  // Tests
  testsTitle: "Teste de simulare",
  testsSubtitle: "5 teste, 50 de întrebări fiecare, exact ca la examenul real",
  testNumber: "Testul",
  questions: "întrebări",
  duration: "durată",
  passingScore: "Pentru a fi pregătită ai nevoie de 80%+",
  startTest: "Începe testul",
  retakeTest: "Refă testul",
  bestScore: "Cel mai bun scor",
  attempts: "încercări",
  notAttempted: "Neîncercat",
  passed: "Trecut",
  needsWork: "De rezolvat",

  // Test taking
  question: "Întrebarea",
  of: "din",
  flagForReview: "Marchează pentru revizuire",
  flagged: "Marcată",
  next: "Următoarea",
  previous: "Anterioara",
  submit: "Trimite testul",
  submitConfirm: "Sigur trimiți testul? Vei vedea scorul imediat.",
  yes: "Da, trimit",
  no: "Mai am de verificat",
  timeLeft: "Timp rămas",
  unanswered: "Fără răspuns",
  answered: "Răspuns",
  reviewMarked: "Revizuiește",
  goTo: "Mergi la",

  // Results
  yourScore: "Scorul tău",
  correct: "corecte",
  incorrect: "incorecte",
  unansweredCount: "fără răspuns",
  timeSpent: "Timp folosit",
  ready: "Gata de examen!",
  closeReady: "Aproape gata!",
  keepStudying: "Mai învățăm",
  reviewQuestions: "Vezi răspunsurile",
  backToTests: "Înapoi la teste",
  hide: "Ascunde",
  show: "Arată",
  yourAnswer: "Răspunsul tău",
  correctAnswer: "Răspuns corect",
  explanation: "Explicație",

  // History
  historyTitle: "Istoricul tău",
  historySubtitle: "Toate testele și progresul tău, înregistrate cu drag",
  noAttemptsYet: "Nu ai dat niciun test încă. Hai să începem!",
  attempt: "Încercarea",
  date: "Data",
  score: "Scor",

  // Stats
  statsTitle: "Statisticile tale",
  totalAttempts: "Teste date",
  averageScore: "Scor mediu",
  bestOverall: "Cel mai bun scor",
  totalTimeStudied: "Timp total",
  topicMastery: "Stăpânire pe domeniu",
  weakestTopics: "De repetat (sub 80%)",
  strongestTopics: "Punctele tale forte",
  lessonsCompleted: "Lecții finalizate",
  readinessLabel: "Pregătire pentru examen",

  // Generic
  loading: "Se încarcă...",
  yes_short: "Da",
  no_short: "Nu",
  cancel: "Renunț",
  confirm: "Confirm",
};

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
