const taskType = document.getElementById("task-type");
const codeBox = document.getElementById("code-box");
const answerInput = document.getElementById("answer");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const resultText = document.getElementById("result-text");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

let correctAnswer = "11";
let score = 0;

checkBtn.onclick = function() {
  const userAnswer = answerInput.value.trim().toUpperCase();

  if (userAnswer === correctAnswer) {
    resultText.textContent = "Верно! Код прочитан безошибочно.";
    score = score + 1;
    scoreText.textContent = score;
    progressBar.value = score;
  } else {
    resultText.textContent = "Неверно. Программа выведет: " + correctAnswer;
  }
};

nextBtn.onclick = function() {
  const mode = taskType.value;
  const variant = Math.floor(Math.random() * 3);

  if (mode === "if_else") {
    // РЕЖИМ 1: Разные ветвления (арифметика, YES/NO с and/or, проверка делимости)
    if (variant === 0) {
      const a = Math.floor(Math.random() * 11) + 2;
      const b = Math.floor(Math.random() * 11) + 2;
      correctAnswer = String((a > b) ? (a + b * 2) : (a * 2 - b));

      codeBox.textContent =
        "a = " + a + "\n" +
        "b = " + b + "\n" +
        "if a > b:\n" +
        "    print(a + b * 2)\n" +
        "else:\n" +
        "    print(a * 2 - b)";

    } else if (variant === 1) {
      // Составное условие с or / and и выводом YES / NO (как в ИнфоЛабе)
      const s = Math.floor(Math.random() * 12) + 1;
      const t = Math.floor(Math.random() * 12) + 1;
      const lim1 = Math.floor(Math.random() * 5) + 4;
      const lim2 = Math.floor(Math.random() * 5) + 4;
      const useOr = Math.random() > 0.5;

      if (useOr) {
        correctAnswer = (s < lim1 || t > lim2) ? "YES" : "NO";
        codeBox.textContent =
          "s = " + s + "\n" +
          "t = " + t + "\n" +
          "if s < " + lim1 + " or t > " + lim2 + ":\n" +
          "    print('YES')\n" +
          "else:\n" +
          "    print('NO')";
      } else {
        correctAnswer = (s >= lim1 && t <= lim2) ? "YES" : "NO";
        codeBox.textContent =
          "s = " + s + "\n" +
          "t = " + t + "\n" +
          "if s >= " + lim1 + " and t <= " + lim2 + ":\n" +
          "    print('YES')\n" +
          "else:\n" +
          "    print('NO')";
      }

    } else {
      // Ветвление с проверкой остатка от деления %
      const x = Math.floor(Math.random() * 25) + 10;
      const d = Math.floor(Math.random() * 3) + 2; // 2, 3 или 4
      correctAnswer = String((x % d === 0) ? (x / d) : (x + d));

      codeBox.textContent =
        "x = " + x + "\n" +
        "if x % " + d + " == 0:\n" +
        "    print(x // " + d + ")\n" +
        "else:\n" +
        "    print(x + " + d + ")";
    }

  } else if (mode === "loop_for") {
    // РЕЖИМ 2: Циклы for (range, подсчёт по условию, сумма чётных в списке)
    if (variant === 0) {
      const start = Math.floor(Math.random() * 3) + 1;
      const end = start + Math.floor(Math.random() * 3) + 3;
      let s = 0;
      for (let i = start; i < end; i++) {
        s = s + i;
      }
      correctAnswer = String(s);

      codeBox.textContent =
        "s = 0\n" +
        "for i in range(" + start + ", " + end + "):\n" +
        "    s = s + i\n" +
        "print(s)";

    } else if (variant === 1) {
      const nums = new Array();
      const limit = Math.floor(Math.random() * 5) + 4;
      let count = 0;
      for (let i = 0; i < 5; i++) {
        const n = Math.floor(Math.random() * 10) + 1;
        nums.push(n);
        if (n > limit) count++;
      }
      correctAnswer = String(count);

      codeBox.textContent =
        "nums = [" + nums.join(", ") + "]\n" +
        "count = 0\n" +
        "for x in nums:\n" +
        "    if x > " + limit + ":\n" +
        "        count = count + 1\n" +
        "print(count)";

    } else {
      // Сумма только чётных чисел из списка
      const nums = new Array();
      let s = 0;
      for (let i = 0; i < 5; i++) {
        const n = Math.floor(Math.random() * 9) + 1;
        nums.push(n);
        if (n % 2 === 0) s = s + n;
      }
      correctAnswer = String(s);

      codeBox.textContent =
        "nums = [" + nums.join(", ") + "]\n" +
        "s = 0\n" +
        "for x in nums:\n" +
        "    if x % 2 == 0:\n" +
        "        s = s + x\n" +
        "print(s)";
    }

  } else {
    // РЕЖИМ 3: Целочисленное деление //, остаток % и цикл while
    if (variant === 0) {
      const x = Math.floor(Math.random() * 40) + 15;
      const y = Math.floor(Math.random() * 5) + 3;
      const a = Math.floor(x / y);
      const b = x % y;
      correctAnswer = String(a + b);

      codeBox.textContent =
        "x = " + x + "\n" +
        "y = " + y + "\n" +
        "a = x // y\n" +
        "b = x % y\n" +
        "print(a + b)";

    } else if (variant === 1) {
      // Классический цикл while на подсчёт шагов
      let s = Math.floor(Math.random() * 5) + 1;
      const limit = s + Math.floor(Math.random() * 15) + 12;
      const step = Math.floor(Math.random() * 4) + 3;

      const startS = s;
      let n = 0;
      while (s < limit) {
        s = s + step;
        n = n + 1;
      }
      correctAnswer = String(n);

      codeBox.textContent =
        "s = " + startS + "\n" +
        "n = 0\n" +
        "while s < " + limit + ":\n" +
        "    s = s + " + step + "\n" +
        "    n = n + 1\n" +
        "print(n)";

    } else {
      // Цикл while с умножением
      let x = Math.floor(Math.random() * 3) + 1;
      const limit = Math.floor(Math.random() * 20) + 20;
      const startX = x;
      while (x <= limit) {
        x = x * 2;
      }
      correctAnswer = String(x);

      codeBox.textContent =
        "x = " + startX + "\n" +
        "while x <= " + limit + ":\n" +
        "    x = x * 2\n" +
        "print(x)";
    }
  }

  answerInput.value = "";
  resultText.textContent = "";
};

taskType.onchange = nextBtn.onclick;
