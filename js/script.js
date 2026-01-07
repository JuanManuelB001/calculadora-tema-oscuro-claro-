const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const themeToggleBtn = document.querySelector(".theme-toggler");
const calculator = document.querySelector(".calculator");
let isDark = true;
themeToggleBtn.onclick= ()=>{
    calculator.classList.toggle("dark");
    themeToggleBtn.classList.toggle("active");
    isDark = !isDark;
}

// RECORRER TODOS LOS BOTONES
buttons.forEach((item) => {
  item.onclick = () => {
    //VALIDAR QUE SE CLIKEO
    if (item.id === "clear") {
      //BORRAR EL DISPLAY
      display.innerText = "";
    } else if (item.id === "backspace") {
      //BORRAR ULTIMO CARACTER
      let string = display.innerText.toString(); //CONVERTIR A LETRAS
      display.innerText = string.substring(0, string.length - 1); //MOSTRAR DISPLAY -1 ELEMENTO
    } else if (display.innerText != "" && item.id === "equal") {
      // EVALUAR OPERACIONES ARITMETICAS EN STR, REALIZAR OPERACION
      display.innerText = eval(display.innerText);
    } else if (display.innerText === "" && item.id === "equal") {
      display.innerText = "Null";
      setTimeout(() => (display.innerText = ""), 2000);
    } else {
      display.innerText += item.id;
    }
  };
});
