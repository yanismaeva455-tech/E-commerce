function chargerQuiz() {
    if (typeof QUESTIONS === 'undefined') return;
    const q = QUESTIONS[0];
    document.getElementById('question-title').textContent = q.question;
    
    const container = document.getElementById('options');
    container.innerHTML = "";
    
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.onclick = () => {
            if (index === q.reponseCorrecte) {
                document.getElementById('score-display').textContent = "Score : 10 pts (Bonne réponse !)";
                btn.style.background = "#2ecc71";
            } else {
                document.getElementById('score-display').textContent = "Score : 0 pts (Mauvaise réponse)";
                btn.style.background = "#e74c3c";
            }
        };
        container.appendChild(btn);
    });
}
document.addEventListener("DOMContentLoaded", chargerQuiz);