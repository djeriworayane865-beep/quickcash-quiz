// ====== Points globaux avec localStorage ======
let points = localStorage.getItem('points') ? parseInt(localStorage.getItem('points')) : 0;

// ====== Tâches complétées persistantes ======
let completedTasks = JSON.parse(localStorage.getItem('completedTasks')) || [];

// ====== Mettre à jour l'affichage des points et niveau ======
function updatePointsDisplay() {
    const display = document.getElementById("points-display");
    if(display) display.textContent = "Points : " + points;
    updateLevelDisplay();
}

// ====== Sauvegarder les points ======
function savePoints() {
    localStorage.setItem('points', points);
}

// ====== Ajouter des points avec animation ======
function addPoints(value) {
    points += value;
    savePoints();
    updatePointsDisplay();
    showPointAnimation(value);
}

// ====== Animation points ======
function showPointAnimation(pointsEarned) {
    const anim = document.createElement("div");
    anim.textContent = `+${pointsEarned} pts`;
    anim.style.position = "fixed";
    anim.style.top = "50%";
    anim.style.left = "50%";
    anim.style.transform = "translate(-50%, -50%)";
    anim.style.fontSize = "24px";
    anim.style.fontWeight = "bold";
    anim.style.color = "#fff";
    anim.style.textShadow = "2px 2px 5px rgba(0,0,0,0.7)";
    anim.style.zIndex = 1000;
    document.body.appendChild(anim);

    let pos = 0;
    const id = setInterval(() => {
        pos += 2;
        anim.style.top = `calc(50% - ${pos}px)`;
        anim.style.opacity = 1 - pos/50;
        if(pos > 50) {
            clearInterval(id);
            anim.remove();
        }
    }, 16);
}

// ====== Quiz Data ======
const quizData = [
    { question: "Quelle est la capitale du Bénin ?", answers: ["Cotonou", "Porto-Novo", "Parakou", "Abomey"], correct: "Porto-Novo" },
    { question: "2 + 2 = ?", answers: ["3", "4", "5", "6"], correct: "4" },
    { question: "Quelle couleur obtient-on en mélangeant le bleu et le jaune ?", answers: ["Vert", "Rouge", "Violet", "Orange"], correct: "Vert" },
    { question: "Le lion est un animal…", answers: ["Domestique", "Sauvage", "Marin", "Volant"], correct: "Sauvage" },
    { question: "Quelle est la planète la plus proche du Soleil ?", answers: ["Terre", "Mars", "Mercure", "Venus"], correct: "Mercure" },
    { question: "Le football se joue avec…", answers: ["Un ballon", "Une raquette", "Une batte", "Un frisbee"], correct: "Un ballon" },
    { question: "Combien y a-t-il de continents sur Terre ?", answers: ["5","6","7","8"], correct: "7" },
    { question: "L’eau gèle à…", answers: ["0°C","10°C","100°C","-5°C"], correct: "0°C" },
    { question: "Le symbole chimique de l’eau est…", answers: ["O2","H2O","CO2","HO"], correct: "H2O" },
    { question: "Qui a inventé l’ampoule électrique ?", answers: ["Newton","Edison","Einstein","Tesla"], correct: "Edison" },
    { question: "Le plus grand océan du monde est…", answers: ["Atlantique","Indien","Pacifique","Arctique"], correct: "Pacifique" },
    { question: "Le symbole de l’or est…", answers: ["Ag","Au","Fe","Pb"], correct: "Au" },
    { question: "Quelle est la langue officielle du Bénin ?", answers: ["Français","Anglais","Portugais","Espagnol"], correct: "Français" },
    { question: "Combien de jours dans une année bissextile ?", answers: ["365","366","364","360"], correct: "366" },
    { question: "Lequel de ces animaux peut voler ?", answers: ["Chien","Chat","Chauve-souris","Éléphant"], correct: "Chauve-souris" },
    { question: "La lune tourne autour de…", answers: ["La Terre","Le Soleil","Mars","Jupiter"], correct: "La Terre" },
    { question: "Quelle couleur n’existe pas dans l’arc-en-ciel ?", answers: ["Bleu","Vert","Noir","Rouge"], correct: "Noir" },
    { question: "Le café vient de…", answers: ["Afrique","Amérique","Europe","Asie"], correct: "Afrique" },
    { question: "Combien de planètes dans le système solaire ?", answers: ["7","8","9","10"], correct: "8" },
    { question: "Le plus rapide des animaux terrestres est…", answers: ["Guépard","Lion","Tigre","Léopard"], correct: "Guépard" }
];

let currentQuestion = 0;

// ====== Quiz fonctions ======
function checkAnswer(button) {
    const selected = button.textContent;
    if (selected === quizData[currentQuestion].correct) {
        addPoints(10);
        playSound("ding");
        alert("Bonne réponse ! +10 points");
    } else {
        playSound("buzz");
        alert("Mauvaise réponse !");
    }
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        document.getElementById("question-text").textContent = quizData[currentQuestion].question;
        const btns = document.querySelectorAll(".answer-btn");
        for (let i = 0; i < btns.length; i++) {
            btns[i].textContent = quizData[currentQuestion].answers[i];
        }
    } else {
        alert("Quiz terminé ! Total points : " + points);
        window.location.href = "index.html";
    }
}

// ====== Tâches / Défis ======
const tasksData = [
    { task: "Regarder une publicité vidéo", points: 10 },
    { task: "Partager l’application avec un ami", points: 20 },
    { task: "Télécharger une application partenaire", points: 15 },
    { task: "Jouer 5 quiz d’affilée", points: 10 },
    { task: "Commenter l’app sur le store", points: 10 },
    { task: "Regarder 3 publicités en une journée", points: 15 },
    { task: "Se connecter 7 jours consécutifs", points: 20 },
    { task: "Compléter tous les quiz du niveau facile", points: 10 },
    { task: "Inviter 3 amis à installer l’app", points: 25 },
    { task: "Essayer l’abonnement premium (version d’essai)", points: 10 }
];

function loadTasks() {
    const container = document.getElementById("tasks-container");
    if(!container) return;
    container.innerHTML = "";

    tasksData.forEach((item, index) => {
        const btn = document.createElement("button");
        btn.classList.add("task-btn");
        btn.textContent = `${item.task} (+${item.points} pts)`;
        if(completedTasks.includes(index)) btn.disabled = true;

        btn.onclick = function() {
            addPoints(item.points);
            playSound("pop");
            alert(`Tâche accomplie ! +${item.points} points`);
            btn.disabled = true;
            completedTasks.push(index);
            localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
        };

        container.appendChild(btn);
    });
}

// ====== Mon Compte : Conversion en argent ======
function convertPoints() {
    const money = (points / 100 * 0.5).toFixed(2);
    const moneyDisplay = document.getElementById("money-display");
    if(moneyDisplay) moneyDisplay.textContent = `Argent disponible : ${money} $`;
    alert(`Vous avez converti vos points en ${money} $`);
}

// ====== Boutique Premium ======
function buyPremium(duration, price) {
    let bonusPoints = 0;
    if(duration === '1 Mois') bonusPoints = 50;
    if(duration === '3 Mois') bonusPoints = 200;
    if(duration === '12 Mois') bonusPoints = 1000;

    addPoints(bonusPoints);
    playSound("pop");
    alert(`Abonnement ${duration} acheté ! +${bonusPoints} points`);
}

// ====== Niveaux basés sur les points ======
function getLevel() {
    if(points < 100) return "Débutant";
    if(points < 300) return "Intermédiaire";
    if(points < 600) return "Avancé";
    return "Expert";
}

function updateLevelDisplay() {
    const levelDisplay = document.getElementById("level-display");
    if(levelDisplay) levelDisplay.textContent = "Niveau : " + getLevel();
}

// ====== Sons ======
function playSound(id) {
    const s = document.getElementById(id);
    if(s) s.play();
}

// ====== Initialisation ======
window.onload = function() {
    updatePointsDisplay();
    loadTasks();
};
