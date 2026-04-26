import { useState } from 'react';

export function useCalculator() {
  const [displayValue, setDisplayValue] = useState('');
  const [evaluated, setEvaluated] = useState(false);

  const inputDigit = (digit) => {
    if (evaluated) {
      setDisplayValue(String(digit));
      setEvaluated(false);
    } else {
      setDisplayValue((prev) => prev + digit);
    }
  };

  const inputDot = () => {
    if (evaluated) {
      setDisplayValue('0.');
      setEvaluated(false);
    } else {
      const parts = displayValue.split(/[\+\-\*\/]/);
      const lastPart = parts[parts.length - 1];
      if (!lastPart.includes('.')) {
        setDisplayValue((prev) => prev ? prev + '.' : '0.');
      }
    }
  };

  const clear = () => {
    setDisplayValue('');
    setEvaluated(false);
  };

  const backspace = () => {
    if (evaluated) {
      setDisplayValue('');
      setEvaluated(false);
    } else {
      setDisplayValue((prev) => prev ? prev.slice(0, -1) : '');
    }
  };

  const inputPercent = () => {
    if (displayValue) {
      try {
        let result = new Function('return ' + displayValue)();
        setDisplayValue(String(result / 100));
        setEvaluated(true);
      } catch (e) {
        setDisplayValue('Error');
        setEvaluated(true);
      }
    }
  };

  const performOperation = (operator) => {
    if (operator === '=') {
      try {
        if (!displayValue) return;
        let result = new Function('return ' + displayValue)();
        // Fix floating point issues by rounding
        result = Math.round(result * 1e10) / 1e10;
        setDisplayValue(String(result));
        setEvaluated(true);
      } catch (e) {
        setDisplayValue('Error');
        setEvaluated(true);
      }
    } else {
      if (evaluated) {
        setEvaluated(false);
      }
      const lastChar = displayValue.slice(-1);
      if (['+', '-', '*', '/'].includes(lastChar)) {
        setDisplayValue((prev) => prev.slice(0, -1) + operator);
      } else {
        setDisplayValue((prev) => prev ? prev + operator : '0' + operator);
      }
    }
  };

  const lastChar = displayValue.slice(-1);
  const currentOperator = ['+', '-', '*', '/'].includes(lastChar) ? lastChar : null;

  return {
    displayValue: displayValue || '0',
    inputDigit,
    inputDot,
    clear,
    backspace,
    inputPercent,
    performOperation,
    operator: currentOperator,
  };
}
