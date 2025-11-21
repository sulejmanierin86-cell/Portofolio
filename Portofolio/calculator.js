const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = calculator.querySelector('.calculator-screen');

keys.addEventListener('click', e => {
    if (e.target.matches('button')) {
        const key = e.target;
        const keyContent = key.textContent;
        const displayedNum = display.value;

        if (!key.classList.contains('operator') && !key.classList.contains('function')) {
            display.value = (displayedNum === '' || displayedNum === '0' || displayedNum === 'Error') ? keyContent : displayedNum + keyContent;
        }

        if (key.classList.contains('operator') && !['=', 'AC', '+/-', '%'].includes(keyContent)) {
            const lastChar = displayedNum.slice(-1);
            display.value = ['+', '-', '*', '/'].includes(lastChar) ? displayedNum.slice(0,-1) + keyContent : displayedNum + keyContent;
        }

        if (key.classList.contains('function')) {
            const func = key.value;
            if (displayedNum !== '' && displayedNum !== 'Error') {
                try {
                    const num = parseFloat(displayedNum);
                    const rad = num * (Math.PI/180);
                    let result;
                    if(func==='sin') result = Math.sin(rad);
                    else if(func==='cos') result = Math.cos(rad);
                    else if(func==='tan') result = Math.tan(rad);
                    else if(func==='log') result = Math.log10(num);
                    display.value = result.toFixed(6);
                } catch {
                    display.value = 'Error';
                }
            }
        }

        if (keyContent === '=') {
            try {
                let expression = displayedNum.replace(/([a-zA-Z]+)\(/g, 'Math.$1(');
                display.value = eval(expression);
            } catch {
                display.value = 'Error';
            }
        }

        if (keyContent === 'AC') display.value = '';
        if (keyContent === '+/-' && displayedNum !== '' && displayedNum !== 'Error') display.value = (parseFloat(displayedNum) * -1).toString();
        if (keyContent === '%' && displayedNum !== '' && displayedNum !== 'Error') display.value = (parseFloat(displayedNum)/100).toString();
    }
});
