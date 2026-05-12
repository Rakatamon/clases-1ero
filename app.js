const questionsPrimary = [
  {
    id: "q1",
    level: "medio-facil",
    prompt: "Que hace esta linea?",
    code: 'edad = int(input("Ingrese su edad: "))',
    options: [
      "Pide la edad y la guarda como texto",
      "Pide la edad y la guarda como numero entero",
      "Imprime la edad sin pedirla",
      "Convierte la edad a decimal",
    ],
    answer: 1,
    explanation: "int() convierte la entrada a entero antes de guardarla.",
  },
  {
    id: "q2",
    level: "medio-facil",
    prompt: "Que imprime este codigo?",
    code: "num1 = 6\nnum2 = 4\nprint(num1 + num2)",
    options: ["10", "24", "2", "64"],
    answer: 0,
    explanation: "Suma 6 + 4 = 10.",
  },
  {
    id: "q3",
    level: "medio-facil",
    prompt: "Que imprime este codigo?",
    code: 'nombre = "Ana"\nprint(nombre * 2)',
    options: ["Ana2", "AnaAna", "Error", "2Ana"],
    answer: 1,
    explanation: "Multiplicar un string repite el texto.",
  },
  {
    id: "q4",
    level: "medio-facil",
    prompt: "Completa el codigo para mostrar el triple de un numero.",
    code: 'numero = int(input("Ingrese un numero: "))\nprint(f"El triple es: ______")',
    options: [
      "numero * 2",
      "numero + 3",
      "numero * 3",
      "numero / 3",
    ],
    answer: 2,
    explanation: "El triple es multiplicar por 3.",
  },
  {
    id: "q5",
    level: "medio-facil",
    prompt: "Que imprime este codigo?",
    code: "print(14 // 4)",
    options: ["3.5", "3", "4", "2"],
    answer: 1,
    explanation: "// devuelve solo el cociente entero.",
  },
  {
    id: "q6",
    level: "medio",
    prompt: "Que imprime este codigo?",
    code: "print(14 % 4)",
    options: ["2", "3", "4", "0"],
    answer: 0,
    explanation: "14 dividido entre 4 deja resto 2.",
  },
  {
    id: "q7",
    level: "medio",
    prompt: "Completa el area de un rectangulo.",
    code: 'base = float(input("Base: "))\naltura = float(input("Altura: "))\narea = ________\nprint(f"Area: {area}")',
    options: ["base + altura", "base * altura", "base / altura", "altura - base"],
    answer: 1,
    explanation: "Area de rectangulo = base * altura.",
  },
  {
    id: "q8",
    level: "medio",
    prompt: "Que falta para que funcione este programa?",
    code: "cateto1 = float(input('Ingrese el primer cateto: '))\ncateto2 = float(input('Ingrese el segundo cateto: '))\nhipotenusa = math.sqrt(cateto1**2 + cateto2**2)\nprint(f'La hipotenusa es: {hipotenusa}')",
    options: ["int()", "import math", "print()", "input()"],
    answer: 1,
    explanation: "Se usa math.sqrt, por eso falta import math.",
  },
  {
    id: "q9",
    level: "medio",
    prompt: "Que imprime este codigo?",
    code: "print(2 ** 4)",
    options: ["6", "8", "16", "24"],
    answer: 2,
    explanation: "2 elevado a la 4 es 16.",
  },
  {
    id: "q10",
    level: "medio",
    prompt: "Que esta mal en este codigo?",
    code: "precio = float(input('Precio: '))\niva = precio * 12\nprint(f'IVA: {iva}')",
    options: [
      "No hay error",
      "El IVA debe ser precio * 0.12",
      "Se debe usar int()",
      "print no esta bien escrito",
    ],
    answer: 1,
    explanation: "El porcentaje se expresa como decimal: 0.12.",
  },
  {
    id: "q11",
    level: "medio",
    prompt: "Completa el codigo para mostrar horas y minutos a partir de 190 minutos.",
    code: "minutos = 190\nhoras = ________\nresto = ________\nprint(f'190 minutos son {horas} horas y {resto} minutos')",
    options: [
      "190 / 60 y 190 * 60",
      "190 // 60 y 190 % 60",
      "190 % 60 y 190 // 60",
      "190 + 60 y 190 - 60",
    ],
    answer: 1,
    explanation: "Cociente entero para horas y modulo para resto.",
  },
  {
    id: "q12",
    level: "medio",
    prompt: "Que imprime este codigo?",
    code: 'nombre = "Luis"\nprint(f"Hola, {nombre} {nombre}")',
    options: ["Hola, Luis", "Hola, Luis Luis", "Hola, nombre nombre", "Error"],
    answer: 1,
    explanation: "La f-string inserta dos veces la variable.",
  },
  {
    id: "q13",
    level: "medio",
    prompt: "Que falta para que la f-string funcione?",
    code: "nombre = input('Nombre: ')\nprint('Hola, {nombre}')",
    options: [
      "Agregar una f antes de las comillas",
      "Cambiar print por input",
      "Quitar las llaves",
      "Usar int()",
    ],
    answer: 0,
    explanation: "Se necesita f al inicio del string.",
  },
  {
    id: "q14",
    level: "medio",
    prompt: "Que imprime este codigo?",
    code: "print(math.sqrt(81))",
    options: ["8", "9", "81", "Error"],
    answer: 3,
    explanation: "Falta import math, asi que da error.",
  },
  {
    id: "q15",
    level: "medio",
    prompt: "Que esta mal en este codigo?",
    code: "num1 = int(input('Ingrese el primer numero: '))\nnum2 = int(input('Ingrese el segundo numero: '))\nprint(f'La division es: {num1 / 0}')",
    options: [
      "No hay error",
      "Se divide por cero",
      "Falta int()",
      "Falta print",
    ],
    answer: 1,
    explanation: "No se puede dividir entre 0.",
  },
  {
    id: "q16",
    level: "medio-dificil",
    prompt: "Que imprime este codigo?",
    code: "a = 12\nb = 5\nprint(a // b)\nprint(a % b)",
    options: ["2 y 2", "2 y 5", "12 y 5", "3 y 2"],
    answer: 0,
    explanation: "12 // 5 = 2 y 12 % 5 = 2.",
  },
  {
    id: "q17",
    level: "medio-dificil",
    prompt: "Que esta mal en este codigo?",
    code: "import math\nnumero = 36\nraiz = math.squareroot(numero)\nprint(f'La raiz es: {raiz}')",
    options: [
      "No hay error",
      "La funcion es math.sqrt(numero)",
      "Se debe usar int()",
      "La variable raiz no existe",
    ],
    answer: 1,
    explanation: "La funcion correcta es math.sqrt.",
  },
  {
    id: "q18",
    level: "medio-dificil",
    prompt: "Completa el codigo para calcular el promedio de 4 notas.",
    code: "n1 = float(input('Nota 1: '))\nn2 = float(input('Nota 2: '))\nn3 = float(input('Nota 3: '))\nn4 = float(input('Nota 4: '))\npromedio = __________________\nprint(f'Promedio: {promedio}')",
    options: [
      "n1 + n2 + n3 + n4 / 4",
      "(n1 + n2 + n3 + n4) / 4",
      "(n1 + n2 + n3) / 4",
      "n1 + n2 + n3 + n4",
    ],
    answer: 1,
    explanation: "Se suman todas y se divide para 4.",
  },
  {
    id: "q19",
    level: "dificil",
    prompt: "Que imprime este codigo?",
    code: "numero = 9\nprint(numero ** 2 + 1)",
    options: ["82", "83", "91", "100"],
    answer: 0,
    explanation: "9**2 es 81, mas 1 es 82.",
  },
  {
    id: "q20",
    level: "dificil",
    prompt: "Que imprime este codigo?",
    code: "import math\nprint(math.sqrt(2) * math.sqrt(2))",
    options: ["1", "2", "4", "Error"],
    answer: 1,
    explanation: "Raiz de 2 por raiz de 2 da 2.",
  },
  {
    id: "q21",
    level: "dificil",
    prompt: "Que esta mal en este codigo?",
    code: "nombre = input('Nombre: ')\nprint(f'Hola, {nombree}')",
    options: [
      "No hay error",
      "La variable se llama nombre, no nombree",
      "Falta input()",
      "Falta la f",
    ],
    answer: 1,
    explanation: "Se uso una variable con nombre mal escrito.",
  },
  {
    id: "q22",
    level: "dificil",
    prompt: "Que imprime este codigo?",
    code: "minutos = 125\nprint(minutos // 60)\nprint(minutos % 60)",
    options: ["2 y 5", "2 y 10", "3 y 5", "1 y 65"],
    answer: 0,
    explanation: "125 // 60 = 2 y 125 % 60 = 5.",
  },
  {
    id: "q23",
    level: "dificil",
    prompt: "Completa el codigo para calcular el area de un circulo con math.pi.",
    code: "import math\nradio = float(input('Radio: '))\narea = __________________\nprint(f'Area: {area}')",
    options: [
      "math.pi * radio",
      "math.pi * radio ** 2",
      "2 * math.pi * radio",
      "math.pi + radio ** 2",
    ],
    answer: 1,
    explanation: "Area de circulo = pi * radio^2.",
  },
  {
    id: "q24",
    level: "dificil",
    prompt: "Que imprime este codigo?",
    code: "a = 7\nb = 2\nprint(a / b)\nprint(a // b)",
    options: ["3.5 y 3", "3 y 3", "4 y 3", "3.5 y 2"],
    answer: 0,
    explanation: "Division normal da 3.5 y entera da 3.",
  },
];

const questionsRetry = [
  {
    id: "r1",
    level: "facil",
    prompt: "Que hace esta linea?",
    code: 'nombre = input("Ingrese su nombre: ")',
    options: [
      "Convierte el nombre en numero",
      "Pide un dato y lo guarda como texto",
      "Imprime el nombre en pantalla",
      "Borra la variable",
    ],
    answer: 1,
    explanation: "input() pide un dato y lo guarda como texto.",
  },
  {
    id: "r2",
    level: "facil",
    prompt: "Que imprime este codigo?",
    code: "print(5 + 7)",
    options: ["12", "57", "17", "Error"],
    answer: 0,
    explanation: "5 + 7 = 12.",
  },
  {
    id: "r3",
    level: "facil",
    prompt: "Que imprime este codigo?",
    code: "print(9 // 2)",
    options: ["4.5", "4", "5", "2"],
    answer: 1,
    explanation: "// devuelve el cociente entero.",
  },
  {
    id: "r4",
    level: "facil",
    prompt: "Que imprime este codigo?",
    code: "print(9 % 2)",
    options: ["0", "1", "2", "3"],
    answer: 1,
    explanation: "9 dividido entre 2 deja resto 1.",
  },
  {
    id: "r5",
    level: "facil",
    prompt: "Que falta para que la f-string funcione?",
    code: "edad = 15\nprint('Tengo {edad} anos')",
    options: [
      "Agregar una f antes del texto",
      "Cambiar print por input",
      "Quitar las llaves",
      "Usar int()",
    ],
    answer: 0,
    explanation: "Se necesita f al inicio del string.",
  },
  {
    id: "r6",
    level: "facil",
    prompt: "Que falta al inicio para que funcione?",
    code: "raiz = math.sqrt(49)\nprint(raiz)",
    options: ["int()", "print()", "import math", "input()"],
    answer: 2,
    explanation: "Se usa math.sqrt, por eso falta import math.",
  },
  {
    id: "r7",
    level: "facil",
    prompt: "Completa el area de un triangulo.",
    code: "base = 10\naltura = 4\narea = ________",
    options: ["base * altura", "(base * altura) / 2", "base + altura", "base / altura"],
    answer: 1,
    explanation: "Area = (base * altura) / 2.",
  },
  {
    id: "r8",
    level: "facil",
    prompt: "Que imprime este codigo?",
    code: "print(3 ** 2)",
    options: ["6", "9", "8", "Error"],
    answer: 1,
    explanation: "3**2 es 9.",
  },
  {
    id: "r9",
    level: "facil",
    prompt: "Que imprime este codigo?",
    code: 'print("Hola" * 3)',
    options: ["Hola3", "HolaHolaHola", "Error", "3Hola"],
    answer: 1,
    explanation: "Multiplicar un string repite el texto.",
  },
  {
    id: "r10",
    level: "facil",
    prompt: "Completa el promedio de 2 notas.",
    code: "n1 = 8\nn2 = 6\npromedio = ________",
    options: ["(n1 + n2) / 2", "n1 + n2 / 2", "n1 * n2", "n1 + n2"],
    answer: 0,
    explanation: "Se suma y se divide para 2.",
  },
  {
    id: "r11",
    level: "facil",
    prompt: "Completa horas y minutos a partir de 130 minutos.",
    code: "minutos = 130\nhoras = ________\nresto = ________",
    options: [
      "130 // 60 y 130 % 60",
      "130 / 60 y 130 % 60",
      "130 % 60 y 130 // 60",
      "130 + 60 y 130 - 60",
    ],
    answer: 0,
    explanation: "Cociente entero y modulo.",
  },
  {
    id: "r12",
    level: "facil",
    prompt: "Que esta mal en este codigo?",
    code: "nombre = input('Nombre: ')\nprint(f'Hola, {nomre}')",
    options: [
      "No hay error",
      "La variable esta mal escrita",
      "Falta input()",
      "Falta la f",
    ],
    answer: 1,
    explanation: "La variable correcta es nombre.",
  },
];

const storageKey = "banco_preguntas_clase1";
const questionsContainer = document.getElementById("questions");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const summaryText = document.getElementById("summary-text");
const reviewEl = document.getElementById("review");
const finalizeBtn = document.getElementById("finalize");
const retryBtn = document.getElementById("retry");
const statusEl = document.getElementById("status");

const getBank = (mode) => (mode === "retry" ? questionsRetry : questionsPrimary);

const mulberry32 = (seed) => {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffleWithSeed = (array, seed) => {
  const result = [...array];
  const rng = mulberry32(seed);
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const buildDefaultState = () => ({
  answers: {},
  finalized: false,
  mode: "primary",
  attempt: 0,
  seed: Date.now(),
  order: [],
});

const loadState = () => {
  const raw = localStorage.getItem(storageKey);
  return raw ? JSON.parse(raw) : buildDefaultState();
};

const saveState = (state) => {
  localStorage.setItem(storageKey, JSON.stringify(state));
};

const ensureOrder = (state) => {
  const bank = getBank(state.mode);
  if (!state.order || state.order.length !== bank.length) {
    state.order = shuffleWithSeed(
      bank.map((question) => question.id),
      state.seed
    );
  }
};

const calculateScore = (answers, state) => {
  const bank = getBank(state.mode);
  const questionMap = new Map(bank.map((q) => [q.id, q]));
  const totalQuestions = bank.length;
  const pointsPerQuestion = 100 / totalQuestions;
  let correct = 0;

  state.order.forEach((questionId) => {
    const question = questionMap.get(questionId);
    if (question && answers[question.id] === question.answer) {
      correct += 1;
    }
  });

  return {
    score: Math.round(correct * pointsPerQuestion),
    correct,
    total: totalQuestions,
  };
};

const updateSummary = (state) => {
  const bank = getBank(state.mode);
  const answeredCount = Object.keys(state.answers).length;
  const total = bank.length;
  progressBar.style.width = `${(answeredCount / total) * 100}%`;
  progressText.textContent = `${answeredCount}/${total} respondidas`;
  finalizeBtn.disabled = answeredCount !== total || state.finalized;

  if (!state.finalized) {
    scoreEl.textContent = "0";
    summaryText.textContent =
      "Responde todas las preguntas y luego finaliza para ver tu calificacion.";
    reviewEl.innerHTML = "";
    statusEl.textContent = state.attempt > 0
      ? "Segundo intento en progreso."
      : "";
    retryBtn.style.display = "none";
    return;
  }

  const { score, correct } = calculateScore(state.answers, state);
  scoreEl.textContent = score;
  summaryText.textContent = `Tu calificacion final es ${score}/100. Aciertos: ${correct} de ${total}.`;

  if (score < 70 && state.attempt === 0) {
    retryBtn.style.display = "block";
    statusEl.textContent = "Puedes reintentar con preguntas mas faciles.";
  } else {
    retryBtn.style.display = "none";
    statusEl.textContent = "Pagina bloqueada. Resultado guardado.";
  }
};

const renderReview = (state) => {
  if (!state.finalized) {
    reviewEl.innerHTML = "";
    return;
  }

  const bank = getBank(state.mode);
  const questionMap = new Map(bank.map((q) => [q.id, q]));
  const wrongAnswers = state.order.filter((id) => {
    const question = questionMap.get(id);
    return question && state.answers[id] !== question.answer;
  });

  if (wrongAnswers.length === 0) {
    reviewEl.innerHTML =
      "<div class=\"review-card\"><h4>Excelente trabajo</h4><p>Respondiste todo correctamente.</p></div>";
    return;
  }

  reviewEl.innerHTML = wrongAnswers
    .map((id) => {
      const question = questionMap.get(id);
      const userIndex = state.answers[id];
      const userAnswer =
        userIndex !== undefined ? question.options[userIndex] : "Sin respuesta";
      const correctAnswer = question.options[question.answer];
      return `
        <div class="review-card">
          <h4>${question.prompt}</h4>
          <p><strong>Tu respuesta:</strong> ${userAnswer}</p>
          <p><strong>Correcta:</strong> ${correctAnswer}</p>
          <p>${question.explanation}</p>
        </div>
      `;
    })
    .join("");
};

const renderQuestions = (state) => {
  questionsContainer.innerHTML = "";
  const bank = getBank(state.mode);
  const questionMap = new Map(bank.map((q) => [q.id, q]));
  questionsContainer.classList.toggle("locked", state.finalized);

  state.order.forEach((questionId, index) => {
    const question = questionMap.get(questionId);
    if (!question) {
      return;
    }
    const wrapper = document.createElement("article");
    wrapper.className = "question";

    const title = document.createElement("h4");
    title.textContent = `${index + 1}. (${question.level}) ${question.prompt}`;

    wrapper.appendChild(title);

    if (question.code) {
      const code = document.createElement("pre");
      code.className = "code";
      code.textContent = question.code;
      wrapper.appendChild(code);
    }

    const options = document.createElement("div");
    options.className = "options";

    question.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = question.id;
      input.value = optionIndex;
      input.checked = state.answers[question.id] === optionIndex;
      input.disabled = state.finalized;

      input.addEventListener("change", () => {
        state.answers[question.id] = optionIndex;
        saveState(state);
        updateSummary(state);
        renderQuestions(state);
      });

      const text = document.createElement("span");
      text.textContent = option;

      label.appendChild(input);
      label.appendChild(text);
      options.appendChild(label);
    });

    wrapper.appendChild(options);

    questionsContainer.appendChild(wrapper);
  });
};

const state = loadState();
ensureOrder(state);
saveState(state);
renderQuestions(state);
updateSummary(state);
renderReview(state);

finalizeBtn.addEventListener("click", () => {
  const bank = getBank(state.mode);
  if (Object.keys(state.answers).length !== bank.length) {
    statusEl.textContent = "Responde todas las preguntas antes de finalizar.";
    return;
  }
  state.finalized = true;
  saveState(state);
  renderQuestions(state);
  updateSummary(state);
  renderReview(state);
});

retryBtn.addEventListener("click", () => {
  state.mode = "retry";
  state.attempt = 1;
  state.finalized = false;
  state.answers = {};
  state.seed = Date.now() + Math.floor(Math.random() * 1000);
  state.order = [];
  ensureOrder(state);
  saveState(state);
  renderQuestions(state);
  updateSummary(state);
  renderReview(state);
});
