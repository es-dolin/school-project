const taskType = document.getElementById("task-type");
const taskText = document.getElementById("task-text");
const answerInput = document.getElementById("answer");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const resultText = document.getElementById("result-text");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

let correctAnswer = "10";
let score = 0;

// Вспомогательная функция: выбрать случайный элемент из набора
function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

checkBtn.onclick = function() {
  const userAnswer = answerInput.value.trim();

  if (userAnswer === correctAnswer) {
    resultText.textContent = "Верно! Логика сработала безошибочно.";
    score = score + 1;
    scoreText.textContent = score;
    progressBar.value = score;
  } else {
    resultText.textContent = "Неверно. Правильный ответ: " + correctAnswer;
  }
};

nextBtn.onclick = function() {
  const mode = taskType.value;

  if (mode === "min_x") {
    // РЕЖИМ 1: Наименьшее X — тасуем знаки (<, <=), место НЕ и дополнительные условия
    const n = Math.floor(Math.random() * 18) + 6;
    const d = Math.floor(Math.random() * 4) + 2; // делитель от 2 до 5
    const variant = Math.floor(Math.random() * 4);

    if (variant === 0) {
      // НЕ (X < n) И (X чётное) -> X >= n и чётное
      correctAnswer = String((n % 2 === 0) ? n : n + 1);
      taskText.innerHTML = "Напиши наименьшее целое число X, для которого истинно: <b>НЕ (X < " + n + ") И (X чётное)</b>.";
    } else if (variant === 1) {
      // (X >= n) И НЕ (X нечётное) -> поменяли порядок и заменили чётность на НЕ нечётное
      correctAnswer = String((n % 2 === 0) ? n : n + 1);
      taskText.innerHTML = "Напиши наименьшее целое число X, для которого истинно: <b>(X &ge; " + n + ") И НЕ (X нечётное)</b>.";
    } else if (variant === 2) {
      // НЕ (X <= n) И (X делится на d) -> строгий знак <= при НЕ даёт X > n!
      let ans = n + 1;
      while (ans % d !== 0) ans++;
      correctAnswer = String(ans);
      taskText.innerHTML = "Напиши наименьшее целое число X, для которого истинно: <b>НЕ (X &le; " + n + ") И (X делится на " + d + ")</b>.";
    } else {
      // НЕ ((X < n) ИЛИ (X <= m)) -> закон де Моргана (оба условия должны нарушиться)
      const m = n + Math.floor(Math.random() * 5) + 1;
      correctAnswer = String(m + 1);
      taskText.innerHTML = "Напиши наименьшее целое число X, для которого истинно: <b>НЕ ((X < " + n + ") ИЛИ (X &le; " + m + "))</b>.";
    }

  } else if (mode === "max_x") {
    // РЕЖИМ 2: Наибольшее X — тасуем >=, >, И, ИЛИ, отрицания
    const n = Math.floor(Math.random() * 15) + 12;
    const variant = Math.floor(Math.random() * 3);

    if (variant === 0) {
      // НЕ (X >= n) И (X нечётное) -> X < n и нечётное
      const top = n - 1;
      correctAnswer = String((top % 2 !== 0) ? top : top - 1);
      taskText.innerHTML = "Напиши наибольшее целое число X, для которого истинно: <b>НЕ (X &ge; " + n + ") И (X нечётное)</b>.";
    } else if (variant === 1) {
      // НЕ (X > n) И НЕ (X >= m) -> X <= n и X < m
      const m = n - Math.floor(Math.random() * 4);
      correctAnswer = String(m - 1);
      taskText.innerHTML = "Напиши наибольшее целое число X, для которого истинно: <b>НЕ (X > " + n + ") И НЕ (X &ge; " + m + ")</b>.";
    } else {
      // Ложь для выражения с ИЛИ: НЕ (X < n) ИЛИ (X чётное) = ЛОЖЬ -> значит X < n И X нечётное!
      const top = n - 1;
      correctAnswer = String((top % 2 !== 0) ? top : top - 1);
      taskText.innerHTML = "Напиши наибольшее целое число X, для которого <b>ЛОЖНО</b> высказывание: <b>НЕ (X < " + n + ") ИЛИ (X чётное)</b>.";
    }

  } else {
    // РЕЖИМ 3: Выражения с 0 и 1 — разный объём (2 или 3 переменные) и разная структура скобок
    const a = Math.random() > 0.5 ? 1 : 0;
    const b = Math.random() > 0.5 ? 1 : 0;
    const c = Math.random() > 0.5 ? 1 : 0;
    const variant = Math.floor(Math.random() * 4);

    if (variant === 0) {
      // Короткое на 2 переменные: НЕ (A И НЕ B)
      const res = !(a && !b) ? 1 : 0;
      correctAnswer = String(res);
      taskText.innerHTML = "Вычисли значение выражения <b>НЕ (A И НЕ B)</b>, если A = " + a + ", B = " + b + ".";
    } else if (variant === 1) {
      // Среднее на 3 переменные: (A ИЛИ НЕ B) И C
      const res = ((a || !b) && c) ? 1 : 0;
      correctAnswer = String(res);
      taskText.innerHTML = "Вычисли значение выражения <b>(A ИЛИ НЕ B) И C</b>, если A = " + a + ", B = " + b + ", C = " + c + ".";
    } else if (variant === 2) {
      // Объёмное с двойным отрицанием: НЕ (НЕ A ИЛИ (B И C))
      const res = !(!a || (b && c)) ? 1 : 0;
      correctAnswer = String(res);
      taskText.innerHTML = "Вычисли значение выражения <b>НЕ (НЕ A ИЛИ (B И C))</b>, если A = " + a + ", B = " + b + ", C = " + c + ".";
    } else {
      // Обратная цепочка: (НЕ A И B) ИЛИ (A И НЕ C)
      const res = ((!a && b) || (a && !c)) ? 1 : 0;
      correctAnswer = String(res);
      taskText.innerHTML = "Вычисли значение выражения <b>(НЕ A И B) ИЛИ (A И НЕ C)</b>, если A = " + a + ", B = " + b + ", C = " + c + ".";
    }
  }

  answerInput.value = "";
  resultText.textContent = "";
};

taskType.onchange = nextBtn.onclick;
