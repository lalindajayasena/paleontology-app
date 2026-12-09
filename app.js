
"use strict";

/* PALEONTOLOGY LEARNING ACADEMY
   Version 1.0
   Progress is stored locally on this device.
*/

const dailyQuestions = [
  {
    question: "Which geological period is associated with the origin of the first known tetrapods?",
    options: [
      "Cambrian",
      "Devonian",
      "Jurassic",
      "Permian"
    ],
    answer: 1,
    explanation: "The Devonian Period (419–359 million years ago) witnessed the evolution of early tetrapods from lobe-finned fish. Tiktaalik is an important transitional fossil, although it is not necessarily a direct ancestor of later tetrapods."
  },
  {
    question: "What does the term homology mean in evolutionary biology?",
    options: [
      "Structures with similar functions only",
      "Structures inherited from a common ancestor",
      "Structures that evolved independently",
      "Structures with identical sizes"
    ],
    answer: 1,
    explanation: "Homologous structures share an evolutionary origin through common ancestry. Their functions may differ. The forelimbs of humans, whales and bats are a classic example."
  },
  {
    question: "What is the primary purpose of stratigraphic correlation?",
    options: [
      "Measuring an animal's body mass",
      "Determining genetic similarity",
      "Comparing and relating rock layers",
      "Identifying the sex of fossils"
    ],
    answer: 2,
    explanation: "Stratigraphic correlation allows geologists to compare rock sequences from different locations and establish their relative geological relationships."
  }
];

const today = new Date().toISOString().slice(0, 10);

const STORAGE_KEY = "paleontology_academy_progress_v1";

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === "object") return saved;
  } catch (error) {
    console.warn("Could not load saved progress.");
  }

  return {
    completedDays: [],
    totalCorrect: 0,
    quizzesTaken: 0
  };
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn("Progress could not be saved on this device.");
  }
}

function createQuiz() {
  const main = document.querySelector("main");
  const principles = document.querySelector(".principles");

  if (!main || !principles) return;

  const section = document.createElement("section");
  section.id = "daily-quiz";
  section.className = "curriculum";

  section.innerHTML = `
    <p class="eyebrow">TEST YOUR SCIENTIFIC THINKING</p>
    <h2>Daily paleontology challenge</h2>
    <p class="section-intro">
      Three questions. Three opportunities to develop
      your understanding of ancient life.
    </p>

    <div class="quiz-card">
      <div class="quiz-heading">
        <span>DAILY KNOWLEDGE TEST</span>
        <span>${today}</span>
      </div>

      <div id="quiz-questions"></div>

      <div id="quiz-result" aria-live="polite"></div>
    </div>
  `;

  main.insertBefore(section, principles);

  const container = document.getElementById("quiz-questions");

  const alreadyCompleted = progress.completedDays.includes(today);

  if (alreadyCompleted) {
    container.innerHTML = `
      <p class="quiz-completed">
        You have completed today's challenge.
        Your results are saved on this device.
      </p>
    `;
    return;
  }

  dailyQuestions.forEach((item, index) => {
    const question = document.createElement("article");
    question.className = "question-card";

    const number = document.createElement("p");
    number.className = "question-number";
    number.textContent = `QUESTION ${index + 1} OF 3`;

    const title = document.createElement("h3");
    title.textContent = item.question;

    question.append(number, title);

    const feedback = document.createElement("div");
    feedback.className = "answer-feedback";
    feedback.setAttribute("aria-live", "polite");

    item.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.className = "answer-option";
      button.textContent = option;
      button.type = "button";

      button.addEventListener("click", () => {
        if (question.dataset.answered === "true") return;

        question.dataset.answered = "true";

        const correct = optionIndex === item.answer;

        if (correct) {
          progress.totalCorrect++;
        }

        question.querySelectorAll("button").forEach((choice, i) => {
          choice.disabled = true;

          if (i === item.answer) {
            choice.classList.add("correct-answer");
          } else if (i === optionIndex && !correct) {
            choice.classList.add("wrong-answer");
          }
        });

        feedback.textContent =
          (correct ? "Correct! " : "Not quite. ") +
          item.explanation;

        feedback.classList.add("visible");

        if (document.querySelectorAll(
          '.question-card[data-answered="true"]'
        ).length === dailyQuestions.length) {
          finishQuiz();
        }
      });

      question.appendChild(button);
    });

    question.appendChild(feedback);
    container.appendChild(question);
  });
}

function finishQuiz() {
  if (!progress.completedDays.includes(today)) {
    progress.completedDays.push(today);
    progress.quizzesTaken++;
    saveProgress();
  }

  const result = document.getElementById("quiz-result");

  const score = document.querySelectorAll(
    ".correct-answer"
  ).length;

  result.innerHTML = `
    <div class="quiz-summary">
      <h3>Challenge completed!</h3>
      <p>Your score: <strong>${score} / 3</strong></p>
      <p>Correct answers: ${progress.totalCorrect}</p>
      <p>Completed daily challenges: ${progress.quizzesTaken}</p>
      <p>Come back tomorrow for another challenge.</p>
    </div>
  `;
}

function initializeAcademy() {
  createQuiz();

  console.log("Paleontology Learning Academy initialized.");
}

document.addEventListener("DOMContentLoaded", initializeAcademy);
