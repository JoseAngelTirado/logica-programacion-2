//Declaracion de variables
const valorK = 273.15;
const btn = document.getElementById("btn");
const resultadoKelvin = document.getElementById("resultadosKelvin");
const resultadoFahrenheit = document.getElementById("resultadosFahrenheit");

//Obtenemos la temperatura y la convetimos a Float
const tempInput =()=> parseFloat(document.getElementById("tempInput").value);

//Funcion para convertir la temperatura a Kelvin
const convertKelvin =(temp) => temp + 273.15;

//Funcion para convertir a Fahrenheit
const convertFahrenheit =(temp)=> (temp * 1.8) + 32

btn.addEventListener("click", () => {
    const temp = tempInput();

    if(isNaN(temp)){
        alert("Ingresa un número valido")
    }

    const tempKelvin = convertKelvin(temp);
    const tempFahrenheit = convertFahrenheit(temp);

    //mostramos en Dom
    resultadoKelvin.textContent= `${tempKelvin} grados Kelvin`;
    resultadoFahrenheit.textContent= `${tempFahrenheit} grados Fahrenheit `;
});