import { Link } from 'react-router-dom';
import { ArrowLeft, Delete } from 'lucide-react';
import { useCalculator } from '../hooks/useCalculator';

function IOSCalculator() {
  const {
    displayValue,
    inputDigit,
    inputDot,
    clear,
    backspace,
    inputPercent,
    performOperation,
    operator,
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

  const btnBase = "w-[92px] h-[92px] rounded-full border-none text-[2.7rem] cursor-pointer flex justify-center items-center transition-all duration-200 hover:brightness-[1.2] hover:scale-[0.97] active:brightness-[1.5] active:scale-[0.92]";
  const btnLight = `${btnBase} bg-[#a5a5a5] text-black`;
  const btnDark = `${btnBase} bg-[#333333] text-white`;
  const btnOp = `${btnBase} bg-[#ff9f0a] text-white text-[3.3rem]`;
  const btnOpActive = `${btnBase} bg-white text-[#ff9f0a] text-[3.3rem]`;

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-[#1c1c1e] font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
      <Link to="/" className="absolute top-8 left-8 text-white no-underline flex items-center justify-center w-12 h-12 rounded-full bg-[rgba(255,255,255,0.1)] transition-colors duration-200 hover:bg-[rgba(255,255,255,0.2)]">
        <ArrowLeft size={32} />
      </Link>
      
      <div className="w-[480px] bg-black rounded-[50px] p-[30px] flex flex-col">
        <div className="text-white text-[4.5rem] text-right px-[15px] py-[30px] font-light h-[200px] flex flex-col justify-end overflow-y-auto [&::-webkit-scrollbar]:w-[4px] [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.2)] [&::-webkit-scrollbar-thumb]:rounded-[4px]">
          <div className="w-full whitespace-pre-wrap break-normal break-words leading-[1.1]">
            {formattedDisplay()}
            <span className="inline-block font-thin text-[#60a5fa] animate-blink ml-[2px] align-text-bottom">|</span>
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-[18px]">
          <button className={btnLight} onClick={clear}>
            {displayValue === '0' || displayValue === '' ? 'AC' : 'C'}
          </button>
          <button className={btnLight} onClick={backspace}>
            <Delete size={32} strokeWidth={2} />
          </button>
          <button className={btnLight} onClick={inputPercent}>%</button>
          <button 
            className={operator === '/' ? btnOpActive : btnOp} 
            onClick={() => performOperation('/')}
          >÷</button>
          
          <button className={btnDark} onClick={() => inputDigit(7)}>7</button>
          <button className={btnDark} onClick={() => inputDigit(8)}>8</button>
          <button className={btnDark} onClick={() => inputDigit(9)}>9</button>
          <button 
            className={operator === '*' ? btnOpActive : btnOp} 
            onClick={() => performOperation('*')}
          >×</button>
          
          <button className={btnDark} onClick={() => inputDigit(4)}>4</button>
          <button className={btnDark} onClick={() => inputDigit(5)}>5</button>
          <button className={btnDark} onClick={() => inputDigit(6)}>6</button>
          <button 
            className={operator === '-' ? btnOpActive : btnOp} 
            onClick={() => performOperation('-')}
          >−</button>
          
          <button className={btnDark} onClick={() => inputDigit(1)}>1</button>
          <button className={btnDark} onClick={() => inputDigit(2)}>2</button>
          <button className={btnDark} onClick={() => inputDigit(3)}>3</button>
          <button 
            className={operator === '+' ? btnOpActive : btnOp} 
            onClick={() => performOperation('+')}
          >+</button>
          
          <button className={`${btnDark} col-span-2 w-full rounded-[46px] justify-start pl-[36px]`} onClick={() => inputDigit(0)}>0</button>
          <button className={btnDark} onClick={inputDot}>.</button>
          <button className={btnOp} onClick={() => performOperation('=')}>=</button>
        </div>
      </div>
    </div>
  );
}

export default IOSCalculator;
