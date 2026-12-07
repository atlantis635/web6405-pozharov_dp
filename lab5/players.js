const playerRows = document.getElementById('player-rows');
const playersStatus = document.getElementById('players-status');

async function loadPlayers() {
    try {
        const response = await fetch('http://localhost:8000/players');

        if (!response.ok) {
            playersStatus.textContent = 'Ошибка загрузки. Код: ' + response.status;
            return;
        }

        const result = await response.json();
        const rows = document.createElement('tbody');

        for (const player of result.data) {
            const row = document.createElement('tr');
            const name = document.createElement('td');
            const position = document.createElement('td');
            const rating = document.createElement('td');

            name.textContent = player.name;
            position.textContent = player.position;
            position.className = 'center';
            rating.textContent = player.rating;
            rating.className = 'right';

            row.append(name, position, rating);
            rows.append(row);
        }

        playerRows.textContent = '';
        playerRows.append(...rows.children);
        playersStatus.textContent = '';
    } catch (error) {
        playersStatus.textContent = 'Не удалось загрузить игроков. Проверьте mock-сервер и данные.';
    }
}

loadPlayers();
setInterval(loadPlayers, 300000); // 5 минут
