import { useState } from "react";
// import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("");
  const [first, setFirst] = useState(null);
  const [operator, setOperator] = useState(null);

  function handleNumber(num) {
    setDisplay(display + num);
  }

  function handleOperator(op) {
    setFirst(Number(display));
    setOperator(op);
    setDisplay("");
  }

  function calculate() {
    const second = Number(display);
    let result = 0;

    if (operator === "+") result = first + second;
    if (operator === "-") result = first - second;
    if (operator === "*") result = first * second;
    if (operator === "/") result = first / second;

    setDisplay(result.toString());
    setFirst(null);
    setOperator(null);
  }

  function clearAll() {
    setDisplay("");
    setFirst(null);
    setOperator(null);
  }

  return (
    <div className="calculator">

      <div className="display">
        {display || "0"}
      </div>

      <div className="row">
        <button className="clear" onClick={clearAll}>AC</button>
      </div>

      <div className="row">
        <button className="number" onClick={() => handleNumber("7")}>7</button>
        <button className="number" onClick={() => handleNumber("8")}>8</button>
        <button className="number" onClick={() => handleNumber("9")}>9</button>
        <button className="operator" onClick={() => handleOperator("*")}>*</button>
      </div>

      <div className="row">
        <button className="number" onClick={() => handleNumber("4")}>4</button>
        <button className="number" onClick={() => handleNumber("5")}>5</button>
        <button className="number" onClick={() => handleNumber("6")}>6</button>
        <button className="operator" onClick={() => handleOperator("-")}>-</button>
      </div>

      <div className="row">
        <button className="number" onClick={() => handleNumber("1")}>1</button>
        <button className="number" onClick={() => handleNumber("2")}>2</button>
        <button className="number" onClick={() => handleNumber("3")}>3</button>
        <button className="operator" onClick={() => handleOperator("+")}>+</button>
      </div>

      <div className="row">
        <button className="number" onClick={() => handleNumber("0")}>0</button>
        <button className="operator" onClick={() => handleOperator("/")}>/</button>
        <button className="equal" onClick={calculate}>=</button>
      </div>

    </div>
  );
}

export default Calculator;
