const startBtn = document.getElementById("startBtn");
const introSection = document.getElementById("introSection");
const questionSection = document.getElementById("questionSection");
const questionText = document.getElementById("questionText");
const optionBtns = document.querySelectorAll(".optionBtn");
const resultSection = document.getElementById("resultSection");
const resultBars = document.getElementById("resultBars");
const restartBtn = document.getElementById("restartBtn");
const dominantProfileText = document.getElementById("dominantProfile");

const gradients = {
  gay: "linear-gradient(90deg, #ff0000, #f9d423, #00FA29, #0598FF, #6A00FB, #F001AF)",
  bi: "linear-gradient(90deg, #0054FF, #FF0090)",
  trans: "linear-gradient(90deg, #4EDCFF, #FF8EE3, #F5F5F5, #FF8EE3, #4EDCFF)",
  nonbinary: "linear-gradient(90deg, #ffd200, #FFFEFE, #8955CA, #060606)",
  hetero: "linear-gradient(90deg, #FFFFFF, #000000, #FFFFFF, #000000)",
  asexual: "linear-gradient(90deg, #000000, #A4A4A4, #FFFFFF, #800080)",
  pansexual: "linear-gradient(90deg, #ff218c, #ffd800, #21b1ff)" 
};

const profileLabels = {
  gay: "You're so Gay Like A Rainbow In Motion",
  bi: "Bi Bi Bi ",
  trans: "That's it, Keep Going With Your Transition",
  nonbinary: "You’re Rewriting The Rules Beautifully",
  hetero: "Oh, I Hope You Get Well Soon",
  asexual: "Connection Runs Deeper Than Desire",
  pansexual: "Pan-tastic! You love beyond gender"
};

const questions = [
  { text: "Have you felt romantic attraction to someone of the same gender?", weights: { gay: 2, bi: 2, pansexual: 1 } },
  { text: "Have you felt romantic attraction to someone of a different gender than yours?", weights: { hetero: 1, bi: 1, pansexual: 1 } },
  { text: "Do you feel aligned with the gender you were assigned at birth?", weights: { hetero: 2, gay: 1, bi: 1} },
  { text: "Have you ever felt discomfort with your body due to gender identity?", weights: { trans: 2, nonbinary: 2 } },
  { text: "Are you comfortable using pronouns beyond he/she?", weights: { nonbinary: 2, trans: 1 } },
  { text: "Do you experience attraction regardless of gender?", weights: { bi: 2, pansexual: 1 } },
  { text: "Do you feel emotional connection before physical attraction?", weights: { asexual: 1, pansexual: 1 } },
  { text: "Have you ever felt attraction to someone whose gender identity was unclear or fluid?", weights: { pansexual: 2 } },
  { text: "Have you ever felt your orientation doesn't fit into common categories?", weights: { asexual: 2, pansexual: 2, nonbinary: 1 } },
  { text: "Do you feel more connected to people than to their gender?", weights: { asexual: 2, pansexual: 2} },
  { text: "Have you ever avoided dating due to confusion about your orientation?", weights: { asexual: 2, bi: 1, gay: 1, pansexual: 1} },
  { text: "Do you feel your orientation is influenced by emotional safety?", weights: { asexual: 1 } },
  { text: "Have you ever felt invisible or misunderstood because of your orientation?", weights: { asexual: 2, gay: 1, nonbinary: 1 } },
  { text: "Do you identify with any LGBTQ+ label?", weights: { gay: 1, bi: 1, trans: 1, nonbinary: 1, asexual: 1, pansexual: 1, hetero: -3} },
  { text: "Has your orientation or identity changed over time?", weights: { nonbinary: 1, pansexual: 1 } },
  { text: "Have you ever felt pressure to hide your identity or orientation?", weights: { trans: 1, gay: 1 } },
  { text: "Have you questioned your gender identity at any point?", weights: { trans: 2, nonbinary: 2 } },
  { text: "Do you express yourself freely, regardless of gender expectations?", weights: { nonbinary: 1, trans: 1 } },
  { text: "Have you considered changing your name or pronouns?", weights: { trans: 2, nonbinary: 2 } },
  { text: "Does your orientation feel difficult to define?", weights: { bi: 2, nonbinary: 1, asexual: 1 } },
  { text: "Does your gender identity feel fluid or shifting?", weights: { nonbinary: 3 } },
  { text: "Are you comfortable discussing your orientation with others?", weights: { hetero: 2, gay: 1, bi: 1, asexual: 1 } },
  { text: "Do you rarely or never experience sexual attraction?", weights: { asexual: 3 } },
  { text: "Do you prefer traditional gender roles in relationships?", weights: { hetero: 2 } },
];

let currentQuestion = 0;
let scores = {
  hetero: 0,
  gay: 0,
  bi: 0,
  trans: 0,
  nonbinary: 0,
  asexual: 0,
  pansexual: 0
};

startBtn.addEventListener("click", () => {
  introSection.classList.remove("active");
  introSection.classList.add("inactive");

  questionSection.classList.remove("inactive");
  questionSection.classList.add("active");

  showQuestion();
});

function showQuestion() {
  if (currentQuestion < questions.length) {
    questionText.textContent = questions[currentQuestion].text;
  } else {
    questionSection.classList.remove("active");
    questionSection.classList.add("inactive");
    showResults();
  }
}

optionBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    const weights = questions[currentQuestion].weights;

    for (let key in weights) {
      let weight = weights[key];
      if (value === "yes") scores[key] += weight;
      if (value === "no") scores[key] += 0;
      if (value === "maybe") scores[key] += weight / 2;
      if (value === "unsure") scores[key] -= weight;
    }

    currentQuestion++;
    showQuestion();
  });
});

function showResults() {
  resultSection.classList.remove("inactive");
  resultSection.classList.add("active");

  const total = Object.values(scores).reduce((a, b) => a + Math.abs(b), 0);
  const percentages = {};
  let dominant = null;
  let maxPercent = -1;

  resultBars.innerHTML = "";

  for (let key in scores) {
    const percent = total > 0 ? Math.round((Math.abs(scores[key]) / total) * 100) : 0;
    percentages[key] = percent;

    const bar = document.createElement("div");
    bar.className = "result-bar";
    bar.innerHTML = `
      <label>${key.charAt(0).toUpperCase() + key.slice(1)}: ${percent}%</label>
      <div class="bar-track">
        <div class="bar-fill" style="width: 0%; background: ${gradients[key]}"></div>
      </div>
    `;
    resultBars.appendChild(bar);

    setTimeout(() => {
      bar.querySelector(".bar-fill").style.width = percent + "%";
    }, 100);

    if (percent > maxPercent) {
      maxPercent = percent;
      dominant = key;
    }
  }

  dominantProfileText.textContent = profileLabels[dominant] || " ";
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  for (let key in scores) scores[key] = 0;

  resultSection.classList.remove("active");
  resultSection.classList.add("inactive");

  introSection.classList.remove("inactive");
  introSection.classList.add("active");

  document.querySelector(".options").style.display = "flex";
});
