import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

type Op = '+' | '-' | '*' | '/';

interface CalcState {
  display: string;
  prev: number | null;
  op: Op | null;
  waitingForOperand: boolean;
}

const INITIAL: CalcState = {
  display: '0',
  prev: null,
  op: null,
  waitingForOperand: false,
};

function compute(a: number, b: number, op: Op): number {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : NaN;
  }
}

export default function Calculator() {
  const [state, setState] = useState<CalcState>(INITIAL);
  const { email, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/signin');
  }

  function pressDigit(digit: string) {
    setState(s => {
      if (s.waitingForOperand) {
        return { ...s, display: digit, waitingForOperand: false };
      }
      const display = s.display === '0' ? digit : s.display + digit;
      return { ...s, display };
    });
  }

  function pressDot() {
    setState(s => {
      if (s.waitingForOperand) {
        return { ...s, display: '0.', waitingForOperand: false };
      }
      if (s.display.includes('.')) return s;
      return { ...s, display: s.display + '.' };
    });
  }

  function pressOp(op: Op) {
    setState(s => {
      const current = parseFloat(s.display);
      if (s.op && !s.waitingForOperand) {
        const result = compute(s.prev!, current, s.op);
        return { display: String(result), prev: result, op, waitingForOperand: true };
      }
      return { ...s, prev: current, op, waitingForOperand: true };
    });
  }

  function pressEquals() {
    setState(s => {
      if (s.op === null || s.prev === null) return s;
      const current = parseFloat(s.display);
      const result = compute(s.prev, current, s.op);
      return { display: String(result), prev: null, op: null, waitingForOperand: false };
    });
  }

  function pressClear() {
    setState(INITIAL);
  }

  function pressToggleSign() {
    setState(s => ({ ...s, display: String(parseFloat(s.display) * -1) }));
  }

  function pressPercent() {
    setState(s => ({ ...s, display: String(parseFloat(s.display) / 100) }));
  }

  const displayValue = isNaN(parseFloat(state.display)) ? 'Error' : state.display;

  return (
    <div className="calc-page">
      <header className="calc-header">
        <span className="user-email">{email}</span>
        <button className="logout-btn" onClick={handleLogout}>Log Out</button>
      </header>

      <div className="calculator">
        <div className="calc-display">{displayValue}</div>
        <div className="calc-grid">
          <button className="btn-fn" onClick={pressClear}>AC</button>
          <button className="btn-fn" onClick={pressToggleSign}>+/−</button>
          <button className="btn-fn" onClick={pressPercent}>%</button>
          <button className="btn-op" onClick={() => pressOp('/')}>÷</button>

          {['7','8','9'].map(d => (
            <button key={d} className="btn-num" onClick={() => pressDigit(d)}>{d}</button>
          ))}
          <button className="btn-op" onClick={() => pressOp('*')}>×</button>

          {['4','5','6'].map(d => (
            <button key={d} className="btn-num" onClick={() => pressDigit(d)}>{d}</button>
          ))}
          <button className="btn-op" onClick={() => pressOp('-')}>−</button>

          {['1','2','3'].map(d => (
            <button key={d} className="btn-num" onClick={() => pressDigit(d)}>{d}</button>
          ))}
          <button className="btn-op" onClick={() => pressOp('+')}>+</button>

          <button className="btn-num btn-zero" onClick={() => pressDigit('0')}>0</button>
          <button className="btn-num" onClick={pressDot}>.</button>
          <button className="btn-op btn-equals" onClick={pressEquals}>=</button>
        </div>
      </div>
    </div>
  );
}
