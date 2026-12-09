
function calculate(firstNumber, secondNumber, operator) {
  const first = Number(firstNumber);
  const second = Number(secondNumber);

  let result;

  switch (operator) {
    case "+":
      result = first + second;
      break;

    case "−":
      result = first - second;
      break;

    case "×":
      result = first * second;
      break;

    case "÷":
      if (second === 0) {
        return "Cannot divide by 0";
      }
      result = first / second;
      break;

    default:
      return "Error";
  }

  if (!Number.isFinite(result)) {
    return "Error";
  }

  return Number(result.toFixed(10));
}

export default calculate;
