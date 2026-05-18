const links = document.querySelectorAll('.navbar a');

links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('data-section');
        const targetSection = document.getElementById(targetId);
        const currentSection = document.querySelector('section.active');

        if (targetSection === currentSection || !targetSection) return;

        currentSection.classList.remove('active');
        currentSection.classList.add('exit-left');

        targetSection.classList.remove('enter-right');
        setTimeout(() => { targetSection.classList.add('active'); }, 50);

        setTimeout(() => {
            currentSection.classList.remove('exit-left');
            currentSection.classList.add('enter-right');
        }, 800);
    });
});

// Efeito de Chute
document.addEventListener('mousedown', (e) => {
    const ball = document.getElementById('ball-animation');
    ball.style.left = `${e.clientX - 20}px`;
    ball.style.top = `${e.clientY - 20}px`;
    ball.style.opacity = '1';
    ball.style.transition = 'none';
    ball.style.transform = 'scale(1)';

    setTimeout(() => {
        ball.style.transition = 'all 0.6s ease-out';
        ball.style.transform = `translate(${(Math.random()-0.5)*400}px, -400px) rotate(720deg) scale(0)`;
        ball.style.opacity = '0';
    }, 50);
});

const perguntas = [
    { q: "Quantas Copas do Mundo o Brasil venceu?", a: ["4", "5", "6"], c: 1 },
    { q: "Quem é o maior artilheiro da história da Seleção?", a: ["Pelé", "Neymar", "Ronaldo"], c: 1 },
    { q: "Em que ano o Brasil conquistou o primeiro título?", a: ["1950", "1958", "1962"], c: 1 },
    { q: "Quem era o capitão do Penta em 2002?", a: ["Dunga", "Cafu", "Lúcio"], c: 1 },
    { q: "Qual país sediará a Copa de 2026 junto com EUA e México?", a: ["Brasil", "Canadá", "Argentina"], c: 1 },
    { q: "Quem marcou os dois gols da final de 2002?", a: ["Rivaldo", "Ronaldinho", "Ronaldo"], c: 2 },
    { q: "Qual seleções o Brasil enfrentou na final de 1970?", a: ["Itália", "Alemanha", "Uruguai"], c: 0 },
    { q: "Qual o apelido oficial da Seleção Brasileira?", a: ["Esquadrão", "Canarinho", "Amarelinha"], c: 1 },
    { q: "Quem foi o treinador do Tetra em 1994?", a: ["Zagallo", "Parreira", "Felipão"], c: 1 },
    { q: "O Brasil é a única seleção a participar de todas as Copas?", a: ["Verdadeiro", "Falso"], c: 0 }
];

let perguntaAtual = 0;
let pontuacao = 0;

function carregarPergunta() {
    const qData = perguntas[perguntaAtual];
    document.getElementById('question-text').innerText = qData.q;
    const btnContainer = document.getElementById('answer-buttons');
    btnContainer.innerHTML = '';
    
    qData.a.forEach((opcao, index) => {
        const btn = document.createElement('button');
        btn.innerText = opcao;
        btn.classList.add('btn-quiz');
        btn.onclick = () => verificarResposta(index);
        btnContainer.appendChild(btn);
    });
}

function verificarResposta(index) {
    if (index === perguntas[perguntaAtual].c) pontuacao++;
    perguntaAtual++;
    
    if (perguntaAtual < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    document.getElementById('question-container').classList.add('hidden');
    const res = document.getElementById('result-container');
    res.classList.remove('hidden');
    document.getElementById('score-text').innerText = `Você acertou ${pontuacao} de ${perguntas.length}!`;
}

function reiniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;
    document.getElementById('question-container').classList.remove('hidden');
    document.getElementById('result-container').classList.add('hidden');
    carregarPergunta();
}

// Inicia o quiz ao carregar
document.addEventListener('DOMContentLoaded', carregarPergunta);
// === COUNTDOWN COPA 2026 ===
function pad(n) { return String(Math.floor(n)).padStart(2, '0'); }
function tickCountdown() {
  var target = new Date('2026-06-11T00:00:00-03:00').getTime();
  var diff   = Math.max(0, target - Date.now());
  document.getElementById('cd-days').textContent  = pad(diff / 86400000);
  document.getElementById('cd-hours').textContent = pad((diff % 86400000) / 3600000);
  document.getElementById('cd-mins').textContent  = pad((diff % 3600000) / 60000);
  document.getElementById('cd-secs').textContent  = pad((diff % 60000) / 1000);
}
tickCountdown();
setInterval(tickCountdown, 1000);