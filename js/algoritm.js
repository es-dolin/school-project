const taskType = document.getElementById("task-type");
const commandsDesc = document.getElementById("commands-desc");
const taskText = document.getElementById("task-text");
const answerInput = document.getElementById("answer");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const resultText = document.getElementById("result-text");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

let correctAnswer = "17";
let score = 0;

checkBtn.onclick = function() {
  const userAnswer = answerInput.value.trim();

  if (userAnswer === correctAnswer) {
    resultText.textContent = "Верно! Алгоритм решён безупречно.";
    score = score + 1;
    scoreText.textContent = score;
    progressBar.value = score;
  } else {
    resultText.textContent = "Неверно. Правильный ответ: " + correctAnswer;
  }
};

nextBtn.onclick = function() {
  const mode = taskType.value;

  if (mode === "forward") {
    // 1. Прямой ход со случайными командами (+a и *m)
    const addVal = Math.floor(Math.random() * 3) + 1; // +1, +2 или +3
    const mulVal = Math.floor(Math.random() * 2) + 2; // *2 или *3
    const isMinus = Math.random() > 0.7; // Иногда вместо прибавления делаем вычитание

    const cmd1Text = isMinus ? ("Вычти " + addVal) : ("Прибавь " + addVal);
    commandsDesc.innerHTML = "У исполнителя две команды, которым присвоены номера:<br><b>1. " + cmd1Text + "</b><br><b>2. Умножь на " + mulVal + "</b>";

    let num = Math.floor(Math.random() * 5) + 4; // Старт от 4 до 8
    const startNum = num;
    let program = "";

    for (let i = 0; i < 5; i++) {
      const cmd = Math.random() > 0.5 ? "1" : "2";
      program = program + cmd;
      if (cmd === "1") {
        num = isMinus ? (num - addVal) : (num + addVal);
      } else {
        num = num * mulVal;
      }
    }

    correctAnswer = String(num);
    taskText.innerHTML = "Какое число получится из числа <b>" + startNum + "</b> после выполнения программы <b>" + program + "</b>?";

  } else if (mode === "reverse") {
    // 2. Обратный ход (с гарантированно однозначным восстановлением)
    const mulVal = Math.random() > 0.5 ? 2 : 3;
    commandsDesc.innerHTML = "У исполнителя две команды, которым присвоены номера:<br><b>1. Прибавь 1</b><br><b>2. Умножь на " + mulVal + "</b>";

    let num = Math.floor(Math.random() * 4) + 2;
    const startNum = num;
    let program = "";

    for (let i = 0; i < 5; i++) {
      // Чтобы обратный ход всегда решался однозначно, делаем +1 если текущее число + 1 не делится на mulVal, или умножаем
      let cmd = Math.random() > 0.5 ? "1" : "2";
      if (cmd === "1" && (num + 1) % mulVal === 0) {
        cmd = "2";
      }
      program = program + cmd;
      num = (cmd === "1") ? (num + 1) : (num * mulVal);
    }

    correctAnswer = program;
    taskText.innerHTML = "Составь программу из 5 команд, которая переводит число <b>" + startNum + "</b> в число <b>" + num + "</b>.";

  } else {
    // 3. Поиск неизвестного параметра b (классика ВПР/ОГЭ)
    const addVal = Math.floor(Math.random() * 2) + 1; // +1 или +2
    const secretB = Math.floor(Math.random() * 5) + 2; // Неизвестное b от 2 до 6

    commandsDesc.innerHTML = "У исполнителя две команды, которым присвоены номера:<br><b>1. Прибавь " + addVal + "</b><br><b>2. Умножь на b</b><br><i>(b — неизвестное натуральное число, b &ge; 2)</i>";

    let num = Math.floor(Math.random() * 5) + 2;
    const startNum = num;
    // Выбираем шаблон из 5 команд, где ровно одна или две команды "2", чтобы уравнение решалось в уме
    const templates = new Array("11211", "12111", "11121", "21111");
    const program = templates[Math.floor(Math.random() * templates.length)];

    for (let i = 0; i < program.length; i++) {
      if (program[i] === "1") {
        num = num + addVal;
      } else {
        num = num * secretB;
      }
    }

    correctAnswer = String(secretB);
    taskText.innerHTML = "Известно, что программа <b>" + program + "</b> переводит число <b>" + startNum + "</b> в число <b>" + num + "</b>. Определите значение <b>b</b>.";
  }

  answerInput.value = "";
  resultText.textContent = "";
};

taskType.onchange = nextBtn.onclick;
