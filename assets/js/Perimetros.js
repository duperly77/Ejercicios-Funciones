function perimetrotriangulo() {
    let LadoA = document.getElementById("LadoA").value;
    let LadoB = document.getElementById("LadoB").value;
    let LadoC = document.getElementById("LadoC").value;
    let perimetro = parseFloat(LadoA) + parseFloat(LadoB) + parseFloat(LadoC);
    alert("El perimetro del triangulo es: " + perimetro);
}


function  perimetroparalelogramo() {
    let lado1 = document.getElementById("lado1").value;
    let lado2 = document.getElementById("lado2").value;
    
    let perimetro2 = 2 * (parseFloat(lado1) + parseFloat(lado2)) ;
    alert("El perimetro del paralelogramo es: " + perimetro2);
}

function perimetrorectangulo() {
    let lado3 = document.getElementById("lado3").value;
    let lado4 = document.getElementById("lado4").value;
    
    let perimetro3 = 2 * (parseFloat(lado4) + parseFloat(lado3)) ;
    alert("El perimetro del rectangulo es: " + perimetro3);
}
function perimetrocuadrado() {
    let ladoA = document.getElementById("ladoA").value;
        
    let perimetro3 = 4 * (parseFloat(ladoA) ) ;
    alert("El perimetro del cuadrado es: " + perimetro3);
}

function perimetrorombo() {
    let ladox = document.getElementById("ladox").value;
        
    let perimetro4 = 4 * (parseFloat(ladox) ) ;
    alert("El perimetro del rombo es: " + perimetro4);
}
function perimetrocometa() {
    let ladoy = document.getElementById("ladoy").value;
    let ladoz = document.getElementById("ladoz").value;
    
    let perimetro5 = 2 * (parseFloat(ladoz) + parseFloat(ladoy)) ;
    alert("El perimetro del cometa es: " + perimetro5);
}
function perimetrotrapecio() {
    let ladoe = document.getElementById("ladoe").value;
    let ladof = document.getElementById("ladof").value;
    let ladog = document.getElementById("ladog").value;
    let ladoh = document.getElementById("ladoh").value;
    let perimetro6 = parseFloat(ladoe) + parseFloat(ladof) + parseFloat(ladog) +  parseFloat(ladoh);
    
    alert("El perimetro del Trapecio es: " + perimetro6);
}
function perimetrocirculo(){
    let radio = parseFloat(document.getElementById("radio").value); 
    if(radio === "")
    alert("Por favor ingrese el radio");
    return
    let operacion = 2* Math.PI * parseFloat(radio);
    alert("El perimetro del circulo es: " + operacion);
}


/**
 * Areas figuras planas
 */
function areatriangulo() {
    let base = document.getElementById("base").value;
    let altura = document.getElementById("altura").value;
    let area = (parseFloat(base) * parseFloat(altura)) / 2;
    alert("El area del triangulo es: " + area);
}

/**
 * Area paralelogramo
 */
function areaparalelogramo() {
    let base1 = document.getElementById("base1").value;
    let altura1 = document.getElementById("altura1").value;
    let area = parseFloat(base1) * parseFloat(altura1);
    alert("El area del paralelogramo es: " + area);
}
/**
 * Area rectangulo
 */
function arearectangulo() {
    let base2 = document.getElementById("base2").value;
    let altura2 = document.getElementById("altura2").value;
    let area = parseFloat(base2) * parseFloat(altura2);
    alert("El area del rectangulo es: " + area);
}
/**
 * Area cuadrado
 */
function areacuadrado() {
    let ladoB = document.getElementById("ladoB").value;
    let area = Math.pow(parseFloat(ladoB), 2);
    alert("El area del cuadrado es: " + area);
}
/**
 * Area rombo
 */
function arearombo() {
    let diagonalmayor = document.getElementById("diagonalmayor").value;
    let diagonalmenor = document.getElementById("diagonalmenor").value;
    let area = (parseFloat(diagonalmayor) * parseFloat(diagonalmenor)) / 2;
    alert("El area del rombo es: " + area);
}
/**
 * Area cometa
 */
function areacometa() {
    let diagonalmayor1 = document.getElementById("diagonalmayor1").value;
    let diagonalmenor1 = document.getElementById("diagonalmenor1").value;
    let area = (parseFloat(diagonalmayor1) * parseFloat(diagonalmenor1)) / 2;
    alert("El area del cometa es: " + area);
}
/**
 * Area trapecio
 */
function areatrapecio() {
    let base_mayor = document.getElementById("base_mayor").value;
    let base_menor = document.getElementById("base_menor").value;
    let altura3 = document.getElementById("altura3").value;
    let area = ((parseFloat(base_mayor) + parseFloat(base_menor)) / 2) * parseFloat(altura3);
    alert("El area del trapecio es: " + area);
}
/**
 * Area circulo
 */
function areacirculo(){
    let radio = parseFloat(document.getElementById("radio").value);
    if(radio === "")
    alert("Por favor ingrese el radio");
    return
    let resultado = Math.PI * Math.pow(radio,2);
    alert("El area del circulo es: " + resultado);
}