import { Link } from 'react-router-dom';
import { ArrowLeft, Delete } from 'lucide-react';
import { useCalculator } from '../hooks/useCalculator';

function AndroidCalculator() {
  const {
    displayValue,
    inputDigit,
    inputDot,
    clear,
    backspace,
    inputPercent,
    performOperation,
  } = useCalculator();

  const formattedDisplay = () => {
    if (!/[+\-*/]/.test(displayValue) && displayValue.length > 12) {
      const num = parseFloat(displayValue);
      if (!isNaN(num)) {
        return num.toExponential(5);
      }
    }
    return displayValue.replace(/([+\-*/])/g, '$1\u200B');
  };

  const btnBase = "h-[96px] border-none rounded-[36px] text-[2.2rem] font-normal cursor-pointer flex justify-center items-center transition-all duration-100 relative overflow-hidden active:scale-95 after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:w-full after:h-full after:bg-[rgba(255,255,255,0.2)] after:rounded-full after:-translate-x-1/2 after:-translate-y-1/2 after:scale-0 after:opacity-0 after:transition-all after:duration-300 active:after:scale-[2] active:after:opacity-100 active:after:duration-0";
  
  const btnNum = `${btnBase} bg-[#2b2d30] text-[#e8eaed] hover:bg-[#3b3e43]`;
  const btnAction = `${btnBase} bg-[#202124] text-[#8ab4f8] hover:bg-[#303134]`;
  const btnOp = `${btnBase} bg-[#202124] text-[#8ab4f8] text-[2.7rem] hover:bg-[#303134]`;
  const btnEq = `${btnBase} bg-[#8ab4f8] text-[#202124] text-[2.7rem] font-medium hover:bg-[#a4c6f9]`;

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-[#f1f3f4] dark:bg-[#202124] font-['Roboto',sans-serif]">
      <Link to="/" className="absolute top-8 left-8 text-[#202124] dark:text-[#e8eaed] no-underline flex items-center justify-center w-12 h-12 rounded-full bg-[rgba(0,0,0,0.05)] dark:bg-[rgba(255,255,255,0.1)] transition-colors duration-200 hover:bg-[rgba(0,0,0,0.1)] dark:hover:bg-[rgba(255,255,255,0.15)]">
        <ArrowLeft size={24} />
      </Link>
      
      <div className="w-[500px] bg-[#1a1b1d] rounded-[48px] p-[36px] flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
        <div className="flex flex-col items-end justify-end h-[220px] px-[12px] py-[24px] mb-[16px] overflow-y-auto [&::-webkit-scrollbar]:w-[4px] [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.2)] [&::-webkit-scrollbar-thumb]:rounded-[4px]">
          <div className="text-[#8ab4f8] text-[2rem] min-h-[24px] mb-[8px]"></div>
          <div className="text-[#e8eaed] text-[4rem] font-normal whitespace-pre-wrap break-normal break-words leading-[1.1] text-right w-full">
            {formattedDisplay()}
            <span className="inline-block font-thin text-[#60a5fa] animate-blink ml-[2px] align-text-bottom">|</span>
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-[18px]">
          <button className={btnAction} onClick={clear}>
            {displayValue === '0' || displayValue === '' ? 'AC' : 'C'}
          </button>
          <button className={btnAction} onClick={backspace}>
            <Delete size={32} strokeWidth={2} />
          </button>
          <button className={btnAction} onClick={inputPercent}>%</button>
          <button className={btnOp} onClick={() => performOperation('/')}>÷</button>
          
          <button className={btnNum} onClick={() => inputDigit(7)}>7</button>
          <button className={btnNum} onClick={() => inputDigit(8)}>8</button>
          <button className={btnNum} onClick={() => inputDigit(9)}>9</button>
          <button className={btnOp} onClick={() => performOperation('*')}>×</button>
          
          <button className={btnNum} onClick={() => inputDigit(4)}>4</button>
          <button className={btnNum} onClick={() => inputDigit(5)}>5</button>
          <button className={btnNum} onClick={() => inputDigit(6)}>6</button>
          <button className={btnOp} onClick={() => performOperation('-')}>−</button>
          
          <button className={btnNum} onClick={() => inputDigit(1)}>1</button>
          <button className={btnNum} onClick={() => inputDigit(2)}>2</button>
          <button className={btnNum} onClick={() => inputDigit(3)}>3</button>
          <button className={btnOp} onClick={() => performOperation('+')}>+</button>
          
          <button className={`${btnNum} col-span-2`} onClick={() => inputDigit(0)}>0</button>
          <button className={btnNum} onClick={inputDot}>.</button>
          <button className={btnEq} onClick={() => performOperation('=')}>=</button>
        </div>
      </div>
    </div>
  );
}

export default AndroidCalculator;
