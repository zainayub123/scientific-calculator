const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    switch (value) {
      case "AC":
        screen.value = "";
        break;

      case "CE":
        screen.value = screen.value.slice(0, -1);
        break;

      case "=":
        try {
          screen.value = eval(screen.value);
        } catch {
          screen.value = "Error";
        }
        break;

      case "sin":
        screen.value = Math.sin(toRad(screen.value));
        break;

      case "cos":
        screen.value = Math.cos(toRad(screen.value));
        break;

      case "tan":
        screen.value = Math.tan(toRad(screen.value));
        break;

      case "log":
        screen.value = Math.log10(screen.value);
        break;

      case "root":
        screen.value = Math.sqrt(screen.value);
        break;

      case "pi":
        screen.value += Math.PI.toFixed(5);
        break;

      case "x^y":
        screen.value += "**";
        break;

      case "x!":
        screen.value = factorial(Number(screen.value));
        break;

      default:
        screen.value += value;
    }
  });
});


