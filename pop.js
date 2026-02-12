document.addEventListener('DOMContentLoaded', function() {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const backBtn = document.getElementById('back-btn');
    const screenQuestion = document.getElementById('screen-question');
    const screenLetter = document.getElementById('screen-letter');
    const screenGame = document.getElementById('screen-game');

    let gameActive = false;
    let gameScore = 0;
    let gameHeartInterval = null;

    // Iniciar lluvia de corazones al cargar
    startHeartRain();

    // Evento para el botón "No" - se mueve al hacer clic
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        moveButton();
    });

    // Evento para el botón "Sí" - lleva a la carta
    yesBtn.addEventListener('click', function() {
        showLetter();
    });

    // Evento para el botón "Volver"
    backBtn.addEventListener('click', function() {
        showQuestion();
    });

    // Evento para el botón "Ganar una sorpresa"
    document.getElementById('game-btn').addEventListener('click', function() {
        showGame();
    });

    // Evento para el botón "Volver" del juego
    document.getElementById('game-back-btn').addEventListener('click', function() {
        showQuestion();
    });

    // Evento para el botón "Ver sorpresa"
    document.getElementById('game-win-btn').addEventListener('click', function() {
        window.location.href = 'pop.html';
    });

    // Función para mover el botón "No"
    function moveButton() {
        const randomX = Math.random() * 300 - 150;
        const randomY = Math.random() * 250 - 125;
        
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
        noBtn.style.transition = 'transform 0.3s ease-out';
    }

    // Función para mostrar la carta
    function showLetter() {
        screenQuestion.classList.add('hidden');
        screenLetter.classList.remove('hidden');
        startCountdown();
    }

    // Función para mostrar la pregunta
    function showQuestion() {
        screenLetter.classList.add('hidden');
        screenGame.classList.add('hidden');
        screenQuestion.classList.remove('hidden');
        noBtn.style.transform = 'translate(0, 0)';
        gameActive = false;
        if (gameHeartInterval) clearInterval(gameHeartInterval);
    }

    // Función para mostrar el juego
    function showGame() {
        screenQuestion.classList.add('hidden');
        screenGame.classList.remove('hidden');
        gameScore = 0;
        gameActive = true;
        document.getElementById('score').textContent = '0';
        document.getElementById('game-result').classList.add('hidden');
        document.getElementById('game-area').innerHTML = '';
        startGameHearts();
    }

    // Función para iniciar los corazones del juego
    function startGameHearts() {
        const gameArea = document.getElementById('game-area');
        
        gameHeartInterval = setInterval(function() {
            if (!gameActive) {
                clearInterval(gameHeartInterval);
                return;
            }
            createGameHeart();
        }, 300);

        // Crear algunos corazones iniciales
        for (let i = 0; i < 3; i++) {
            createGameHeart();
        }
    }

    // Crear un corazón en el juego
    function createGameHeart() {
        if (!gameActive) return;

        const gameArea = document.getElementById('game-area');
        const heart = document.createElement('div');
        heart.classList.add('game-heart');
        heart.textContent = '❤️';

        // Posición aleatoria vertical
        const randomTop = Math.random() * (gameArea.clientHeight - 50);
        heart.style.top = randomTop + 'px';

        // Duración aleatoria (2-4 segundos)
        const duration = 2 + Math.random() * 2;
        heart.style.animationDuration = duration + 's';

        // Evento para capturar el corazón
        heart.addEventListener('click', function(e) {
            e.stopPropagation();
            gameScore += 5;
            document.getElementById('score').textContent = gameScore;
            heart.remove();

            // Verificar si ganó
            if (gameScore >= 100) {
                endGame();
            }
        });

        // También capturar al tocar (para móvil)
        heart.addEventListener('touchstart', function(e) {
            e.stopPropagation();
            e.preventDefault();
            gameScore += 5;
            document.getElementById('score').textContent = gameScore;
            heart.remove();

            // Verificar si ganó
            if (gameScore >= 100) {
                endGame();
            }
        });

        gameArea.appendChild(heart);

        // Eliminar el corazón después de la animación si no fue capturado
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, duration * 1000);
    }

    // Finalizar el juego con victoria
    function endGame() {
        gameActive = false;
        if (gameHeartInterval) clearInterval(gameHeartInterval);
        document.getElementById('game-result').classList.remove('hidden');
    }

    // Función para crear lluvia de corazones
    function startHeartRain() {
        const heartsContainer = document.getElementById('hearts-container');
        heartsContainer.innerHTML = ''; // Limpiar corazones anteriores
        
        // Array de emojis variados
        const shapes = ['❤️', '💕', '💖', '💗', '💝', '🌹', '✨', '⭐', '🌟'];
        const colors = ['#ff1493', '#ff69b4', '#ff6b9d', '#ffc0cb', '#ff4500', '#ff6347'];
        
        // Crear corazones continuamente
        const heartInterval = setInterval(function() {
            if (!screenQuestion.classList.contains('hidden')) {
                createHeart();
            } else {
                clearInterval(heartInterval);
            }
        }, 150);
        
        // Crear algunos corazones iniciales
        for (let i = 0; i < 10; i++) {
            createHeart();
        }
        
        function createHeart() {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            
            // Seleccionar forma aleatoria
            const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
            heart.textContent = randomShape;
            
            // Posición aleatoria horizontal
            const randomLeft = Math.random() * 100;
            heart.style.left = randomLeft + '%';
            
            // Empezar desde arriba
            heart.style.top = '-80px';
            
            // Duración aleatoria de caída (3-7 segundos)
            const duration = 3 + Math.random() * 4;
            heart.style.animationDuration = duration + 's';
            
            // Color aleatorio
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            heart.style.color = randomColor;
            heart.style.filter = `drop-shadow(0 0 5px ${randomColor})`;
            
            // Tamaño aleatorio
            const size = 40 + Math.random() * 40;
            heart.style.fontSize = size + 'px';
            
            heartsContainer.appendChild(heart);
            
            // Eliminar el corazón después de la animación
            setTimeout(() => heart.remove(), duration * 1000);
        }
    }

    // Función para el contador de San Valentín
    function startCountdown() {
        const valentinesDay = new Date('2026-02-14T00:00:00').getTime();

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = valentinesDay - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                document.getElementById('days').textContent = days;
                document.getElementById('hours').textContent = hours;
                document.getElementById('minutes').textContent = minutes;
                document.getElementById('seconds').textContent = seconds;
            } else {
                document.getElementById('days').textContent = '0';
                document.getElementById('hours').textContent = '0';
                document.getElementById('minutes').textContent = '0';
                document.getElementById('seconds').textContent = '0';
            }
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
});