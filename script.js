// Matrix animation
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

let width, height, drops;
const chars = "01アイウエオカキクケコサシスセソ";

function resizeMatrix() {
width = canvas.width = window.innerWidth;
height = canvas.height = window.innerHeight;
drops = Array(Math.floor(width / 18)).fill(1);
}

function drawMatrix() {
ctx.fillStyle = "rgba(0,0,0,0.08)";
ctx.fillRect(0, 0, width, height);
ctx.fillStyle = "#00ff41";
ctx.font = "16px monospace";

drops.forEach((y, i) => {
const char = chars[Math.floor(Math.random() * chars.length)];
ctx.fillText(char, i * 18, y * 18);

if (y * 18 > height && Math.random() > 0.975) {
  drops[i] = 0;
}
drops[i]++;

});
}

window.addEventListener("resize", resizeMatrix);
resizeMatrix();
setInterval(drawMatrix, 50);

// Quiz
const questions = [
{
q: "Phishing কী?",
options: ["অনলাইন প্রতারণা", "ছবি সম্পাদনা", "গান শোনা"],
correct: 0
},
{
q: "OTP কাকে দেওয়া উচিত?",
options: ["বন্ধুকে", "কাউকেই নয়", "অপরিচিত ব্যক্তিকে"],
correct: 1
},
{
q: "শক্তিশালী পাসওয়ার্ড কেমন?",
options: ["123456", "নিজের নাম", "অক্ষর, সংখ্যা ও চিহ্ন"],
correct: 2
}
];

let current = 0;
let score = 0;
let answered = false;

function showQuestion() {
const q = questions[current];
document.getElementById("question").textContent = q.q;

document.querySelectorAll(".option").forEach((btn, i) => {
btn.textContent = String.fromCharCode(65 + i) + ". " + q.options[i];
});

document.getElementById("quizResult").textContent = "";
answered = false;
}

function answer(choice) {
if (answered) return;
answered = true;

if (choice === questions[current].correct) {
score++;
document.getElementById("quizResult").textContent = "সঠিক উত্তর! 💚";
} else {
document.getElementById("quizResult").textContent = "ভুল উত্তর! আবার চেষ্টা করো।";
}

document.getElementById("score").textContent = score;
}

function nextQuestion() {
current = (current + 1) % questions.length;
showQuestion();
}

// Password checker
function checkPassword() {
const p = document.getElementById("pass").value;
const result = document.getElementById("passResult");

if (!p) {
result.textContent = "নমুনা পাসওয়ার্ড লিখো।";
return;
}

let strength = 0;
if (p.length >= 12) strength++;
if (/[A-Z]/.test(p)) strength++;
if (/[a-z]/.test(p)) strength++;
if (/[0-9]/.test(p)) strength++;
if (/[^A-Za-z0-9]/.test(p)) strength++;

result.textContent =
strength <= 2 ? "Weak Password 🔴" :
strength <= 4 ? "Medium Password 🟡" :
"Strong Password 🟢";
}

// Phishing game
function phishingAnswer(isPhishing) {
const result = document.getElementById("phishingResult");

result.textContent = isPhishing
? "সঠিক! এটি Phishing-এর উদাহরণ। 💚"
: "ভুল! এটি প্রতারণামূলক মেসেজ।";
}

showQuestion();
