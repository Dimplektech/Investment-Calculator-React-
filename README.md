# Investment Calculator(Using React)

A modern, interactive investment calculator built with React and Vite that helps users calculate compound investment returns over time.

## Features

- **Interactive Input Form**: Enter initial investment, annual contributions, expected return rate, and investment duration
- **Real-time Calculations**: Automatic calculation of investment growth using compound interest
- **Detailed Results Table**: View year-by-year breakdown including:
  - Investment value at end of each year
  - Interest earned per year
  - Total cumulative interest
  - Total invested capital
- **Currency Formatting**: All monetary values displayed in USD format
- **Responsive Design**: Clean, modern UI with gradient backgrounds and professional styling

## Project Structure

```
investment-calculator/
├── public/
│   └── investment-calculator-logo.png
├── src/
│   ├── assets/
│   │   ├── investment-calculator-logo.png
│   │   └── components/
│   │       ├── Header.jsx
│   │       ├── Input.jsx
│   │       ├── InputContainer.jsx
│   │       └── InvestmentResult.jsx
│   ├── util/
│   │   └── investment.js
│   ├── App.jsx
│   ├── index.css
│   └── index.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Components

### Header.jsx
Displays the application title and logo.

### InputContainer.jsx
Contains the input form with four fields arranged in a 2x2 grid:
- Initial Investment
- Annual Investment
- Expected Return (%)
- Duration (years)

### Input.jsx
Reusable input component with label and number input field.

### InvestmentResult.jsx
Displays the calculated results in a formatted table showing year-by-year investment growth.

## Utility Functions

### investment.js
- `calculateInvestmentResults()`: Core calculation function that computes compound investment growth
- `formatter`: Currency formatter for displaying monetary values

## Installation

1. Clone the repository:
```bash
git clone <https://github.com/Dimplektech/Investment-Calculator-React-.git>
cd investment-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Enter your investment parameters:
   - **Initial Investment**: The amount you're starting with
   - **Annual Investment**: Additional amount you'll invest each year
   - **Expected Return**: Expected annual return rate (as a percentage)
   - **Duration**: Number of years you plan to invest

2. The results table will automatically update showing:
   - Year-by-year investment value
   - Annual interest earned
   - Cumulative total interest
   - Total capital invested

## Technology Stack

- **React**: Frontend framework for building the user interface
- **Vite**: Build tool and development server
- **CSS**: Custom styling with gradients and responsive design
- **JavaScript**: ES6+ features for modern development

## Development Scripts

- `npm run dev`: Start development server


## Investment Calculation Formula

The calculator uses compound interest formula:
```
Future Value = Present Value × (1 + rate)^time + Annual Payment × [((1 + rate)^time - 1) / rate]
```

Where:
- Present Value = Initial Investment
- Rate = Expected Return / 100
- Time = Duration in years
- Annual Payment = Annual Investment


## Future Enhancements

- Add different compounding frequencies (monthly, quarterly)
- Include inflation adjustment calculations
- Add charts and visualizations
- Export results to PDF or CSV
- Mobile app version
- Different investment scenarios comparison

