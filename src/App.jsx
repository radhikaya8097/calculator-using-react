
import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import calculate from "./utils/calculator";
import "./App.css";

function App() {
  const [value, setValue] = useState("0");
  const [history, setHistory] = useState("");
  const [firstValue, setFirstValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);
  const [overwrite, setOverwrite] = useState(false);

  function handleButtonClick(button) {
    if (value === "Cannot divide by 0" || value === "Error") {
      if (button !== "C") {
        return;
      }
    }

    if (button === "C") {
      setValue("0");
      setHistory("");
      setFirstValue(null);
      setOperator(null);
      setWaitingForNumber(false);
      setOverwrite(false);
      return;
    }

    if (button === "DEL") {
      if (overwrite) {
        setValue("0");
        setHistory("");
        setOverwrite(false);
        return;
      }

      if (waitingForNumber) {
        setValue("0");
        setWaitingForNumber(false);
        return;
      }

      setValue((previous) =>
        previous.length > 1 ? previous.slice(0, -1) : "0"
      );
      return;
    }

    if (button === ".") {
      if (overwrite || waitingForNumber) {
        setValue("0.");
        setOverwrite(false);
        setWaitingForNumber(false);
      } else if (!value.includes(".")) {
        setValue(value + ".");
      }
      return;
    }

    if (["+", "−", "×", "÷"].includes(button)) {
      if (operator && !waitingForNumber && !overwrite) {
        const result = calculate(firstValue, value, operator);

        if (typeof result === "string") {
          setValue(result);
          return;
        }

        setFirstValue(result);
        setValue(String(result));
        setHistory(`${result} ${button}`);
      } else {
        setFirstValue(Number(value));
        setHistory(`${value} ${button}`);
      }

      setOperator(button);
      setWaitingForNumber(true);
      setOverwrite(false);
      return;
    }

    if (button === "=") {
      if (operator === null || firstValue === null) {
        return;
      }

      const result = calculate(firstValue, value, operator);

      setHistory(`${firstValue} ${operator} ${value} =`);
      setValue(String(result));
      setFirstValue(null);
      setOperator(null);
      setWaitingForNumber(false);
      setOverwrite(true);
      return;
    }

    if (button === "%") {
      if (overwrite) {
        setOverwrite(false);
      }

      setValue(String(Number(value) / 100));
      return;
    }

    if (/^\d+$/.test(button)) {
      if (overwrite || waitingForNumber || value === "0") {
        setValue(button);
        setOverwrite(false);
        setWaitingForNumber(false);
      } else {
        setValue(value + button);
      }
    }
  }

  return (
    <div className="app-container">
      <div className="calculator-card">
        <h1>Calculator</h1>

        <Display history={history} value={value} />

        <Keypad onButtonClick={handleButtonClick} />
      </div>
    </div>
  );
}

export default App;
