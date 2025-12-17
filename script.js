
        // Quiz questions array - you can add more questions here
        const quizData = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Home Tool Markup Language",
                    "Hyperlinks and Text Markup Language"
                ],
                correct: 0 // Index of correct answer (0 means first option)
            },
            {
                question: "Which language is used for styling web pages?",
                options: [
                    "HTML",
                    "JavaScript",
                    "CSS",
                    "Python"
                ],
                correct: 2
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Cascading Style Sheets",
                    "Creative Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 1
            },
            {
                question: "Which of these is a JavaScript framework?",
                options: [
                    "Django",
                    "Flask",
                    "React",
                    "Laravel"
                ],
                correct: 2
            },
            {
                question: "What is the correct way to declare a variable in JavaScript?",
                options: [
                    "variable x = 5;",
                    "let x = 5;",
                    "var x == 5;",
                    "x = 5;"
                ],
                correct: 1
            }
        ];

        // Variables to track quiz state
        let currentQuestion = 0;
        let score = 0;

        // Function to start the quiz
        function startQuiz() {
            // Hide welcome screen
            document.getElementById('welcomeScreen').style.display = 'none';
            // Show quiz screen
            document.getElementById('quizScreen').style.display = 'block';
            // Reset quiz state
            currentQuestion = 0;
            score = 0;
            // Load first question
            loadQuestion();
        }

        // Function to load a question
        function loadQuestion() {
            const questionData = quizData[currentQuestion];
            
            // Update question number
            document.getElementById('questionNumber').textContent = 
                `Question ${currentQuestion + 1} of ${quizData.length}`;
            
            // Update question text
            document.getElementById('question').textContent = questionData.question;
            
            // Clear previous options
            const optionsContainer = document.getElementById('options');
            optionsContainer.innerHTML = '';
            
            // Create option buttons
            questionData.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                optionDiv.onclick = () => selectAnswer(index);
                optionsContainer.appendChild(optionDiv);
            });
        }

        // Function when user selects an answer
        function selectAnswer(selectedIndex) {
            const questionData = quizData[currentQuestion];
            
            // Check if answer is correct
            if (selectedIndex === questionData.correct) {
                score++;
            }
            
            // Move to next question or show results
            currentQuestion++;
            
            if (currentQuestion < quizData.length) {
                // Load next question
                loadQuestion();
            } else {
                // Show results
                showResults();
            }
        }

        // Function to show results
        function showResults() {
            // Hide quiz screen
            document.getElementById('quizScreen').style.display = 'none';
            // Show result screen
            document.getElementById('resultScreen').style.display = 'block';
            
            // Display score
            document.getElementById('score').textContent = `${score}/${quizData.length}`;
            
            // Display message based on score
            const resultMessage = document.getElementById('resultMessage');
            const percentage = (score / quizData.length) * 100;
            
            if (percentage === 100) {
                resultMessage.textContent = "Perfect! You're a genius! 🌟";
            } else if (percentage >= 80) {
                resultMessage.textContent = "Excellent work! Keep it up! 🎉";
            } else if (percentage >= 60) {
                resultMessage.textContent = "Good job! You did well! 👍";
            } else if (percentage >= 40) {
                resultMessage.textContent = "Not bad! Keep learning! 📚";
            } else {
                resultMessage.textContent = "Keep practicing! You'll do better next time! 💪";
            }
        }

        // Function to restart the quiz
        function restartQuiz() {
            // Hide result screen
            document.getElementById('resultScreen').style.display = 'none';
            // Show welcome screen
            document.getElementById('welcomeScreen').style.display = 'block';
        }
