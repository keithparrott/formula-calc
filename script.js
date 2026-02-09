// Constants
const GRAMS_PER_OZ = 4.35;

// DOM Elements
const form = document.getElementById('calculatorForm');
const errorMessage = document.getElementById('errorMessage');
const results = document.getElementById('results');

// Result display elements
const totalOzEl = document.getElementById('totalOz');
const breastMilkAmountEl = document.getElementById('breastMilkAmount');
const formulaOzEl = document.getElementById('formulaOz');
const powderGramsEl = document.getElementById('powderGrams');
const waterOzEl = document.getElementById('waterOz');

// Event Listeners
form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateFormula();
});

// Add real-time validation
document.getElementById('numBottles').addEventListener('input', validatePositiveInteger);
document.getElementById('ozPerBottle').addEventListener('input', validatePositiveDecimal);
document.getElementById('breastMilkOz').addEventListener('input', validateNonNegativeDecimal);

function validatePositiveInteger(e) {
    const value = parseFloat(e.target.value);
    if (value < 1) {
        e.target.value = '';
    }
}

function validatePositiveDecimal(e) {
    const value = parseFloat(e.target.value);
    if (value < 0.1) {
        e.target.value = '';
    }
}

function validateNonNegativeDecimal(e) {
    const value = parseFloat(e.target.value);
    if (value < 0) {
        e.target.value = 0;
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    results.classList.remove('show');
}

function hideError() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
}

function calculateFormula() {
    hideError();

    // Get input values
    const numBottles = parseFloat(document.getElementById('numBottles').value);
    const ozPerBottle = parseFloat(document.getElementById('ozPerBottle').value);
    const breastMilkOz = parseFloat(document.getElementById('breastMilkOz').value) || 0;

    // Validate inputs
    if (isNaN(numBottles) || isNaN(ozPerBottle)) {
        showError('Please enter valid numbers for all required fields.');
        return;
    }

    if (numBottles < 1) {
        showError('Number of bottles must be at least 1.');
        return;
    }

    if (ozPerBottle < 0.1) {
        showError('Ounces per bottle must be at least 0.1.');
        return;
    }

    if (breastMilkOz < 0) {
        showError('Breast milk amount cannot be negative.');
        return;
    }

    // Calculate total liquid needed
    const totalOz = numBottles * ozPerBottle;

    // Check if breast milk exceeds total
    if (breastMilkOz >= totalOz) {
        showError('Breast milk amount meets or exceeds total liquid needed. No formula required.');

        // Still show results but with zero formula
        displayResults(totalOz, breastMilkOz, 0, 0, 0);
        return;
    }

    // Calculate formula portion
    const formulaOz = totalOz - breastMilkOz;

    // Calculate powder needed (in grams)
    const powderGrams = Math.round(formulaOz * GRAMS_PER_OZ);

    // Water needed is approximately equal to formula oz
    const waterOz = formulaOz;

    // Display results
    displayResults(totalOz, breastMilkOz, formulaOz, powderGrams, waterOz);
}

function displayResults(totalOz, breastMilkOz, formulaOz, powderGrams, waterOz) {
    // Format numbers with 1 decimal place for oz, whole numbers for grams
    totalOzEl.textContent = `${totalOz.toFixed(1)} oz`;
    breastMilkAmountEl.textContent = `${breastMilkOz.toFixed(1)} oz`;
    formulaOzEl.textContent = `${formulaOz.toFixed(1)} oz`;
    powderGramsEl.textContent = `${powderGrams} grams`;
    waterOzEl.textContent = `${waterOz.toFixed(1)} oz`;

    // Show results section
    results.classList.add('show');

    // Scroll to results on mobile
    if (window.innerWidth < 600) {
        results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}
