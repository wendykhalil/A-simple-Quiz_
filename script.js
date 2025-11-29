
let question = document.getElementById("que");
let answer = document.getElementById("ans");
let next_btn = document.getElementById("next");
let currentQuestion_number = document.getElementById("currentQuestion_number")
let currently_score = document.getElementById("currently_score")
let min_per = document.getElementById("min_per")
let max_per = document.getElementById("per")

let Quiz_questions = [
  { question: "What is the capital of Japan?", answer: ["Seoul", "Tokyo", "Beijing", "Osaka"], correct: 1},
  { question: "Which planet is known as the Red Planet?", answer: ["Earth", "Venus", "Mars", "Jupiter"], correct: 2},
  { question: "Who created the theory of relativity?", answer: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Galileo Galilei"], correct: 1 },
  { question: "Which programming language is used for web styling?", answer: ["HTML", "Python", "CSS", "C++"], correct: 2 }
];

let score = 0;
let current_question = 0;

show();

function show() {
  
  answer.innerHTML = ""; // هنا نفـرغ فقط الأجوبة، موش container كامل

  let q = Quiz_questions[current_question];
  question.innerHTML = `${current_question + 1} - ${q.question}`;
  currentQuestion_number.innerHTML = `Question ${current_question + 1} of ${Quiz_questions.length} `

  function percentage() {
    let x = (current_question + 1) / Quiz_questions.length * 100
    min_per.style.width = x + "%"

  }
  q.answer.forEach((text, i) => {
    let box = document.createElement("button");
    box.classList.add("btn");
    box.innerText = text;
    answer.appendChild(box);

    box.addEventListener("click", (e) => {
      const clickedBtn = e.target;
      console.log(box)
       max_per.style.display = "block";
    percentage()

      // Correct or incorrect
      if (clickedBtn.textContent === q.answer[q.correct]) {
        clickedBtn.classList.add("correct");
        score++;
        currently_score.innerText = score
      } else {
        clickedBtn.classList.add("incorrect");
      }

      // Disable all buttons + show correct answer
      answer.querySelectorAll(".btn").forEach(b => {
        b.disabled = true;
        if (b.textContent === q.answer[q.correct]) {
          b.classList.add("correct");
        }
      });

      next_btn.style.display = "block";

    });

  });

}
next_btn.addEventListener("click", () => {
  current_question++;

  if (current_question < Quiz_questions.length) {
    next_btn.style.display = "none";

    show();
  } else {
    // Quiz finished
    answer.innerHTML = "";
  currently_score.innerText=""
   currentQuestion_number.innerHTML=""
    question.innerHTML = `Your score: ${score} / ${Quiz_questions.length}`;

    next_btn.innerHTML = "Again";
    next_btn.style.display = "block";
    max_per.style.display = "none";
    next_btn.onclick = () => {
      score = 0;
      current_question = 0;
      currently_score.innerText = score;
      next_btn.innerHTML = "Next";
      show();
      next_btn.onclick = null;
    };
  }

});