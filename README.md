# Calculator

A simple calculator built with vanilla HTML, CSS, and JavaScript.

## Features

- **Basic operations**: addition, subtraction, multiplication, and division
- **Secondary functions**:
  - Clear (C) — resets the calculator to its initial state
  - Negate (±) — flips the sign of the currently entered number
  - Percent (%) — divides the current number by 100
  - Decimal — prevents duplicate decimal points
- **Error handling**: division by zero shows an error message; any input after an error starts fresh
- **Chained operations**: intermediate results are computed as you press each operator

## How to Run

1. Open `index.html` in any modern browser
2. No build tools or server required — it runs entirely client-side

## Files

| File         | Purpose                                              |
| ------------ | ---------------------------------------------------- |
| `index.html` | Calculator layout — display area and 19 buttons      |
| `script.js`  | Calculation logic, event listeners, state management |
| `styles.css` | Layout and color theming                             |

## Tech

Vanilla HTML, CSS, and JavaScript — no frameworks or external libraries.
