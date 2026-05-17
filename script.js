document.addEventListener('DOMContentLoaded', () => {
    const gamesGrid = document.getElementById('game-selection');
    const activeGameSection = document.getElementById('active-game');
    const backBtn = document.getElementById('back-btn');
    const gameTitle = document.getElementById('game-title');
    const gameContent = document.getElementById('game-content');

    // 📦 База данных игр (легко расширяется)
    const games = [
        {
            id: 'tic-tac-toe',
            name: 'Крестики-нолики',
            description: 'Классическая логическая игра на двоих',
            icon: '❌⭕',
            load: loadTicTacToe
        },
        {
            id: 'memory',
            name: 'Мемори',
            description: 'Найди пары одинаковых карточек',
            icon: '🃏',
            load: loadMemoryGame
        },
        {
            id: 'clicker',
            name: 'Кликер',
            description: 'Набирай очки за каждый клик',
            icon: '🖱️',
            load: loadClicker
        }
    ];

    // 🎴 Рендер карточек
    function renderGames() {
        gamesGrid.innerHTML = '';
        games.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.setAttribute('tabindex', '0'); // для доступности
            card.innerHTML = `
                <div class="icon">${game.icon}</div>
                <h3>${game.name}</h3>
                <p>${game.description}</p>
            `;
            card.addEventListener('click', () => openGame(game));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') openGame(game);
            });
            gamesGrid.appendChild(card);
        });
    }

    // 🎮 Открытие игры
    function openGame(game) {
        gamesGrid.classList.add('hidden');
        activeGameSection.classList.remove('hidden');
        gameTitle.textContent = game.name;
        gameContent.innerHTML = '';
        game.load(gameContent);
    }

    // 🔙 Возврат к списку
    backBtn.addEventListener('click', () => {
        activeGameSection.classList.add('hidden');
        gamesGrid.classList.remove('hidden');
    });

    // 🛠️ Заглушки для будущих игр
    function loadTicTacToe(container) {
        container.innerHTML = '<p style="font-size:1.2rem; color:#888;">🔧 Игра "Крестики-нолики" будет реализована на Шаге 2.</p>';
    }

    function loadMemoryGame(container) {
        container.innerHTML = '<p style="font-size:1.2rem; color:#888;">🔧 Игра "Мемори" будет реализована на Шаге 2.</p>';
    }

    function loadClicker(container) {
        container.innerHTML = '<p style="font-size:1.2rem; color:#888;">🔧 Игра "Кликер" будет реализована на Шаге 2.</p>';
    }

    // ✅ Запуск
    renderGames();
});