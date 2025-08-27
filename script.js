const result = document.getElementById('result');
const history = document.getElementById('history');
const buttons = document.querySelectorAll('button');
let expression = '';
let historyLog = [];

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'C') {
      expression = '';
      result.value = '';
      history.textContent = '';
    } else if (value === '←') {
      expression = expression.slice(0, -1);
      result.value = expression;
    } else if (value === '=') {
      try {
        const evalResult = eval(expression);
        historyLog.push(expression + ' = ' + evalResult);
        history.textContent = historyLog.slice(-3).join('\n');
        result.value = evalResult;
        expression = evalResult.toString();
      } catch {
        result.value = 'Error';
        expression = '';
      }
    } else {
      expression += value;
      result.value = expression;
    }
  });
});