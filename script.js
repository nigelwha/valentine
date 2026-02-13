// Текст, который будет печататься
const linesToType = [
    "> Обнаружен критический объект: [Лиза]",
    "> Статус: ВЛЮБЛЁН (критический уровень)",
    "> Доступ к сердцу: [ РАЗРЕШЁН ]",
    "> Загрузка счастья: 0%...",
    "> Загрузка счастья: 34%...",
    "> Загрузка счастья: 87%...",
    "> Загрузка счастья: 100%",
    "> Система взломана. Навсегда.",
    "",
    "║  ПАРОЛЬ: ТЫ САМАЯ ЛУЧШАЯ ❤️  ║"
];


const herName = "Лиза"; 

const terminal = document.getElementById('terminal-content');
let lineIndex = 0;
let charIndex = 0;
let currentLine = '';

// Функция печати одной буквы
function typeLine() {
    if (lineIndex < linesToType.length) {
        // Берём текущую строку
        currentLine = linesToType[lineIndex];
        
        // Заменяем плейсхолдер на имя
        currentLine = currentLine.replace('[ТУТ_ИМЯ_ДЕВУШКИ]', herName);
        
        // Если строка пустая — просто добавляем перенос
        if (currentLine === '') {
            addEmptyLine();
            lineIndex++;
            setTimeout(typeLine, 200);
            return;
        }
        
        // Печатаем по одной букве
        if (charIndex < currentLine.length) {
            // Получаем последнюю строку в терминале или создаём новую
            let lastLine = document.querySelector('.line:last-of-type');
            
            // Если последняя строка содержит "> Доступ получен" или это особый случай
            if (!lastLine || lastLine.textContent.includes('> Доступ получен') || lastLine.textContent.includes('Авторизация') || lastLine.textContent.includes('Взлом')) {
                // Создаём новую строку
                const newLine = document.createElement('div');
                newLine.className = 'line';
                newLine.textContent = currentLine.substring(0, charIndex + 1);
                terminal.appendChild(newLine);
            } else {
                // Обновляем последнюю строку
                lastLine.textContent = currentLine.substring(0, charIndex + 1);
            }
            
            charIndex++;
            
            // Скорость печати (рандомная для реалистичности)
            const speed = Math.random() * 100 + 50;
            setTimeout(typeLine, speed);
        } else {
            // Переходим к следующей строке
            lineIndex++;
            charIndex = 0;
            setTimeout(typeLine, 300);
        }
    } else {
        // Всё напечатали — показываем кнопку
        document.getElementById('final-button').classList.add('show');
        
        // Добавляем мигающий курсор в конце
        const cursorLine = document.createElement('div');
        cursorLine.className = 'line';
        cursorLine.innerHTML = '_ <span class="cursor">█</span>';
        terminal.appendChild(cursorLine);
    }
}

function addEmptyLine() {
    const emptyLine = document.createElement('div');
    emptyLine.className = 'line';
    emptyLine.innerHTML = '&nbsp;';
    terminal.appendChild(emptyLine);
}

// Запускаем печать через 1 секунду после загрузки
window.onload = function() {
    setTimeout(typeLine, 1000);
};