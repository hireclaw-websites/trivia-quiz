// TriviaQuiz - Main Game Logic

// Question Database - 50+ Questions across 5 categories
const questionDatabase = [
    // SCIENCE (15 questions)
    {
        category: 'science',
        question: 'What is the chemical symbol for gold?',
        answers: ['Au', 'Ag', 'Fe', 'Cu'],
        correct: 0
    },
    {
        category: 'science',
        question: 'Which planet is known as the Red Planet?',
        answers: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correct: 1
    },
    {
        category: 'science',
        question: 'What is the largest organ in the human body?',
        answers: ['Heart', 'Brain', 'Liver', 'Skin'],
        correct: 3
    },
    {
        category: 'science',
        question: 'How many bones are in the adult human body?',
        answers: ['206', '208', '210', '212'],
        correct: 0
    },
    {
        category: 'science',
        question: 'What is the speed of light in vacuum?',
        answers: ['299,792 km/s', '150,000 km/s', '399,792 km/s', '199,792 km/s'],
        correct: 0
    },
    {
        category: 'science',
        question: 'Which gas do plants absorb from the atmosphere?',
        answers: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
        correct: 1
    },
    {
        category: 'science',
        question: 'What is the hardest natural substance on Earth?',
        answers: ['Iron', 'Diamond', 'Titanium', 'Platinum'],
        correct: 1
    },
    {
        category: 'science',
        question: 'Which blood type is known as the universal donor?',
        answers: ['A+', 'B+', 'AB+', 'O-'],
        correct: 3
    },
    {
        category: 'science',
        question: 'What is the smallest unit of matter?',
        answers: ['Molecule', 'Atom', 'Electron', 'Proton'],
        correct: 1
    },
    {
        category: 'science',
        question: 'Which element has the atomic number 1?',
        answers: ['Helium', 'Oxygen', 'Hydrogen', 'Carbon'],
        correct: 2
    },
    {
        category: 'science',
        question: 'What causes the Earth\'s seasons?',
        answers: ['Distance from Sun', 'Earth\'s tilt', 'Ocean currents', 'Solar flares'],
        correct: 1
    },
    {
        category: 'science',
        question: 'Which vitamin is produced when skin is exposed to sunlight?',
        answers: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin E'],
        correct: 2
    },
    {
        category: 'science',
        question: 'What is the powerhouse of the cell?',
        answers: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'],
        correct: 1
    },
    {
        category: 'science',
        question: 'Which gas makes up about 78% of Earth\'s atmosphere?',
        answers: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'],
        correct: 2
    },
    {
        category: 'science',
        question: 'What is the study of fossils called?',
        answers: ['Archaeology', 'Paleontology', 'Geology', 'Anthropology'],
        correct: 1
    },

    // HISTORY (12 questions)
    {
        category: 'history',
        question: 'Who was the first President of the United States?',
        answers: ['Thomas Jefferson', 'George Washington', 'John Adams', 'Benjamin Franklin'],
        correct: 1
    },
    {
        category: 'history',
        question: 'In which year did World War II end?',
        answers: ['1943', '1944', '1945', '1946'],
        correct: 2
    },
    {
        category: 'history',
        question: 'Which ancient wonder of the world still stands today?',
        answers: ['Colossus of Rhodes', 'Great Pyramid of Giza', 'Hanging Gardens', 'Lighthouse of Alexandria'],
        correct: 1
    },
    {
        category: 'history',
        question: 'Who painted the Mona Lisa?',
        answers: ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Donatello'],
        correct: 1
    },
    {
        category: 'history',
        question: 'Which empire was ruled by Julius Caesar?',
        answers: ['Greek Empire', 'Roman Empire', 'Ottoman Empire', 'British Empire'],
        correct: 1
    },
    {
        category: 'history',
        question: 'In which year did the Berlin Wall fall?',
        answers: ['1987', '1988', '1989', '1990'],
        correct: 2
    },
    {
        category: 'history',
        question: 'Who was the first person to walk on the moon?',
        answers: ['Buzz Aldrin', 'Yuri Gagarin', 'Neil Armstrong', 'Michael Collins'],
        correct: 2
    },
    {
        category: 'history',
        question: 'Which country gifted the Statue of Liberty to the USA?',
        answers: ['United Kingdom', 'Germany', 'France', 'Italy'],
        correct: 2
    },
    {
        category: 'history',
        question: 'What was the name of the ship that sank in 1912?',
        answers: ['Britannic', 'Lusitania', 'Titanic', 'Olympic'],
        correct: 2
    },
    {
        category: 'history',
        question: 'Who wrote the Declaration of Independence?',
        answers: ['George Washington', 'Thomas Jefferson', 'John Adams', 'Alexander Hamilton'],
        correct: 1
    },
    {
        category: 'history',
        question: 'Which civilization built Machu Picchu?',
        answers: ['Aztec', 'Maya', 'Inca', 'Olmec'],
        correct: 2
    },
    {
        category: 'history',
        question: 'In which year did the French Revolution begin?',
        answers: ['1787', '1788', '1789', '1790'],
        correct: 2
    },

    // POP CULTURE (12 questions)
    {
        category: 'pop-culture',
        question: 'Who played Iron Man in the Marvel Cinematic Universe?',
        answers: ['Chris Evans', 'Robert Downey Jr.', 'Chris Hemsworth', 'Mark Ruffalo'],
        correct: 1
    },
    {
        category: 'pop-culture',
        question: 'Which band performed the song "Bohemian Rhapsody"?',
        answers: ['The Beatles', 'Led Zeppelin', 'Queen', 'Pink Floyd'],
        correct: 2
    },
    {
        category: 'pop-culture',
        question: 'What is the highest-grossing film of all time?',
        answers: ['Titanic', 'Avengers: Endgame', 'Avatar', 'Star Wars: The Force Awakens'],
        correct: 2
    },
    {
        category: 'pop-culture',
        question: 'Who is known as the "King of Pop"?',
        answers: ['Elvis Presley', 'Michael Jackson', 'Prince', 'Madonna'],
        correct: 1
    },
    {
        category: 'pop-culture',
        question: 'Which TV show features Walter White?',
        answers: ['The Sopranos', 'Breaking Bad', 'Mad Men', 'The Wire'],
        correct: 1
    },
    {
        category: 'pop-culture',
        question: 'Who wrote the Harry Potter book series?',
        answers: ['J.R.R. Tolkien', 'J.K. Rowling', 'Stephenie Meyer', 'Suzanne Collins'],
        correct: 1
    },
    {
        category: 'pop-culture',
        question: 'Which animated film features the song "Let It Go"?',
        answers: ['Tangled', 'Frozen', 'Moana', 'Brave'],
        correct: 1
    },
    {
        category: 'pop-culture',
        question: 'Who directed the movie "Jurassic Park"?',
        answers: ['James Cameron', 'George Lucas', 'Steven Spielberg', 'Christopher Nolan'],
        correct: 2
    },
    {
        category: 'pop-culture',
        question: 'Which superhero is also known as the Dark Knight?',
        answers: ['Superman', 'Spider-Man', 'Batman', 'Wolverine'],
        correct: 2
    },
    {
        category: 'pop-culture',
        question: 'What is the name of the fictional continent in Game of Thrones?',
        answers: ['Westeros', 'Essos', 'Westeros', 'Sothoryos'],
        correct: 0
    },
    {
        category: 'pop-culture',
        question: 'Which artist painted the "Starry Night"?',
        answers: ['Pablo Picasso', 'Claude Monet', 'Vincent van Gogh', 'Salvador Dalí'],
        correct: 2
    },
    {
        category: 'pop-culture',
        question: 'Who won the first season of American Idol?',
        answers: ['Kelly Clarkson', 'Carrie Underwood', 'Jennifer Hudson', 'Adam Lambert'],
        correct: 0
    },

    // SPORTS (12 questions)
    {
        category: 'sports',
        question: 'Which country has won the most FIFA World Cups?',
        answers: ['Germany', 'Argentina', 'Italy', 'Brazil'],
        correct: 3
    },
    {
        category: 'sports',
        question: 'How many players are on a basketball team on the court?',
        answers: ['4', '5', '6', '7'],
        correct: 1
    },
    {
        category: 'sports',
        question: 'Which tennis player has won the most Grand Slam titles?',
        answers: ['Roger Federer', 'Rafael Nadal', 'Novak Djokovic', 'Pete Sampras'],
        correct: 2
    },
    {
        category: 'sports',
        question: 'In which sport would you perform a slam dunk?',
        answers: ['Football', 'Basketball', 'Volleyball', 'Tennis'],
        correct: 1
    },
    {
        category: 'sports',
        question: 'Which country hosted the 2016 Summer Olympics?',
        answers: ['China', 'United Kingdom', 'Brazil', 'Russia'],
        correct: 2
    },
    {
        category: 'sports',
        question: 'What is the maximum score in a single game of ten-pin bowling?',
        answers: ['200', '250', '300', '350'],
        correct: 2
    },
    {
        category: 'sports',
        question: 'Which sport is known as "America\'s pastime"?',
        answers: ['Football', 'Basketball', 'Baseball', 'Hockey'],
        correct: 2
    },
    {
        category: 'sports',
        question: 'How many holes are played in a standard round of golf?',
        answers: ['9', '12', '15', '18'],
        correct: 3
    },
    {
        category: 'sports',
        question: 'Which NFL team has won the most Super Bowls?',
        answers: ['Dallas Cowboys', 'Pittsburgh Steelers', 'New England Patriots', 'San Francisco 49ers'],
        correct: 2
    },
    {
        category: 'sports',
        question: 'What color is the jersey worn by the leader of the Tour de France?',
        answers: ['Red', 'Green', 'Yellow', 'White'],
        correct: 2
    },
    {
        category: 'sports',
        question: 'Which sport uses a shuttlecock?',
        answers: ['Tennis', 'Badminton', 'Squash', 'Table Tennis'],
        correct: 1
    },
    {
        category: 'sports',
        question: 'Who is known as "The Greatest" in boxing?',
        answers: ['Mike Tyson', 'Muhammad Ali', 'Floyd Mayweather', 'Joe Frazier'],
        correct: 1
    },

    // GEOGRAPHY (12 questions)
    {
        category: 'geography',
        question: 'What is the capital of Japan?',
        answers: ['Osaka', 'Kyoto', 'Tokyo', 'Yokohama'],
        correct: 2
    },
    {
        category: 'geography',
        question: 'Which is the largest ocean on Earth?',
        answers: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
        correct: 3
    },
    {
        category: 'geography',
        question: 'Which country has the largest population?',
        answers: ['India', 'China', 'United States', 'Indonesia'],
        correct: 0
    },
    {
        category: 'geography',
        question: 'What is the longest river in the world?',
        answers: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
        correct: 1
    },
    {
        category: 'geography',
        question: 'Which desert is the largest in the world?',
        answers: ['Sahara', 'Arabian', 'Gobi', 'Antarctica'],
        correct: 3
    },
    {
        category: 'geography',
        question: 'How many continents are there on Earth?',
        answers: ['5', '6', '7', '8'],
        correct: 2
    },
    {
        category: 'geography',
        question: 'What is the smallest country in the world?',
        answers: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'],
        correct: 1
    },
    {
        category: 'geography',
        question: 'Which mountain is the highest in the world?',
        answers: ['K2', 'Mount Kilimanjaro', 'Mount Everest', 'Mount Fuji'],
        correct: 2
    },
    {
        category: 'geography',
        question: 'What is the capital of Australia?',
        answers: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
        correct: 2
    },
    {
        category: 'geography',
        question: 'Which country is known as the Land of the Rising Sun?',
        answers: ['China', 'Japan', 'South Korea', 'Thailand'],
        correct: 1
    },
    {
        category: 'geography',
        question: 'What is the largest country by land area?',
        answers: ['Canada', 'China', 'United States', 'Russia'],
        correct: 3
    },
    {
        category: 'geography',
        question: 'Which African country has the most pyramids?',
        answers: ['Egypt', 'Sudan', 'Ethiopia', 'Libya'],
        correct: 1
    }
];

// Game State
const gameState = {
    currentCategory: 'all',
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    correctAnswers: 0,
    timer: null,
    timeLeft: 15,
    isAnswering: false,
    highScore: 0
};

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    results: document.getElementById('results-screen')
};

const elements = {
    categoryButtons: document.querySelectorAll('.category-btn'),
    startBtn: document.getElementById('start-btn'),
    questionText: document.getElementById('question-text'),
    answerButtons: document.querySelectorAll('.answer-btn'),
    questionCounter: document.getElementById('question-counter'),
    currentCategory: document.getElementById('current-category'),
    progressFill: document.getElementById('progress-fill'),
    timerFill: document.getElementById('timer-fill'),
    timerText: document.getElementById('timer-text'),
    currentScore: document.getElementById('current-score'),
    streakCount: document.getElementById('streak-count'),
    multiplier: document.getElementById('multiplier'),
    highScore: document.getElementById('high-score'),
    finalScore: document.getElementById('final-score'),
    resultEmoji: document.getElementById('result-emoji'),
    resultTitle: document.getElementById('result-title'),
    ratingBadge: document.getElementById('rating-badge'),
    correctCount: document.getElementById('correct-count'),
    accuracy: document.getElementById('accuracy'),
    maxStreak: document.getElementById('max-streak'),
    playAgainBtn: document.getElementById('play-again-btn'),
    shareBtn: document.getElementById('share-btn'),
    changeCategoryBtn: document.getElementById('change-category-btn'),
    confettiCanvas: document.getElementById('confetti-canvas')
};

// Initialize
function init() {
    loadHighScore();
    setupEventListeners();
    updateHighScoreDisplay();
}

// Load high score from localStorage
function loadHighScore() {
    const saved = localStorage.getItem('triviaQuizHighScore');
    if (saved) {
        gameState.highScore = parseInt(saved, 10);
    }
}

// Save high score to localStorage
function saveHighScore() {
    localStorage.setItem('triviaQuizHighScore', gameState.highScore);
}

// Update high score display
function updateHighScoreDisplay() {
    elements.highScore.textContent = gameState.highScore.toLocaleString();
}

// Setup event listeners
function setupEventListeners() {
    // Category selection
    elements.categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => selectCategory(btn));
    });

    // Start button
    elements.startBtn.addEventListener('click', startQuiz);

    // Answer buttons
    elements.answerButtons.forEach(btn => {
        btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.index)));
    });

    // Result screen buttons
    elements.playAgainBtn.addEventListener('click', () => startQuiz());
    elements.shareBtn.addEventListener('click', shareResults);
    elements.changeCategoryBtn.addEventListener('click', showStartScreen);
}

// Select category
function selectCategory(btn) {
    elements.categoryButtons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    gameState.currentCategory = btn.dataset.category;
}

// Show start screen
function showStartScreen() {
    hideAllScreens();
    screens.start.classList.remove('hidden');
}

// Hide all screens
function hideAllScreens() {
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
}

// Start quiz
function startQuiz() {
    // Filter questions by category
    if (gameState.currentCategory === 'all') {
        gameState.questions = shuffleArray([...questionDatabase]).slice(0, 10);
    } else {
        const filtered = questionDatabase.filter(q => q.category === gameState.currentCategory);
        gameState.questions = shuffleArray(filtered).slice(0, Math.min(10, filtered.length));
    }

    // Reset game state
    gameState.currentQuestionIndex = 0;
    gameState.score = 0;
    gameState.streak = 0;
    gameState.maxStreak = 0;
    gameState.correctAnswers = 0;
    gameState.isAnswering = false;

    // Update displays
    updateScoreDisplay();

    // Show quiz screen
    hideAllScreens();
    screens.quiz.classList.remove('hidden');

    // Load first question
    loadQuestion();
}

// Load current question
function loadQuestion() {
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    // Update question text
    elements.questionText.textContent = question.question;
    
    // Update category badge
    elements.currentCategory.textContent = formatCategory(question.category);
    
    // Update counter
    elements.questionCounter.textContent = `${gameState.currentQuestionIndex + 1} / ${gameState.questions.length}`;
    
    // Update progress bar
    const progress = ((gameState.currentQuestionIndex) / gameState.questions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    
    // Update answer buttons
    elements.answerButtons.forEach((btn, index) => {
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
        btn.querySelector('.answer-text').textContent = question.answers[index];
    });
    
    // Reset timer
    gameState.timeLeft = 15;
    gameState.isAnswering = true;
    startTimer();
}

// Start question timer
function startTimer() {
    clearInterval(gameState.timer);
    updateTimerDisplay();
    
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        updateTimerDisplay();
        
        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timer);
            handleTimeOut();
        }
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    elements.timerText.textContent = `${gameState.timeLeft}s`;
    const percentage = (gameState.timeLeft / 15) * 100;
    elements.timerFill.style.width = `${percentage}%`;
    
    // Update color based on time left
    elements.timerFill.classList.remove('warning', 'danger');
    if (gameState.timeLeft <= 5) {
        elements.timerFill.classList.add('danger');
    } else if (gameState.timeLeft <= 8) {
        elements.timerFill.classList.add('warning');
    }
}

// Handle timeout
function handleTimeOut() {
    gameState.isAnswering = false;
    gameState.streak = 0;
    updateScoreDisplay();
    
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    // Show correct answer
    elements.answerButtons[question.correct].classList.add('correct');
    elements.answerButtons.forEach(btn => btn.disabled = true);
    
    setTimeout(nextQuestion, 2000);
}

// Handle answer selection
function handleAnswer(answerIndex) {
    if (!gameState.isAnswering) return;
    
    clearInterval(gameState.timer);
    gameState.isAnswering = false;
    
    const question = gameState.questions[gameState.currentQuestionIndex];
    const isCorrect = answerIndex === question.correct;
    
    // Disable all buttons
    elements.answerButtons.forEach(btn => btn.disabled = true);
    
    // Show result
    if (isCorrect) {
        elements.answerButtons[answerIndex].classList.add('correct');
        handleCorrectAnswer();
    } else {
        elements.answerButtons[answerIndex].classList.add('wrong');
        elements.answerButtons[question.correct].classList.add('correct');
        gameState.streak = 0;
    }
    
    updateScoreDisplay();
    
    setTimeout(nextQuestion, 1500);
}

// Handle correct answer
function handleCorrectAnswer() {
    gameState.correctAnswers++;
    gameState.streak++;
    
    if (gameState.streak > gameState.maxStreak) {
        gameState.maxStreak = gameState.streak;
    }
    
    // Calculate points with multiplier
    const basePoints = 100;
    const timeBonus = gameState.timeLeft * 10;
    const streakMultiplier = Math.min(1 + (gameState.streak - 1) * 0.1, 2);
    const points = Math.floor((basePoints + timeBonus) * streakMultiplier);
    
    gameState.score += points;
    
    // Show streak bonus animation
    if (gameState.streak > 1) {
        showStreakBonus(points);
    }
}

// Show streak bonus animation
function showStreakBonus(points) {
    const bonus = document.createElement('div');
    bonus.className = 'streak-bonus';
    bonus.textContent = `+${points} 🔥 x${gameState.streak}`;
    bonus.style.left = '50%';
    bonus.style.top = '40%';
    bonus.style.transform = 'translateX(-50%)';
    document.body.appendChild(bonus);
    
    setTimeout(() => bonus.remove(), 1000);
}

// Update score display
function updateScoreDisplay() {
    elements.currentScore.textContent = gameState.score.toLocaleString();
    elements.streakCount.textContent = `🔥 ${gameState.streak}`;
    
    const multiplier = Math.min(1 + (gameState.streak - 1) * 0.1, 2);
    elements.multiplier.textContent = `x${multiplier.toFixed(1)}`;
}

// Go to next question
function nextQuestion() {
    gameState.currentQuestionIndex++;
    
    if (gameState.currentQuestionIndex >= gameState.questions.length) {
        endQuiz();
    } else {
        loadQuestion();
    }
}

// End quiz
function endQuiz() {
    hideAllScreens();
    screens.results.classList.remove('hidden');
    
    // Update high score
    if (gameState.score > gameState.highScore) {
        gameState.highScore = gameState.score;
        saveHighScore();
        updateHighScoreDisplay();
    }
    
    // Calculate stats
    const accuracy = Math.round((gameState.correctAnswers / gameState.questions.length) * 100);
    const rating = getRating(gameState.score);
    
    // Update result displays
    elements.finalScore.textContent = gameState.score.toLocaleString();
    elements.correctCount.textContent = gameState.correctAnswers;
    elements.accuracy.textContent = `${accuracy}%`;
    elements.maxStreak.textContent = gameState.maxStreak;
    
    // Update rating
    elements.ratingBadge.textContent = rating.name;
    elements.resultEmoji.textContent = rating.emoji;
    elements.resultTitle.textContent = rating.title;
    
    // Highlight rating bar
    document.querySelectorAll('.rating-bar').forEach(bar => {
        bar.classList.remove('highlighted');
        if (bar.dataset.rating === rating.name) {
            bar.classList.add('highlighted');
        }
    });
    
    // Trigger confetti for good scores
    if (gameState.score >= 2500) {
        triggerConfetti();
    }
}

// Get rating based on score
function getRating(score) {
    if (score >= 5500) {
        return { name: 'Genius', emoji: '🧠', title: 'Absolutely Brilliant!' };
    } else if (score >= 4000) {
        return { name: 'Expert', emoji: '🏆', title: 'Outstanding Performance!' };
    } else if (score >= 2500) {
        return { name: 'Scholar', emoji: '📚', title: 'Great Job!' };
    } else if (score >= 1000) {
        return { name: 'Apprentice', emoji: '⭐', title: 'Good Effort!' };
    } else {
        return { name: 'Novice', emoji: '🌱', title: 'Keep Learning!' };
    }
}

// Share results
function shareResults() {
    const rating = getRating(gameState.score);
    const text = `🎯 TriviaQuiz Results!\n\n` +
                 `Score: ${gameState.score.toLocaleString()}\n` +
                 `Rating: ${rating.name} ${rating.emoji}\n` +
                 `Accuracy: ${Math.round((gameState.correctAnswers / gameState.questions.length) * 100)}%\n` +
                 `Best Streak: ${gameState.maxStreak}\n\n` +
                 `Can you beat my score?`;
    
    if (navigator.share) {
        navigator.share({
            title: 'TriviaQuiz Results',
            text: text
        }).catch(() => {
            copyToClipboard(text);
        });
    } else {
        copyToClipboard(text);
    }
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        const btn = elements.shareBtn;
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
}

// Format category name
function formatCategory(category) {
    const names = {
        'science': 'Science',
        'history': 'History',
        'pop-culture': 'Pop Culture',
        'sports': 'Sports',
        'geography': 'Geography'
    };
    return names[category] || category;
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Confetti effect
function triggerConfetti() {
    const canvas = elements.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const colors = ['#ff6b35', '#4ecdc4', '#ffe66d', '#f093fb', '#f5576c', '#4facfe'];
    const particles = [];
    
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 5 - 2.5
        });
    }
    
    let animationId;
    let frameCount = 0;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        frameCount++;
        
        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
            
            if (p.y > canvas.height) {
                p.y = -p.size;
                p.x = Math.random() * canvas.width;
            }
        });
        
        if (frameCount < 300) {
            animationId = requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animate();
}

// Handle window resize for confetti
window.addEventListener('resize', () => {
    elements.confettiCanvas.width = window.innerWidth;
    elements.confettiCanvas.height = window.innerHeight;
});

// Initialize game on load
document.addEventListener('DOMContentLoaded', init);
