const taskType = document.getElementById("task-type");
const basesControls = document.getElementById("bases-controls");
const fromBaseSelect = document.getElementById("from-base");
const toBaseSelect = document.getElementById("to-base");

const taskText = document.getElementById("task-text");
const answerInput = document.getElementById("answer");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const resultText = document.getElementById("result-text");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

let correctAnswer = "1101";
let score = 0;

checkBtn.onclick = function() {
  const userAnswer = answerInput.value.trim().toUpperCase();

  if (userAnswer === correctAnswer) {
    resultText.textContent = "Верно! Перевод выполнен точно.";
    score = score + 1;
    scoreText.textContent = score;
    progressBar.value = score;
  } else {
    resultText.textContent = "Неверно. Правильный ответ: " + correctAnswer;
  }
};

nextBtn.onclick = function() {
  const mode = taskType.value;

  if (mode === "convert") {
    basesControls.style.display = "flex";

    let fromBase = Number(fromBaseSelect.value);
    let toBase = Number(toBaseSelect.value);

    // Защита: если выбраны две одинаковые системы, автоматически меняем целевую
    if (fromBase === toBase) {
      toBase = (fromBase === 10) ? 2 : 10;
      toBaseSelect.value = String(toBase);
    }

    // Генерируем число в 10-й системе от 15 до 120 и переводим в обе выбранные системы
    const decNum = Math.floor(Math.random() * 106) + 15;
    const sourceText = decNum.toString(fromBase).toUpperCase();
    correctAnswer = decNum.toString(toBase).toUpperCase();

    taskText.innerHTML = "Переведи число <b>" + sourceText + "</b> из системы с основанием <b>" + fromBase + "</b> в систему с основанием <b>" + toBase + "</b>.";

  } else {
    // Прячем выбор систем в режиме сравнения чисел ВПР
    basesControls.style.display = "none";

    const n1 = Math.floor(Math.random() * 35) + 15;
    const n2 = Math.floor(Math.random() * 35) + 15;
    const n3 = Math.floor(Math.random() * 35) + 15;

    const findMax = Math.random() > 0.5;
    const target = findMax ? Math.max(n1, n2, n3) : Math.min(n1, n2, n3);
    const word = findMax ? "наибольшее" : "наименьшее";

    correctAnswer = String(target);
    taskText.innerHTML = "Среди приведённых ниже трёх чисел найдите <b>" + word + "</b> и запишите его в ответе в <b>десятичной</b> системе счисления:<br><br>" +
      "<b>" + n1.toString(2) + "</b> (в 2-й), &nbsp; <b>" + n2.toString(8) + "</b> (в 8-й), &nbsp; <b>" + n3.toString(16).toUpperCase() + "</b> (в 16-й).";
  }

  answerInput.value = "";
  resultText.textContent = "";
};

// Сразу обновляем пример при смене режима или любой из систем счисления
taskType.onchange = nextBtn.onclick;
fromBaseSelect.onchange = nextBtn.onclick;
toBaseSelect.onchange = nextBtn.onclick;
