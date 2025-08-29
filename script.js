function checkAnswer(answer) {
    const result = document.getElementById('quiz-result');
    if (answer === 'right') {
        result.textContent = "Correct! That email is likely a phishing attempt.";
        result.style.color = "green";
    } else {
        result.textContent = "Incorrect. That email seems legitimate.";
        result.style.color = "red";
    }
}
