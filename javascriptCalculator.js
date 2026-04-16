/**
  Simple Calculator with History Tracking
  Adheres to best practices
  descriptive naming, and modular design.
 */

const calculator = {
  // 1. Use an empty array to store the history
  history: [],

  /**
    Core logic to add a calculation to the history log.
    Ensures all calculation objects have a consistent structure.
   */
  addToHistory(num1, num2, operator, result) {
    const record = {
      operands: [num1, num2],
      operator: operator,
      result: result
    };
    this.history.push(record);
  },

  // 2. Simple Operations Functions
  add(a, b) {
    const result = a + b;
    this.addToHistory(a, b, '+', result);
    return result;
  },

  subtract(a, b) {
    const result = a - b;
    this.addToHistory(a, b, '-', result);
    return result;
  },

  multiply(a, b) {
    const result = a * b;
    this.addToHistory(a, b, '*', result);
    return result;
  },

  divide(a, b) {
    // Check for division by zero to ensure accuracy
    if (b === 0) {
      return "Error: Cannot divide by zero.";
    }
    const result = a / b;
    this.addToHistory(a, b, '/', result);
    return result;
  },

  /**
    3. Display History Function
   Informs user if history is empty or prints the log.
   */
  displayHistory() {
    console.log("\n Calculation History");
    
    if (this.history.length === 0) {
      console.log("No stored calculations found.");
    } else {
      this.history.forEach((entry, index) => {
        const [value1, value2] = entry.operands;
        console.log(`[${index + 1}] ${value1} ${entry.operator} ${value2} = ${entry.result}`);
      });
    }
    
    console.log("\n");
  }
};

// Execution & Testing

// Perform various operations
// Calling the function
calculator.add(15, 10);      // 15 + 10 = 25
calculator.subtract(50, 25); // 50 - 25 = 25
calculator.multiply(6, 7);   // 6 * 7 = 42
calculator.divide(100, 4);   // 100 / 4 = 25

// Displaying the result history
calculator.displayHistory();