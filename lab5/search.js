class PlayerSearch {
    constructor(player, rating, position) {
        this.player = player;
        this.rating = Number(rating);
        this.position = position;
    }

    print() {
        console.log(`Запрос на подбор игрока\nИмя: ${this.player}\nМинимальный рейтинг: ${this.rating}\nПозиция: ${this.position}`);
    }
}

const form = document.getElementById('search');
const player = form.elements.player;
const rating = form.elements.rating;
const position = form.elements.position;
const playerHint = document.getElementById('player-hint');
const ratingHint = document.getElementById('rating-hint');
const positionHint = document.getElementById('position-hint');
const searchStatus = document.getElementById('search-status');

function checkPlayer() {
    const valid = player.value.trim() !== '';
    playerHint.textContent = valid ? '' : 'Введите имя игрока.';
    return valid;
}

function checkRating() {
    const number = Number(rating.value);
    const valid = rating.value !== '' && number >= 1 && number <= 99 && number % 1 === 0;
    ratingHint.textContent = valid ? '' : 'Введите целое число от 1 до 99.';
    return valid;
}

function checkPosition() {
    const valid = position.value !== '';
    positionHint.textContent = valid ? '' : 'Выберите позицию.';
    return valid;
}

player.addEventListener('input', checkPlayer);
rating.addEventListener('input', checkRating);
position.addEventListener('change', checkPosition);

form.addEventListener('submit', async function (event) {
    event.preventDefault();
    searchStatus.textContent = '';

    const playerOk = checkPlayer();
    const ratingOk = checkRating();
    const positionOk = checkPosition();

    if (!playerOk || !ratingOk || !positionOk) {
        return;
    }

    const search = new PlayerSearch(player.value, rating.value, position.value);
    search.print();

    try {
        const response = await fetch('http://localhost:8000/search', {
            method: 'POST',
            body: new FormData(form)
        });

        if (!response.ok) {
            searchStatus.textContent = 'Ошибка отправки. Код: ' + response.status;
            return;
        }

        searchStatus.textContent = 'Запрос отправлен.';
    } catch (error) {
        searchStatus.textContent = 'Не удалось отправить запрос. Проверьте mock-сервер.';
    }
});
