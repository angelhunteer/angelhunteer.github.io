// 🔥 Firebase INIT (SENİN DATAN)
firebase.initializeApp({
  apiKey: "AIzaSyCr-tY_h4RjI2Ajgupm6tegqrh0TMME_Cw",
  authDomain: "deneme-c9735.firebaseapp.com",
  databaseURL: "https://deneme-c9735-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "deneme-c9735",
  storageBucket: "deneme-c9735.firebasestorage.app",
  messagingSenderId: "445880573138",
  appId: "1:445880573138:web:e694feb2c66d9537d7e10b"
});

const db = firebase.database();

// 🔹 Algoritma Testi Soruları
const questions = [
  "Feed’inde en sık hangisiyle karşılaşıyorsun?",
  "Durup izleme ihtimalin en yüksek olan içerik?",
  "Algoritma seni hangi tarafa çekiyor?",
  "Bildirim geldiğinde tıklama ihtimalin?",
  "Scroll yaparken en çok hangisinde duruyorsun?"
];

const subtitleText = "Algoritma mı seni seçiyor, sen mi onu?";

const options = [
  { label: "Şaka videoları", key: "saka" },
  { label: "Magazin", key: "magazin" },
  { label: "Spor", key: "spor" },
  { label: "Kedi videoları", key: "kedi" }
];

let current = 0;

// Kullanıcıya özel skor
let userProfile = {
  saka: 0,
  magazin: 0,
  spor: 0,
  kedi: 0
};

// UI
const questionEl = document.getElementById("question");
const subtitleEl = document.getElementById("subtitle");
const optionsEl = document.getElementById("options");

renderQuestion();

function renderQuestion() {
  questionEl.innerText = questions[current];
  subtitleEl.innerText = subtitleText;
  optionsEl.innerHTML = "";

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt.label;
    btn.onclick = () => answer(opt.key);
    optionsEl.appendChild(btn);
  });
}

function answer(choice) {
  userProfile[choice]++;

  // Toplu data
  db.ref(`algorithmTest/${choice}`)
    .transaction(val => (val || 0) + 1);

  current++;

  if (current < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("app").style.display = "none";
  document.getElementById("result").style.display = "block";

  const dominant = Object.keys(userProfile)
    .reduce((a, b) => userProfile[a] > userProfile[b] ? a : b);

  const summaryText = `
Feed’inde en baskın içerik: ${labelOf(dominant)}.
Bu, algoritmanın seni bu yönde daha fazla beslediğini gösteriyor.
Ama bu seçimler sadece senin değil, senin gibi binlerce kişinin davranışının sonucu.
`;

  document.getElementById("summary").innerText = summaryText;

  new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
      labels: options.map(o => o.label),
      datasets: [{
        data: Object.values(userProfile)
      }]
    },
    options: {
      responsive: true
    }
  });
}

function labelOf(key) {
  return options.find(o => o.key === key).label;
}