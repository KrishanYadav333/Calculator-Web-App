class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.modeSelector = document.getElementById('modeSelector');
        this.buttonGrid = document.getElementById('buttonGrid');
        this.scientificButtons = document.getElementById('scientificButtons');
        this.basicButtons = document.getElementById('basicButtons');
        
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.shouldResetDisplay = false;
        this.memory = 0;
        this.isScientificMode = false;
        
        this.init();
    }
    
    init() {
        this.attachEventListeners();
        this.updateDisplay();
    }
    
    attachEventListeners() {
        // Calculator icon click to show mode selector
        document.querySelector('.calculator-icon').addEventListener('click', () => {
            this.toggleModeSelector();
        });
        
        // Button clicks
        this.buttonGrid.addEventListener('click', (e) => {
            if (e.target.matches('.btn')) {
                this.handleButtonClick(e.target);
            }
        });
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
        
        // Mode selector clicks
        this.modeSelector.addEventListener('click', (e) => {
            if (e.target.closest('.mode-option')) {
                this.handleModeChange(e.target.closest('.mode-option'));
            }
        });
        
        // Click outside to close mode selector
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.mode-selector') && !e.target.closest('.calculator-icon')) {
                this.modeSelector.classList.remove('show');
            }
        });
    }
    
    toggleModeSelector() {
        this.modeSelector.classList.toggle('show');
    }
    
    handleModeChange(option) {
        // Remove active class from all options
        document.querySelectorAll('.mode-option').forEach(opt => {
            opt.classList.remove('active');
        });
        
        // Add active class to clicked option
        option.classList.add('active');
        
        // Hide mode selector
        this.modeSelector.classList.remove('show');
        
        // Handle mode switching logic here
        const mode = option.dataset.mode;
        this.switchMode(mode);
    }
    
    switchMode(mode) {
        if (mode === 'scientific') {
            this.isScientificMode = true;
            this.scientificButtons.classList.add('show');
            document.querySelector('.calculator').classList.add('scientific-mode');
        } else {
            this.isScientificMode = false;
            this.scientificButtons.classList.remove('show');
            document.querySelector('.calculator').classList.remove('scientific-mode');
        }
        console.log(`Switched to ${mode} mode`);
    }
    
    handleButtonClick(button) {
        const action = button.dataset.action;
        const number = button.dataset.number;
        
        if (number !== undefined) {
            this.inputNumber(number);
        } else if (action) {
            this.performAction(action);
        }
        
        this.updateDisplay();
    }
    
    handleKeyPress(e) {
        const key = e.key;
        
        if (key >= '0' && key <= '9') {
            this.inputNumber(key);
        } else if (key === '.') {
            this.performAction('decimal');
        } else if (key === '+') {
            this.performAction('add');
        } else if (key === '-') {
            this.performAction('subtract');
        } else if (key === '*') {
            this.performAction('multiply');
        } else if (key === '/') {
            e.preventDefault();
            this.performAction('divide');
        } else if (key === '=' || key === 'Enter') {
            this.performAction('equals');
        } else if (key === 'Escape' || key === 'c' || key === 'C') {
            this.performAction('clear');
        } else if (key === '%') {
            this.performAction('percent');
        }
        
        this.updateDisplay();
    }
    
    inputNumber(num) {
        if (this.waitingForOperand || this.shouldResetDisplay) {
            this.currentInput = num;
            this.waitingForOperand = false;
            this.shouldResetDisplay = false;
        } else {
            this.currentInput = this.currentInput === '0' ? num : this.currentInput + num;
        }
    }
    
    performAction(action) {
        const current = parseFloat(this.currentInput);
        
        switch (action) {
            case 'clear':
                this.clear();
                break;
                
            case 'toggle-sign':
                this.currentInput = (current * -1).toString();
                break;
                
            case 'percent':
                this.currentInput = (current / 100).toString();
                break;
                
            case 'decimal':
                if (this.currentInput.indexOf('.') === -1) {
                    this.currentInput += '.';
                }
                break;
                
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                this.handleOperator(action);
                break;
                
            case 'equals':
                this.calculate();
                break;
                
            // Scientific functions
            case 'sin':
                this.currentInput = Math.sin(current).toString();
                break;
            case 'cos':
                this.currentInput = Math.cos(current).toString();
                break;
            case 'tan':
                this.currentInput = Math.tan(current).toString();
                break;
            case 'sinh':
                this.currentInput = Math.sinh(current).toString();
                break;
            case 'cosh':
                this.currentInput = Math.cosh(current).toString();
                break;
            case 'tanh':
                this.currentInput = Math.tanh(current).toString();
                break;
            case 'ln':
                this.currentInput = Math.log(current).toString();
                break;
            case 'log10':
                this.currentInput = Math.log10(current).toString();
                break;
            case 'x-squared':
                this.currentInput = Math.pow(current, 2).toString();
                break;
            case 'x-cubed':
                this.currentInput = Math.pow(current, 3).toString();
                break;
            case 'sqrt-2':
                this.currentInput = Math.sqrt(current).toString();
                break;
            case 'sqrt-3':
                this.currentInput = Math.cbrt(current).toString();
                break;
            case 'one-over-x':
                this.currentInput = (1 / current).toString();
                break;
            case 'factorial':
                this.currentInput = this.factorial(Math.floor(current)).toString();
                break;
            case 'e-power-x':
                this.currentInput = Math.exp(current).toString();
                break;
            case '10-power-x':
                this.currentInput = Math.pow(10, current).toString();
                break;
            case 'pi':
                this.currentInput = Math.PI.toString();
                break;
            case 'e':
                this.currentInput = Math.E.toString();
                break;
            case 'rand':
                this.currentInput = Math.random().toString();
                break;
            case 'mc':
                this.memory = 0;
                break;
            case 'mr':
                this.currentInput = this.memory.toString();
                break;
            case 'm-plus':
                this.memory += current;
                break;
            case 'm-minus':
                this.memory -= current;
                break;
        }
    }
    
    factorial(n) {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    handleOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);
        
        if (this.previousInput === '') {
            this.previousInput = inputValue;
        } else if (this.operator) {
            const currentValue = this.previousInput || 0;
            const newValue = this.performCalculation(currentValue, inputValue, this.operator);
            
            this.currentInput = String(newValue);
            this.previousInput = newValue;
        }
        
        this.waitingForOperand = true;
        this.operator = nextOperator;
        
        // Update operator button states
        this.updateOperatorButtons(nextOperator);
    }
    
    calculate() {
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        
        if (this.operator && !this.waitingForOperand) {
            const newValue = this.performCalculation(prev, current, this.operator);
            this.currentInput = String(newValue);
            this.previousInput = '';
            this.operator = '';
            this.waitingForOperand = true;
            this.shouldResetDisplay = true;
        }
        
        // Clear operator button states
        this.updateOperatorButtons('');
    }
    
    performCalculation(firstOperand, secondOperand, operator) {
        switch (operator) {
            case 'add':
                return firstOperand + secondOperand;
            case 'subtract':
                return firstOperand - secondOperand;
            case 'multiply':
                return firstOperand * secondOperand;
            case 'divide':
                return secondOperand !== 0 ? firstOperand / secondOperand : 0;
            default:
                return secondOperand;
        }
    }
    
    clear() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.shouldResetDisplay = false;
        this.updateOperatorButtons('');
    }
    
    updateOperatorButtons(activeOperator) {
        document.querySelectorAll('.btn.operator').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.action === activeOperator) {
                btn.classList.add('active');
            }
        });
    }
    
    updateDisplay() {
        let displayValue = this.currentInput;
        
        // Format large numbers
        if (displayValue.length > 9) {
            const num = parseFloat(displayValue);
            if (num > 999999999 || num < -999999999) {
                displayValue = num.toExponential(2);
            }
        }
        
        // Add commas for thousands
        if (!displayValue.includes('.') && !displayValue.includes('e')) {
            const num = parseInt(displayValue);
            if (!isNaN(num) && Math.abs(num) >= 1000) {
                displayValue = num.toLocaleString();
            }
        }
        
        this.display.textContent = displayValue;
        
        // Adjust font size based on length
        const length = displayValue.length;
        if (length > 6) {
            this.display.style.fontSize = '60px';
        } else if (length > 8) {
            this.display.style.fontSize = '50px';
        } else {
            this.display.style.fontSize = '80px';
        }
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});