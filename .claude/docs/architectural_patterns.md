# Architectural Patterns

This document describes the design patterns and conventions used throughout the formula calculator application.

## DOM Caching Pattern
**Location**: `script.js:4-14`

All DOM elements are selected once at the top of the script and stored in constants. This improves performance by avoiding repeated DOM queries.

```javascript
// Pattern: Cache all DOM references at module top
const form = document.getElementById('calculatorForm');
const errorMessage = document.getElementById('errorMessage');
const results = document.getElementById('results');
```

**Convention**: When adding new interactive elements, cache the reference at the top of `script.js` immediately after the constants section.

## Event-Driven Validation
**Location**: `script.js:17-25`

Real-time input validation attached via event listeners prevents invalid data entry as users type, providing immediate feedback.

```javascript
// Pattern: Attach validators to input events
document.getElementById('numBottles').addEventListener('input', validatePositiveInteger);
document.getElementById('ozPerBottle').addEventListener('input', validatePositiveDecimal);
```

**Validation Functions**: Each input type has a dedicated validator (`script.js:27-46`) that enforces constraints specific to that field.

**Convention**:
- One validator function per input constraint type
- Validators directly modify `e.target.value` when invalid
- Named as `validate[ConstraintType]` (e.g., `validatePositiveInteger`)

## Class-Based UI State Management
**Location**: `script.js:48-56`, `script.js:122`, `styles.css`

UI visibility is controlled by adding/removing CSS classes rather than inline styles. This keeps styling logic in CSS and state management in JavaScript.

```javascript
// Pattern: Toggle visibility with classes
errorMessage.classList.add('show');    // Show error
results.classList.remove('show');      // Hide results
```

**CSS Definition**: The `.show` class is defined in `styles.css` with `display: block` while default state is `display: none`.

**Convention**:
- Use `.show` class for visibility toggling
- Define visibility styles in CSS, not JavaScript
- Toggle classes rather than setting display properties directly

## Single Responsibility Functions
**Location**: Throughout `script.js`

Each function has one clear purpose, making the code easier to test, debug, and modify.

- `validatePositiveInteger()` - validates one type of input
- `showError()` - displays error state
- `hideError()` - clears error state
- `calculateFormula()` - orchestrates calculation workflow
- `displayResults()` - updates UI with results

**Convention**:
- Function names are imperative verbs describing their single action
- Functions either mutate state OR return values, not both
- Helper functions under 20 lines when possible

## Progressive Enhancement
**Location**: `index.html:20-54` (HTML5 attributes), `script.js:23-25` (JavaScript enhancements)

The form uses HTML5 validation attributes (`required`, `min`, `step`) that work without JavaScript, then JavaScript adds real-time validation for better UX.

```html
<!-- HTML5 provides baseline validation -->
<input type="number" min="1" step="1" required>
```

```javascript
// JavaScript enhances with real-time feedback
element.addEventListener('input', validator);
```

**Convention**: Always include HTML5 validation attributes even when JavaScript validation is present.

## Constants at Module Top
**Location**: `script.js:1-2`

Configuration values are declared as constants at the top of the file, making them easy to find and modify.

```javascript
// Pattern: Configuration constants first
const GRAMS_PER_OZ = 4.35;
```

**Convention**:
- Use SCREAMING_SNAKE_CASE for constants
- Place all constants before DOM caching
- Comment why the value is what it is (not what it is)

## Semantic HTML Structure
**Location**: `index.html`

Use semantic HTML5 elements (`<form>`, `<label>`, `<main>`, `<footer>`) for better accessibility and SEO.

```html
<!-- Pattern: Semantic elements with proper associations -->
<label for="numBottles">Number of Bottles</label>
<input id="numBottles" name="numBottles" type="number">
```

**Accessibility Features**:
- Labels properly associated with inputs via `for`/`id`
- Placeholder text provides examples
- `required` attribute signals mandatory fields to screen readers

**Convention**:
- Every input must have an associated label
- Use semantic HTML5 elements over `<div>` when available
- IDs match between label `for` and input `id`

## Error-First Validation
**Location**: `script.js:67-96`

Validation checks happen before calculations, with early returns on errors. This prevents invalid calculations and provides clear user feedback.

```javascript
// Pattern: Validate early, return early
if (isNaN(numBottles) || isNaN(ozPerBottle)) {
    showError('Please enter valid numbers for all required fields.');
    return;
}
```

**Convention**:
- Validate all inputs before processing
- Return early on validation failure
- Use `showError()` for user-facing error messages
- Clear previous errors at function start with `hideError()`

## Separation of Concerns
**Location**: File structure - `index.html`, `styles.css`, `script.js`

Structure (HTML), presentation (CSS), and behavior (JavaScript) are kept in separate files with minimal inline styles or scripts.

**Convention**:
- No inline styles in HTML (except for dynamic values if needed)
- No inline scripts in HTML (use external `script.js`)
- CSS classes for all styling (avoid JavaScript style manipulation)
- HTML provides structure and semantics only

## Mobile-First Responsive Design
**Location**: `styles.css:168-192`

Base styles are designed for mobile, with media queries adding complexity for larger screens.

```css
/* Pattern: Mobile-first media queries */
@media (max-width: 600px) {
    .results-grid {
        grid-template-columns: 1fr; /* Single column on mobile */
    }
}
```

**Responsive Features**:
- Fluid typography and spacing
- CSS Grid adapts column count
- Touch-friendly button sizes
- JavaScript scroll behavior for mobile (`script.js:125-127`)

**Convention**:
- Design for 320px width minimum
- Use relative units (rem, em, %) over pixels
- Test at mobile viewport first
