# Baby Formula Calculator

A simple, easy-to-use web calculator that helps parents determine the exact amount of formula powder needed to prepare multiple baby bottles, accounting for any breast milk being added.

## Features

- **Precise Powder Calculation**: Calculates exact grams of formula powder needed
- **Breast Milk Integration**: Accounts for breast milk when preparing bottles
- **Multiple Bottles**: Calculate for batch preparation of several bottles at once
- **Water Measurement**: Shows how much water to add
- **Input Validation**: Ensures safe and accurate calculations
- **Mobile Responsive**: Works on phones, tablets, and desktop computers
- **No Installation Required**: Runs directly in your web browser

## How to Use

### Opening the Calculator
1. Download or clone this repository
2. Open the `index.html` file in any modern web browser (Chrome, Firefox, Safari, Edge)
3. That's it! No installation or setup required.

### Using the Calculator

1. **Number of Bottles**: Enter how many bottles you want to prepare (e.g., 4)
2. **Ounces per Bottle**: Enter how many ounces each bottle should contain (e.g., 6.0)
3. **Ounces of Breast Milk** (optional): Enter the total amount of breast milk you're adding across all bottles (default is 0)
4. Click the green **Calculate** button

### Understanding the Results

The calculator displays:
- **Formula Powder Needed** (primary result): The exact amount in grams to measure out
- **Total Liquid Needed**: The total volume across all bottles
- **Breast Milk**: Amount of breast milk being used
- **Formula Needed**: How many ounces of formula (before mixing)
- **Water Needed**: How much water to add to the powder

## Calculation Methodology

The calculator uses the following formula:

1. **Total liquid** = Number of bottles × Ounces per bottle
2. **Formula portion** = Total liquid - Breast milk
3. **Powder needed** = Formula ounces × 4.35 grams/oz
4. **Water needed** = Formula ounces (approximately equal, as powder displaces minimal volume)

### Standard Ratio
This calculator uses the standard ratio of **4.35 grams of powder per fluid ounce** of prepared formula, which is typical for most major formula brands. However, always verify with your specific formula's instructions, as ratios can vary slightly between brands.

## Examples

### Example 1: Basic Calculation
- Input: 4 bottles, 6 oz/bottle, 0 oz breast milk
- Output: 104 grams powder, 24 oz water

### Example 2: With Breast Milk
- Input: 3 bottles, 5 oz/bottle, 5 oz breast milk
- Output: 44 grams powder, 10 oz water

### Example 3: Decimal Amounts
- Input: 2 bottles, 4.5 oz/bottle, 2.5 oz breast milk
- Output: 28 grams powder, 6.5 oz water

## Input Validation

The calculator includes several safety checks:
- All numeric fields must contain valid numbers
- Number of bottles must be at least 1
- Ounces per bottle must be at least 0.1
- Breast milk cannot be negative
- If breast milk meets or exceeds total liquid needed, a warning is displayed

## Important Safety Notes

⚠️ **Always consult your pediatrician** for feeding recommendations specific to your baby.

⚠️ **Follow your formula brand's instructions** as powder-to-water ratios may vary slightly.

⚠️ This calculator is a **convenience tool** and should not replace professional medical advice.

⚠️ **Proper hygiene** and safe preparation practices are essential when preparing formula.

## Technical Details

- **Pure HTML/CSS/JavaScript**: No frameworks or dependencies
- **Responsive Design**: Works on all screen sizes
- **Modern Browsers**: Compatible with Chrome, Firefox, Safari, Edge (latest versions)
- **No Server Required**: Runs entirely in the browser
- **No Data Collection**: All calculations happen locally on your device

## Files

- `index.html` - Main application structure
- `styles.css` - Visual styling and layout
- `script.js` - Calculator logic and validation
- `README.md` - This documentation

## License

This project is free to use and modify for personal use.

## Support

If you encounter any issues or have suggestions for improvements, please feel free to open an issue or submit a pull request.

---

Made with ❤️ for tired parents everywhere
