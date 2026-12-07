# Ex.No:06 JavaScript Calculator
## Date:  07-12-2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
```
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>JavaScript Calculator</title>
  <link rel="stylesheet" href="css/style.css">
  <script src="js/calculator.js" defer></script>
</head>
<body>
  <main class="calculator" aria-label="Calculator">
    <p class="eyebrow">Simple arithmetic</p>
    <h1>Calculator</h1>

    <div class="display" aria-live="polite">
      <div id="expression" class="expression">&nbsp;</div>
      <output id="display" class="result">0</output>
    </div>

    <div class="keys">
      <button class="key utility" data-action="clear" type="button">AC</button>
      <button class="key utility" data-action="delete" type="button">DEL</button>
      <button class="key utility" data-action="sign" type="button">+/−</button>
      <button class="key operator" data-value="÷" type="button">÷</button>

      <button class="key" data-value="7" type="button">7</button>
      <button class="key" data-value="8" type="button">8</button>
      <button class="key" data-value="9" type="button">9</button>
      <button class="key operator" data-value="×" type="button">×</button>

      <button class="key" data-value="4" type="button">4</button>
      <button class="key" data-value="5" type="button">5</button>
      <button class="key" data-value="6" type="button">6</button>
      <button class="key operator" data-value="−" type="button">−</button>

      <button class="key" data-value="1" type="button">1</button>
      <button class="key" data-value="2" type="button">2</button>
      <button class="key" data-value="3" type="button">3</button>
      <button class="key operator" data-value="+" type="button">+</button>

      <button class="key zero" data-value="0" type="button">0</button>
      <button class="key" data-value="." type="button">.</button>
      <button class="key equals" data-action="equals" type="button">=</button>
    </div>

    <p class="hint">Use your keyboard or tap the buttons</p>
  </main>
</body>
</html>
```


## OUTPUT
![alt text](<Screenshot (199).png>)

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
