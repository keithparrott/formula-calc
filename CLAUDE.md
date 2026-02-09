# Baby Formula Calculator

## Project Overview
A lightweight single-page web application that calculates precise formula powder measurements for preparing baby bottles. Designed for parents to batch-prepare bottles with optional breast milk integration.

**Purpose**: Eliminate guesswork in formula preparation by calculating exact powder grams needed based on number of bottles, ounces per bottle, and breast milk contribution.

## Tech Stack
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **No frameworks, no build process, no dependencies**
- **Deployment**: Static files - open `index.html` in any modern browser

## File Structure
```
/
├── index.html       # Main application structure and form UI
├── styles.css       # Responsive styling with gradient theme
├── script.js        # Calculator logic and validation
└── README.md        # End-user documentation
```

## Core Files

### index.html
- Semantic HTML5 form with three inputs (bottles, oz/bottle, breast milk)
- Results section with primary display for powder grams
- ID-based element targeting for JavaScript manipulation
- See: `index.html:17-60` for form structure, `index.html:62-91` for results layout

### script.js
- Constants defined at top: `script.js:2`
- DOM elements cached on load: `script.js:4-14`
- Event listeners: `script.js:17-25`
- Core calculation logic: `script.js:59-111`
- Formula: `powder_grams = formula_oz × 4.35` (see `script.js:104`)

### styles.css
- Mobile-first responsive design
- CSS Grid for results layout
- Class-based show/hide patterns (`.show` class)
- Gradient theme with green CTA button

## How to Run
**No build or installation required**

```bash
# Open directly in browser
open index.html

# Or use a simple HTTP server if needed
python -m http.server 8000
# Then visit http://localhost:8000
```

## Key Calculations
Located in `script.js:59-111`:
1. Total liquid = bottles × oz_per_bottle
2. Formula portion = total_liquid - breast_milk
3. Powder needed = formula_oz × 4.35 grams/oz
4. Water needed ≈ formula_oz

## Validation Rules
- Number of bottles: integer ≥ 1
- Ounces per bottle: decimal ≥ 0.1
- Breast milk: decimal ≥ 0
- Breast milk cannot exceed total liquid needed
- See: `script.js:27-46` for real-time validation, `script.js:67-96` for calculation validation

## UI State Management
- Error display: `script.js:48-56`
- Results visibility: `script.js:122` (adds `.show` class)
- Mobile scroll behavior: `script.js:125-127`

## Testing
Manual testing checklist in `README.md` verification section:
- Basic calculation: 4 bottles × 6 oz = 104g powder
- With breast milk: 3 bottles × 5 oz - 5 oz breast milk = 44g powder
- Edge cases: zero formula needed, decimal inputs, validation errors

## Additional Documentation
For detailed patterns and conventions:
- `.claude/docs/architectural_patterns.md` - DOM caching, event-driven validation, class-based state management

## Making Changes

### Adding New Input Fields
1. Add input element to `index.html` form (follow existing pattern at `index.html:18-55`)
2. Cache DOM element at top of `script.js` (pattern: `script.js:4-14`)
3. Add validation function if needed (pattern: `script.js:27-46`)
4. Update `calculateFormula()` to include new input (see `script.js:63-65`)

### Modifying Calculation Logic
- Constants: `script.js:2`
- Main calculation: `script.js:88-107`
- Display formatting: `script.js:113-128`

### Styling Changes
- Global styles and theme: `styles.css:1-40`
- Form inputs: `styles.css:42-74`
- Results display: `styles.css:96-166`
- Mobile responsive: `styles.css:168-192`

## Browser Compatibility
Requires modern browser with support for:
- ES6 (const, arrow functions, template literals)
- CSS Grid
- HTML5 form validation
- Tested: Chrome, Firefox, Safari, Edge (latest versions)
