// JAVASCRIPT FINAL EVALUATION

// 1. Obtener el number input con id "numberInput".
// 1. Obtener el text input con id "textInput".
// 2. Obtener los 5 botones.
// 3. Obtener el contenedor "output".
// 4. Asignar evento click a cada botón. Nota: Puedes esperar al final a construir las funciones
// 5. Crear 5 funciones.

let number = document.getElementById("numberInput");
let text = document.getElementById("textInput");
let button = document.getElementById("btn1");
let button2 = document.getElementById("btn2");
let button3 = document.getElementById("btn3");
let button4 = document.getElementById("btn4");
let button5 = document.getElementById("btn5");
let container = document.getElementById("output");
button.onclick(oddNumbers);
button2.onclick(checkLanguage);
button3.onclick(calculateFactorial);
button4.onclick(reverseNumbers);
button5.onclick(showMultiples);

// ----------------------------------------------------
// FUNCTION 1: showOddNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input.
// - Usar un ciclo for desde 1 hasta el número.
// - Mostrar SOLO números impares usando if.
// - Crear un div por cada número.
// - Agregar al contenedor.

function oddNumbers () {

    for (let i = 1; i < number; i++) {
    div.textContent = "";
    let number = number.value;
    let div = document.createElement("div");

    if (number % i === 0) {
    div.textcontent = i; 
        
    }else{
    div.textcontent = i;
    }
     container.appendChild(div);
}

   
    
}

// ----------------------------------------------------
// FUNCTION 2: checkLanguage (IF - ELSE IF)
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el texto del input.

// - Usar if / else if para comparar:
//
//   si el texto es "javascript"
//        mostrar: "Great choice! JavaScript is powerful!"
//
//   de lo contrario si el texto es "python"
//        mostrar: "Nice! Python is very popular!"
//
//   de lo contrario si es "PHP"
//        mostrar: "PHP is strong for backend!"
//
//   else
//        mostrar: "Language not recognized."
//
// - Mostrar el mensaje directo en el contenedor.
function checkLanguage() {
    
textContent = "";
let texto = text.value;

if (texto === "javascript") {
    textContent = "Great choice! Javasccript is powerful!";
    
} else if (texto === "python") {
    textContent = "Nice! Python is very popular";
    
} else if (texto === "PHP"){
    textContent = "PHP is strong for backend";
}else{
    textContent = "Language not recognized";
}

container.appendChild(textContent);
}



// ----------------------------------------------------
// FUNCTION 3: calculateFactorial
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del Number input.

// - Crear i = 1.
// - Crear result = 1.
// - Usar while mientras i <= valor del input.
// - Multiplicar result *= i.
// - Incrementar i en 1.
// - Mostrar resultado final en el contenedor.

function calculateFactorial() {
    container.textContent = "";
    let num = number.value;
    i = 1;
    result = 1;

    while (i <= num) {
        textcontext = result * i;
        i = i + 1;
        container.textContent;
        
    }
    
}

// ----------------------------------------------------
// FUNCTION 4: reverseNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input .

// - Usar un for descendente desde el número hasta 1.
// - Crear div por cada número.
// - Agregar al contenedor.

function reverseNumbers(params) {
    textContent = "";
    num2 = number.value;

    for (let i = 1; i <= num2; i++) {
        let div = document.createElement("div");

        div.textcontent = i;
        i = i - 1;

        container.appendChild(div);
        
    }
    
}


// ----------------------------------------------------
// FUNCTION 5: showMultiples
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el número del input.
// - Usar un ciclo for desde 1 hasta el número ingresado.
// - Mostrar SOLO los múltiplos de 3. Hint: usar IF y operador Modulo .
// - Crear un div por cada número.
// - Agregar el div al contenedor.
function showMultiples() {
    
    textContent = "";
    let num3 = number.value;

    for (let i = 1; i <= num3; i++) {
    let div = document.createElement("div");
    if (num3 % 3 === 0) {
        textContent = i;

        
        
    } else {
        textContent = "";
    }
     container.appendChild(div);
}

}
