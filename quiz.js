const questions = [
    {
        question: "Quelle est la base d'une bonne gestion des conflits ?",
        options: ["La force", "Le dialogue", "Ignorer le problème"],
        correct: 1
    },
    {
        question: "Le manque d'écoute est-il une cause de conflit ?",
        options: ["Oui", "Non", "Parfois"],
        correct: 0
    },
    {
        question: "C'est quoi une bonne 'Négociation' ?",
        options: ["Gagner tout seul", "Trouver un accord pour les deux", "Ignorer l'autre"],
        correct: 1
    },
    {
        question: "Un conflit de personnalité est souvent dû à :",
        options: ["Différences de caractères", "Manque d'argent", "La météo"],
        correct: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const questionCard = document.getElementById('question-card');
const resultCard = document.getElementById('result-card');
const progressFill = document.getElementById('progress-fill');
const nextBtn = document.getElementById('next-btn');

function loadQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option;
        optionBtn.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionBtn);
    });
    
    updateProgress();
    nextBtn.style.display = 'none';
    selectedOption = null;
}

function selectOption(index) {
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => btn.classList.remove('correct', 'incorrect'));
    
    selectedOption = index;
    const question = questions[currentQuestionIndex];
    
    if (index === question.correct) {
        optionBtns[index].classList.add('correct');
        score++;
    } else {
        optionBtns[index].classList.add('incorrect');
        optionBtns[question.correct].classList.add('correct');
    }
    
    nextBtn.style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        questionCard.style.animation = 'slideLeft 0.5s ease-out';
        setTimeout(() => {
            loadQuestion();
            questionCard.style.animation = '';
        }, 250);
    } else {
        showResults();
    }
}

function showResults() {
    questionCard.style.display = 'none';
    resultCard.style.display = 'block';
    
    const scoreText = document.getElementById('score-text');
    const feedbackText = document.getElementById('feedback-text');
    
    scoreText.textContent = `Votre score: ${score}/${questions.length}`;
    
    if (score === questions.length) {
        feedbackText.textContent = "Excellent! Vous maîtrisez parfaitement la gestion des conflits.";
        launchConfetti();
    } else if (score >= questions.length * 0.75) {
        feedbackText.textContent = "Très bien! Vous avez une bonne compréhension.";
    } else if (score >= questions.length * 0.5) {
        feedbackText.textContent = "Bon travail! Continuez à apprendre.";
    } else {
        feedbackText.textContent = "Il y a encore du travail. Revoyez les concepts.";
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultCard.style.display = 'none';
    questionCard.style.display = 'block';
    loadQuestion();
}

function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
}

function launchConfetti() {
    // Simple confetti effect using CSS
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.backgroundColor = ['#00d4ff', '#2ecc71', '#f39c12', '#e74c3c'][Math.floor(Math.random() * 4)];
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

nextBtn.addEventListener('click', nextQuestion);
loadQuestion();
