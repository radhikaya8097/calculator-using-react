
import Button from "./Button";
import "./Keypad.css";

function Keypad({ onButtonClick }) {
  const buttons = [
    ["C", "DEL", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "−"],
    ["1", "2", "3", "+"],
    ["00", "0", ".", "="]
  ];

  return (
    <div className="keypad">
      {buttons.flat().map((item) => {
        let type = "";

        if (item === "C") {
          type = "clear";
        } else if (item === "=") {
          type = "equal";
        } else if (["%", "÷", "×", "−", "+"].includes(item)) {
          type = "operator";
        }

        return (
          <Button
            key={item}
            label={item}
            type={type}
            onClick={onButtonClick}
          />
        );
      })}
    </div>
  );
}

export default Keypad;
