
import "./Button.css";

function Button({ label, onClick, type }) {
  return (
    <button
      className={`calculator-button ${type || ""}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}

export default Button;
