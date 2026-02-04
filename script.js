const screen = document.getElementById('screen');

function appendValue(value) {
    if (screen.value === "Error" || (screen.value === "0" && value !== ".")) {
        screen.value = value;
    } else {
        screen.value += value;
    }
}

function clearScreen() {
    screen.value = "";
}

function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = screen.value;
        
        // Auto-cierre de paréntesis
        let openP = (expression.match(/\(/g) || []).length;
        let closeP = (expression.match(/\)/g) || []).length;
        while (openP > closeP) {
            expression += ')';
            closeP++;
        }

        let result = eval(expression);

        if (!isFinite(result)) {
            screen.value = "Error";
        } else {
            screen.value = parseFloat(result.toFixed(10));
        }
    } catch (e) {
        screen.value = "Error";
    }
}

// ESCUCHADOR DE TECLADO
document.addEventListener('keydown', (event) => {
    const key = event.key;

    // Números y puntos
    if (/[0-9]/.test(key)) appendValue(key);
    if (key === '.') appendValue('.');
    
    // Operadores
    if (key === '+') appendValue('+');
    if (key === '-') appendValue('-');
    if (key === '*') appendValue('*');
    if (key === '/') appendValue('/');
    if (key === '(') appendValue('(');
    if (key === ')') appendValue(')');
    if (key === '^') appendValue('**');

    // Comandos
    if (key === 'Enter') {
        event.preventDefault();
        calculate();
    }
    if (key === 'Backspace') deleteLast();
    if (key === 'Escape') clearScreen();
});