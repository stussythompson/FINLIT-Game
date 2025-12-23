        const wordDisplay = document.querySelector(".word-display");
        const guessesText = document.querySelector(".guesses-text b");
        const keyboardDiv = document.querySelector(".keyboard");
        const hangmanImage = document.querySelector(".hangman-box img");
        const gameModal = document.querySelector(".game-modal");
        const playAgainBtn = gameModal.querySelector("button");
        const hintText = document.querySelector(".hint-text b");
        const timerText = document.querySelector("#timeLeft");
        const correctSound = document.getElementById("correctSound");
        const incorrectSound = document.getElementById("incorrectSound");
        const difficultySelect = document.getElementById("difficultySelect");
        const levelText = document.getElementById("levelText"); // Display level
        const bgMusic = new Audio("sounds/background.mp3");
        const levelUpSound = new Audio("sounds/levelup.mp3");
        const gameOverSound = new Audio("sounds/gameover.mp3");
     const keywordClueText = document.getElementById("keyword-clue");

        const keywordHintButton = document.getElementById("keywordHintButton");
 





        // Initializing game variables
        let currentWord, correctLetters, wrongGuessCount, timer;
        const maxGuesses = 6;
        let timeLeft = 0;
        let usedWords = []; 
        bgMusic.loop = true;
        bgMusic.volume = 0.5;
        let questionNumber = 1; // Start from Question 1
        let currentDifficulty = "easy"; // Start with easy mode
         let currentKeyword = "";
        let totalScore = 0;
        let currentQuestionIndex = 0;
        let musicStarted = false;

        // Level System
        const levels = [ 
    " 1: Financially Unstable",
    " 2: Hustling for Income",
    " 3: Building Wealth Foundations",
    " 4: Achieving Financial Stability",
    " 5: Creating Passive Income",
    " 6: Wealth Accumulation",
    " 7: Living Financial Freedom"
];
const translations = {
            en: {
                gameTitle: "FINLIT Quest: Rise to the Challenge!",
                howToPlayBtn: "How to Play",
                startButton: "Start Game",
                settingsButton: "Settings",
                scoreDisplay: "0",
                timeLeft: "60",
                hintText: "Hint Text",
                guessesText: "Incorrect guesses:",
                backToMenuButton: "Back to Menu"

            },
            fil: {
                gameTitle: "FINLIT Quest: Tumalon sa Hamon!",
                howToPlayBtn: "Paano Maglaro",
                startButton: "Simulan ang Laro",
                settingsButton: "Mga Setting",
                scoreDisplay: "0",  // "Your Score"
                timeLeft: "60",  // "Time Left"
                hintText: "Teksto ng Pahiwatig",
                guessesText: "Maling Hula:",
                backToMenuButton: "Bumalik sa Menu"
     
            }
        };
        function updateLanguage(language) {
            const wordSets = { easyWords, mediumWords, hardWords, bonusWords };

    for (let set of Object.values(wordSets)) {
        set.forEach((wordObj) => {
            wordObj.hint = translations[language][wordObj.hintKey] || wordObj.hint;
        });
    }

            document.getElementById('gameTitle').innerText = translations[language].gameTitle;
            document.getElementById('howToPlayBtn').innerText = translations[language].howToPlayBtn;
            document.getElementById('startButton').innerText = translations[language].startButton;
            document.getElementById('settingsButton').innerText = translations[language].settingsButton;
            document.getElementById('scoreDisplay').innerText = translations[language].scoreDisplay;
            document.getElementById('timeLeft').innerText = translations[language].timeLeft;
            document.getElementById('hintText').innerText = translations[language].hintText;
            document.getElementById('guessesText').innerText = translations[language].guessesText;
            document.getElementById('backToMenuButton').innerText = translations[language].backToMenuButton;

        }
        document.getElementById('soundToggle').addEventListener('change', function() {
             if (this.checked) {
        localStorage.setItem('soundEffects', 'enabled');
        enableSounds();
    } else {
        localStorage.setItem('soundEffects', 'disabled');
        disableSounds();
    }
});


        // Toggle Background Music
        document.getElementById('musicToggle').addEventListener('change', function() {
            const music = document.getElementById('startSound');
            if (this.checked) {
                music.play();
            } else {
                music.pause();
            }
        });

        // Theme Toggle (Dark/Light Mode)
        document.getElementById('themeToggle').addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        });
        let currentLevel = 0;
function enableSounds() {
    // This assumes you're already playing sounds elsewhere in your code, like when answering a question
    correctSound.volume = 1;
    incorrectSound.volume = 1;
    
}

function disableSounds() {
    // Stop or mute the sounds when disabled
    correctSound.volume = 0;
    incorrectSound.volume = 0;
    
}
function  answerQuestion(isCorrect) {
    
    if (isCorrect) {
        if (currentDifficulty === 'easy') {                                                                                                 
            totalScore += 1;  // 1 point for easy
        } else if (currentDifficulty === 'medium') {
            totalScore += 2;  // 2 points for medium
        } else if (currentDifficulty === 'hard') {
            totalScore += 3;  // 3 points for hard
        }
        
          else if (currentDifficulty === 'bonus') {
            totalScore += 5;  // 5 points for bonus
        
    }
}
     updateScoreDisplay();
}


const updateScoreDisplay = () => {
    const scoreDisplay = document.getElementById('scoreDisplay');
    scoreDisplay.innerText = totalScore;  // Update the score in the HTML
};

const setDifficulty = (difficulty) => {
    currentDifficulty = difficulty;
};
        const difficultyLimits = {
        easy: 5,  // 5 questions for easy
        medium: 5, // 5 questions for medium
        hard: 5, // 5 questions for hard
        bonus: 1,
    };
        // Select the hint button
        const hintButton = document.getElementById("hintButton");
        let hintUsed = false;


    const showKeywordHint = () => {
       if (keywordHintUsed || !currentWord) return;

const currentWordObj = [...easyWords, ...mediumWords, ...hardWords, ...bonusWords].find(w => w.word === currentWord);
if (currentWordObj && currentWordObj.keyword) {
    keywordClueText.innerText = currentWordObj.keyword;
    keywordHintUsed = true;
    keywordHintButton.disabled = true;
}

    };
        const startMusic = () => {
            bgMusic.play().catch(error => {
                console.log("Autoplay blocked! Music will start when the user interacts."); 
            });
        };

        const getHint = () => {'        '
            if (!currentWord || hintUsed) return; // Ensure game is active & hint is unused

            // Get all keyboard buttons
            let allButtons = [...keyboardDiv.querySelectorAll("button")];

            // Find incorrect letters (letters NOT in the word and NOT already disabled)
            let incorrectLetters = allButtons.filter(btn => 
                !currentWord.toUpperCase().includes(btn.innerText.toUpperCase()) && !btn.disabled
            );

            if (incorrectLetters.length > 0) {
                // Shuffle incorrect letters and pick up to 5
                let shuffledLetters = incorrectLetters.sort(() => Math.random() - 0.5);
                let toRemove = shuffledLetters.slice(0, Math.min(5, shuffledLetters.length));

                // Add explosion animation before removing
                toRemove.forEach(button => {
                    button.classList.add("explode"); // Apply animation effect

                    setTimeout(() => {
                        button.style.visibility = "hidden"; // Hide after animation
                    }, 500); // Wait for animation to finish (500ms)
                });

                console.log("Hint used! Removed letters:", toRemove.map(btn => btn.innerText));

                // Disable hint button after one use
                hintUsed = true;
                hintButton.disabled = true;
            } else {
                console.log("No more hints available.");
            }
        };

       const finishGame = () => {
  gameModal.querySelector("img").src = "images/victory.gif";
  gameModal.querySelector("h4").innerText = "You’ve Completed the Journey!";
  gameModal.querySelector("p").innerHTML = `Your final score is: <b>${totalScore}</b>`;

  // Show name input and submit button only at finish
  document.querySelector(".score-submit-section").style.display = "block";
  document.querySelector(".play-again").style.display = "none";

  playAgainBtn.innerText = "Back to Main Menu";
  playAgainBtn.onclick = () => window.location.reload();

  // Show game modal
  gameModal.classList.add("show");
};




 

function showLeaderboard() {
  const leaderboard = JSON.parse(localStorage.getItem("finlitLeaderboard")) || [];
  const tbody = document.getElementById("leaderboardList");
  tbody.innerHTML = "";

  leaderboard.forEach((entry, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${entry.name}</td>
      <td>${entry.score}</td>
      <td>${entry.date}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("leaderboardModal").style.display = "block";
}


    




    const getTimeForDifficulty = (difficulty) => {
        if (difficulty === "easy") return 60;
        if (difficulty === "medium") return 80;
        if (difficulty === "hard") return 100;
        if (difficulty === "bonus") return 100;
        
        return 60; // default fallback
    };
        const resetGame = () => {
            
            // Reset game variables
            correctLetters = [];
            wrongGuessCount = 0;
           
            hangmanImage.src = "images/lev0.png"; 
            guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
            levelText.innerText = levels[currentLevel = 0];
            
            // ✅ Restore word display without removing correct letters
            wordDisplay.innerHTML = currentWord.split("").map(letter => {
            return letter === " " 
            ? `<li class="space">&nbsp;</li>` // Display blank space
            : `<li class="letter">${correctLetters.includes(letter) ? letter : ""}</li>`;
            }).join("");




            // ✅ Restore all keyboard buttons
            keyboardDiv.querySelectorAll("button").forEach(btn => {
                btn.disabled = false;  // Enable all buttons
                btn.style.visibility = "visible"; // Restore hidden buttons
                btn.classList.remove("explode", "chosen", "fire"); // Remove effects
            });

            // ✅ Reset hint system
            hintUsed = false;
            hintButton.disabled = false;

            // ✅ Close game-over modal
            gameModal.classList.remove("show");

            // ✅ Reset timer
            clearInterval(timer);
            timeLeft = getTimeForDifficulty(currentDifficulty);
            timerText.innerText = timeLeft;
        };




       const getRandomWord = () => {
    let filteredWords;

    // Based on the current difficulty, select the appropriate word list
    if (currentDifficulty === "easy") {
        filteredWords = easyWords;
    } else if (currentDifficulty === "medium") {
        filteredWords = mediumWords;
    } else if (currentDifficulty === "hard") {
        filteredWords = hardWords;
    } else if (currentDifficulty === "bonus") {
        filteredWords = bonusWords;  // Use bonusWords for bonus questions
    } else {
        console.error("Invalid difficulty selection:", currentDifficulty);
        return;
    }

    // Check if we've reached the limit for the current difficulty and need to move on
    if (questionNumber > difficultyLimits[currentDifficulty]) {
        // Transition to the next difficulty
        if (currentDifficulty === "easy") {
            currentDifficulty = "medium";
            questionNumber = 1;  // Reset question number when transitioning
            console.log("Moving to Medium difficulty!");
        } else if (currentDifficulty === "medium") {
            currentDifficulty = "hard";
            questionNumber = 1;  // Reset question number when transitioning
            console.log("Moving to Hard difficulty!");
        } else if (currentDifficulty === "hard") {
            currentDifficulty = "bonus";  // Explicitly set to bonus after hard
            questionNumber = 1;  // Reset question number for bonus
            console.log("Moving to Bonus difficulty!");
        } else if (currentDifficulty === "bonus") {
            currentDifficulty = "bonus";
            finishGame();  // End game after bonus questions
            return;
        }
        return getRandomWord();
    }

    // Filter out used words to avoid repetition
    let availableWords = filteredWords.filter(({ word }) => !usedWords.includes(word));

    if (availableWords.length === 0) {
        usedWords = [];  // Reset used words if all words are used
        availableWords = filteredWords;
    }

    // Pick a random word from the available words
    const { word, hint, keyword } = availableWords[Math.floor(Math.random() * availableWords.length)];
    usedWords.push(word);  // Mark word as used
    currentWord = word;    // Set the current word
    currentKeyword = keyword;  // Set the keyword
    keywordHintUsed = false;
    keywordHintButton.disabled = false;

    // Display the hint and question number
    hintText.innerText = `Freedom Challenge ${questionNumber}: ${hint}`;
    document.getElementById("questionNumber").innerText = `${currentDifficulty.toUpperCase()} | Challenge ${questionNumber} of 5`;

    // Set timer and other game elements
    timeLeft = getTimeForDifficulty(currentDifficulty);
    timerText.innerText = timeLeft;

    resetGame();

    // Increment the question number
    questionNumber++;
};

       


            const gameOver = (isVictory) => {
                const correctAnswer = currentWord;
                if (isVictory) {
                    levelUpSound.play();
                    // If the word has exactly 5 letters, set level to 7
                    if (currentWord.length === 5) {
                        currentLevel = 6; // Level 7 (array index starts from 0)
                    }
                    
                    document.querySelectorAll(".letter").forEach(letter => {
                        letter.classList.add("float-away");
                    });
                } else {
                    gameOverSound.play(); // Play Game Over sound
                }                                                                                                                                                                                                           
                     
                
                
                
     const levelText = `You reached: ${levels[currentLevel]}`;
         const modalText = isVictory
            ? `You found the word:`
            : `The correct word was:`;

        // Level info text
       

        // Update the modal
        gameModal.querySelector("img").src = `images/${isVictory ? 'victory' : 'lost'}.gif`;
        gameModal.querySelector("h4").innerText = isVictory ? 'A Brighter Life Awaits You!' : 'Better luck next time!';
        gameModal.querySelector("p").innerHTML = `${modalText} <b>${correctAnswer}</b><br>${levelText}`;
        gameModal.classList.add("show");
      
      setTimeout(() => {
    if (isVictory) {
        currentQuestionIndex++;
        if (currentQuestionIndex < totalQuestions) {
            initGame(); // Load next question
        } else {
            finishGame(); // 🎉 All questions completed
        }
    }
}, 2000);

            };

        const startTimer = () => {
            timer = setInterval(() => {
                timeLeft--;
                timerText.innerText = timeLeft;

                // ✅ If all letters are guessed, don't trigger Game Over
                let allLettersGuessed = [...currentWord].every(letter => correctLetters.includes(letter));
                if (allLettersGuessed) {
                    clearInterval(timer);
                    return; // Exit function to prevent time-based game over
                }

                if (timeLeft <= 0) {
                    clearInterval(timer);
                    gameOver(false);
                }
            }, 1000);
        };

        const initGame = (button, clickedLetter) => { 
            if (clickedLetter === " ") return; // Ignore spaces  
            let foundNewLetter = false;

            [...currentWord].forEach((letter, index) => {
                let letterElement = wordDisplay.querySelectorAll("li")[index];
                if (letter.toLowerCase() === clickedLetter.toLowerCase() && !letterElement.classList.contains("guessed")) {
                    correctLetters.push(letter);
                    letterElement.innerText = letter;
                    letterElement.classList.add("guessed", "fire");
                    setTimeout(() => letterElement.classList.remove("fire"), 700);
                    foundNewLetter = true;
                }
            });

            if (foundNewLetter) {
                correctSound.play();
                  // Check if the full word is guessed
        let allLettersGuessed = [...currentWord.replace(/\s/g, "")].every(letter =>
            document.querySelectorAll(".word-display .guessed").length === currentWord.replace(/\s/g, "").length
        );

        if (allLettersGuessed) {
            
            answerQuestion(true);  // Award points for full word guess
             currentLevel = levels.length - 1; // Level 7
    levelText.innerText = levels[currentLevel];
    hangmanImage.src = `images/lev${currentLevel}.png`;
            gameOver(true); // Trigger victory
            clearInterval(timer);
        } 

        else {

            answerQuestion(false); // Continue game, no points for incomplete word
        }
               

                if (currentLevel < levels.length - 1) {
                    currentLevel++; // Move to the next level
                    levelText.innerText = levels[currentLevel];

                }

                // Update the hangman image based on the current level
                hangmanImage.src = `images/lev${currentLevel}.png`;
            } else {

                wrongGuessCount++;
                answerQuestion(false);
                incorrectSound.play();
                if (currentLevel > 0) {
                    currentLevel--; // Move to the previous level on wrong guess
                    levelText.innerText = levels[currentLevel];
                }

                // Update the hangman image to the previous level on an incorrect guess
                hangmanImage.src = `images/lev${currentLevel}.png`;

                guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
            }

            button.disabled = true;
            button.classList.add("chosen");
            guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

            let allLettersGuessed = [...currentWord.replace(/\s/g, "")].every(letter =>
                document.querySelectorAll(".word-display .guessed").length === currentWord.replace(/\s/g, "").length
            );
        {
            if (wrongGuessCount === maxGuesses){
                 if (currentDifficulty === 'bonus') {
        totalScore -= 5; // ❌ Deduct 5 if they failed the bonus
        updateScoreDisplay();
    }
           clearInterval(timer);
            gameOver(false); 
        }
       }

        };



        // Creating keyboard buttons and adding event listeners
        for (let i = 97; i <= 122; i++) {
            const button = document.createElement("button");
            button.innerText = String.fromCharCode(i);
            keyboardDiv.appendChild(button);
            button.addEventListener("click", (e) => initGame(e.target, String.fromCharCode(i)));
        }
        // Creating number buttons (0-9)
    for (let i = 0; i <= 9; i++) {
        const button = document.createElement("button");
        button.innerText = i.toString();
        keyboardDiv.appendChild(button);
        button.addEventListener("click", (e) => initGame(e.target, i.toString()));
    }

        const startButton = document.getElementById("startButton");

        // Function to start the game
    const startGame = () => {
        // Make sure this code is triggered when the start button is clicked
        hangmanImage.src = `images/lev${currentLevel}.png`;
        const startSound = document.getElementById("startSound");
        if (startSound) startSound.play();

        // Hide start button and difficulty selection
        startButton.style.display = "none"; // Make sure the button is hidden
        document.querySelector(".difficulty").style.display = "none"; // If you still have this in the HTML, hide it

        // Ensure game box is visible before applying animation
        const gameBox = document.querySelector(".game-box");
        gameBox.style.display = "block";

        // Add animation with a slight delay for smooth effect
        setTimeout(() => {
            gameBox.classList.add("show-game");
            
            if (!currentWord) {
                getRandomWord(); // Make sure to get a word for the game to start
            }

            startTimer(); // Start the timer for the game
        }, 700); // Wait for animation to complete before starting game
    };
    function toggleMusic() {
    const btn = document.getElementById("toggleMusicBtn");

    if (bgMusic.muted) {
        bgMusic.muted = false;
        btn.innerText = "🔊";
    } else {
        bgMusic.muted = true;
        btn.innerText = "🔇";
    }
}
function clearLeaderboard() {
  const confirmClear = confirm("Are you sure you want to delete all leaderboard data?");
  if (confirmClear) {
    localStorage.removeItem("finlitLeaderboard");
    showLeaderboard(); // Refresh the displayed leaderboard
  }
}
        // Attach event listener to start button
        startButton.addEventListener("click", startGame);
        keywordHintButton.addEventListener("click", showKeywordHint);

        document.getElementById('languageSelect').addEventListener('change', function() {
            const selectedLanguage = this.value;
            updateLanguage(selectedLanguage);
        });

        // Open Settings Modal
        document.getElementById('settingsButton').addEventListener('click', function() {
            document.getElementById('settingsModal').style.display = 'block';
        });

        // Close Settings Modal
        document.getElementById('closeSettingsButton').addEventListener('click', function() {
            document.getElementById('settingsModal').style.display = 'none';
        });

        document.getElementById('startButton').addEventListener('click', function() {
            document.getElementById('howToPlayBtn').style.display = 'none'; // Show How to Play screen
            document.querySelector('.level-display').style.display = 'block'; // Hide start container
            document.querySelector('.start-container').style.display = 'none'; // Show start container
            document.getElementById('toggleMusicBtn').style.display = 'none'; // Show How to Play screen

        });
        document.getElementById('howToPlayBtn').addEventListener('click', function() {
            document.querySelector('.start-container').style.display = 'none'; // Hide start container
            document.getElementById('howToPlayScreen').style.display = 'block'; // Show How to Play screen
             document.querySelector('.container').style.display = 'none'; 
            document.getElementById('toggleMusicBtn').style.display = 'none'; // Show How to Play screen
        });

        // Handle 'Back to Menu' Button
        document.getElementById('backToMenuButton').addEventListener('click', function() {
            document.querySelector('.start-container').style.display = 'block'; // Show start container
            document.getElementById('howToPlayScreen').style.display = 'none'; // Hide How to Play screen
           document.querySelector('.container').style.display = 'flex';


        });

        document.getElementById('backToMenu').addEventListener('click', function() {
            
       window.location.reload();



        });
document.getElementById("exitButton").addEventListener("click", function () {
    const confirmExit = confirm("Are you sure you want to exit the game?");
    if (confirmExit) {
      window.close(); // Only works if the window was opened via script
      // Or redirect to another page:
      // window.location.href = "thankyou.html";
    }
  });
document.getElementById("toggleMusicBtn").addEventListener("click", () => {
    if (!musicStarted) {
        bgMusic.play().then(() => {
            musicStarted = true;
            toggleMusic(); // call once to update mute state on first click
        }).catch((err) => {
            console.error("Autoplay failed:", err);
        });
    } else {
        toggleMusic();
    }
});


// Close leaderboard modal
    document.getElementById("closeLeaderboardBtn").addEventListener("click", () => {
      document.getElementById("leaderboardModal").style.display = "none";
       document.querySelector('.start-container').style.display = 'block'; // Show start container
    });

    // Show leaderboard when button is clicked
    document.getElementById("viewLeaderboardBtn").addEventListener("click", showLeaderboard);

    document.getElementById("viewLeaderboardBtn").addEventListener("click", () => {
      document.querySelector('.start-container').style.display = 'none'; // Hide start container
    });
 
document.getElementById("submitScoreBtn").addEventListener("click", () => {
  const name = document.getElementById("playerNameInput").value.trim();
  if (!name) return alert("Please enter your name.");

  const now = new Date();
  const dateString = now.toLocaleString();
  const scoreData = { name, score: totalScore, date: dateString };

  const leaderboard = JSON.parse(localStorage.getItem("finlitLeaderboard")) || [];
  leaderboard.push(scoreData);

  // Sort high to low
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("finlitLeaderboard", JSON.stringify(leaderboard));

  alert("Score submitted!");
   document.querySelector(".play-again").style.display = "block";

  document.querySelector(".score-submit-section").style.display = "none";
});
document.getElementById('clearLeaderboardBtn').addEventListener('click', function () {
 clearLeaderboard();
});


        getRandomWord();

        playAgainBtn.addEventListener("click", getRandomWord);
        playAgainBtn.addEventListener("click", startTimer);
        playAgainBtn.addEventListener("click", initGame);
        hintButton.addEventListener("click", getHint);      