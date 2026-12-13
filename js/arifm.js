const taskType = document.getElementById("task-type");
const taskText = document.getElementById("task-text");
const answerInput = document.getElementById("answer");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const resultText = document.getElementById("result-text");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

let correctAnswer = "48";
let score = 0;

checkBtn.onclick = function() {
  const userAnswer = answerInput.value.trim().toLowerCase();

  if (userAnswer === correctAnswer) {
    resultText.textContent = "Верно! Отличный расчёт.";
    score = score + 1;
    scoreText.textContent = score;
    progressBar.value = score;
  } else {
    resultText.textContent = "Неверно. Правильный ответ: " + correctAnswer;
  }
};

nextBtn.onclick = function() {
  const mode = taskType.value;

  if (mode === "sentence") {
    // 1. Объём предложения
    const bitOptions = new Array(8, 16, 32);
    const bitsPerChar = bitOptions[Math.floor(Math.random() * bitOptions.length)];
    const charsCount = Math.floor(Math.random() * 41) + 10;

    correctAnswer = String(charsCount * (bitsPerChar / 8));
    taskText.innerHTML = "В одной из кодировок каждый символ кодируется <b>" + bitsPerChar + " битами</b>. Определите размер в <b>байтах</b> предложения из <b>" + charsCount + "</b> символов.";

  } else if (mode === "vpr_word") {
    // 2. Классика ВПР №1: вычёркивание слова из списка
    const words = new Array("Ель", "Клён", "Осина", "Берёза", "Каштан", "Эвкалипт", "Лиственница");
    const bitOptions = new Array(8, 16, 32);
    const bitsPerChar = bitOptions[Math.floor(Math.random() * bitOptions.length)];
    const bytesPerChar = bitsPerChar / 8;

    const targetWord = words[Math.floor(Math.random() * words.length)];
    // Удалили само слово + 1 запятую + 1 пробел (итого длина слова + 2 символа)
    const removedBytes = (targetWord.length + 2) * bytesPerChar;

    correctAnswer = targetWord.toLowerCase();
    taskText.innerHTML = "В кодировке каждый символ кодируется <b>" + bitsPerChar + " битами</b>. Вова написал текст (в нём нет лишних пробелов):<br><br>" +
      "<i>«Ель, клён, осина, берёза, каштан, эвкалипт, лиственница — деревья».</i><br><br>" +
      "Ученик вычеркнул из списка название одного из деревьев, а также ставшие лишними запятую и пробел. При этом размер нового предложения оказался на <b>" + removedBytes + " байт</b> меньше. Напишите в ответе вычеркнутое слово.";

  } else {
    // 3. Перевод единиц информации
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const kb = Math.floor(Math.random() * 8) + 2; // от 2 до 9 Кбайт
      correctAnswer = String(kb * 1024);
      taskText.innerHTML = "Переведите <b>" + kb + " Кбайт</b> в <b>байты</b>.";
    } else if (variant === 1) {
      const bytes = (Math.floor(Math.random() * 15) + 4) * 8; // кратно 8
      correctAnswer = String(bytes * 8);
      taskText.innerHTML = "Переведите <b>" + bytes + " байт</b> в <b>биты</b>.";
    } else {
      const mb = Math.floor(Math.random() * 6) + 2; // от 2 до 7 Мбайт
      correctAnswer = String(mb * 1024);
      taskText.innerHTML = "Переведите <b>" + mb + " Мбайт</b> в <b>Кбайты</b>.";
    }
  }

  answerInput.value = "";
  resultText.textContent = "";
};

taskType.onchange = nextBtn.onclick;
