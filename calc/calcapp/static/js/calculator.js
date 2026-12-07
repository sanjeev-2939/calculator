const display = document.querySelector('#display');
const expressionLine = document.querySelector('#expression');
const keys = document.querySelector('.keys');
let current = '0';
let stored = null;
let operation = null;
let replaceCurrent = false;
let justCalculated = false;

function render() {
  display.textContent = current;
  expressionLine.textContent = stored !== null && operation ? `${stored} ${operation}` : '\u00a0';
}
function inputDigit(digit) {
  if (replaceCurrent || justCalculated) { current = digit === '.' ? '0.' : digit; replaceCurrent = false; justCalculated = false; }
  else if (digit === '.') { if (!current.includes('.')) current += '.'; }
  else current = current === '0' ? digit : current + digit;
  render();
}
function chooseOperation(next) {
  const value = Number(current);
  if (!Number.isFinite(value)) return;
  if (operation && !replaceCurrent) calculate(false);
  stored = Number(current); operation = next; replaceCurrent = true; justCalculated = false; render();
}
function calculate(showExpression = true) {
  if (stored === null || !operation || replaceCurrent) return;
  const first = stored, second = Number(current);
  let answer;
  if (operation === '+') answer = first + second;
  if (operation === '−') answer = first - second;
  if (operation === '×') answer = first * second;
  if (operation === '÷') answer = second === 0 ? NaN : first / second;
  if (!Number.isFinite(answer)) { current = 'Error'; stored = null; operation = null; replaceCurrent = true; justCalculated = true; render(); return; }
  if (showExpression) expressionLine.textContent = `${first} ${operation} ${second} =`;
  current = String(Number(answer.toPrecision(12)));
  stored = null; operation = null; replaceCurrent = true; justCalculated = true;
  display.textContent = current;
}
function clear() { current = '0'; stored = null; operation = null; replaceCurrent = false; justCalculated = false; render(); }
function removeLast() {
  if (replaceCurrent || justCalculated || current === 'Error') { clear(); return; }
  current = current.length <= 1 || (current.length === 2 && current.startsWith('-')) ? '0' : current.slice(0, -1);
  render();
}
function changeSign() {
  if (current === '0' || current === 'Error') return;
  current = current.startsWith('-') ? current.slice(1) : `-${current}`;
  render();
}
keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.value !== undefined) {
    if (/^[0-9.]$/.test(button.dataset.value)) inputDigit(button.dataset.value);
    else chooseOperation(button.dataset.value);
    return;
  }
  ({ clear, delete: removeLast, sign: changeSign, equals: () => calculate() }[button.dataset.action] || (() => {}))();
});
document.addEventListener('keydown', (event) => {
  if (/^[0-9.]$/.test(event.key)) inputDigit(event.key);
  else if (event.key === '+') chooseOperation('+');
  else if (event.key === '-') chooseOperation('−');
  else if (event.key === '*') chooseOperation('×');
  else if (event.key === '/') { event.preventDefault(); chooseOperation('÷'); }
  else if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); calculate(); }
  else if (event.key === 'Backspace') removeLast();
  else if (event.key === 'Escape') clear();
});
render();
