var gl;
function iniciarGL(canvas) {
    try {
        gl = canvas.getContext("webgl");
        gl.puertoVistaAncho = canvas.width;
        gl.puertoVistaAlto = canvas.height;
    } catch (e) { }
    if (!gl) {
        alert("No puede iniciarse webGL en este navegador");
    }
}
function conseguirShader(gl, id) {
    var shaderScript = document.getElementById(id);
    if (!shaderScript) {
        return null;
    }
    var str = "";
    var k = shaderScript.firstChild;
    while (k) {
        if (k.nodeType == 3)
            str += k.textContent;
        k = k.nextSibling;
    }
    var shader;
    if (shaderScript.type == "x-shader/x-fragment") {
        shader = gl.createShader(gl.FRAGMENT_SHADER);
    } else if (shaderScript.type == "x-shader/x-vertex") {
        shader = gl.createShader(gl.VERTEX_SHADER);
    } else { return null; }
    gl.shaderSource(shader, str);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        alert(gl.getShaderInfoLog(shader));
        return null;
    }
    return shader;
}
var programaShader;
function iniciarShaders() {
    var fragmentoShader = conseguirShader(gl, "shader-fs");
    var verticeShader = conseguirShader(gl, "shader-vs");
    programaShader = gl.createProgram();
    gl.attachShader(programaShader, verticeShader);
    gl.attachShader(programaShader, fragmentoShader);
    gl.linkProgram(programaShader);
    if (!gl.getProgramParameter(programaShader, gl.LINK_STATUS)) {
        alert("No pueden iniciarse los shaders");
    }
    gl.useProgram(programaShader);
    programaShader.atribPosVertice = gl.getAttribLocation(programaShader, "aPosVertice");
    gl.enableVertexAttribArray(programaShader.atribPosVertice);
    //... Definimos Shaders para el color
    programaShader.vertColorAtributo = gl.getAttribLocation(programaShader, "aVerticeColor");
    gl.enableVertexAttribArray(programaShader.vertColorAtributo);
    ///... Fin de Shaders para el color
    programaShader.pMatrizUniforme = gl.getUniformLocation(programaShader, "uPMatriz");
    programaShader.mvMatrizUniforme = gl.getUniformLocation(programaShader, "umvMatriz");
}
function puntosPoligono(pPuntos, pVertice) {
    var pol = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pol);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pPuntos), gl.STATIC_DRAW);
    pol.itemTam = 3;
    pol.numItems = pVertice;
    return pol;
}
function colorPoligono(pColor, pVertice) {
    var polC = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, polC);
    color = [];
    for (var i = 0; i < pVertice; i++) {
        color = color.concat(pColor);
    }
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(color), gl.STATIC_DRAW);
    polC.itemTam = 4;
    polC.numItems = pVertice;
    return polC;
}
var cua1, cua1C;
var cuadradoT3, cuadradoT3Color;
var cuadradoT4, cuadradoT4Color;
var cuadrado2, cuadrado2Color;
var cuadrado7, cuadrado7Color;
var cuadrado3, cuadrado3Color;
var cuadrado4, cuadrado4Color;
var cuadrado5, cuadrado5Color;
var cuadrado6, cuadrado6Color;
var cuadrado11, cuadrado11Color;
var cuadrado12, cuadrado12Color;
var cuadrado13, cuadrado13Color;
var cuadrado14, cuadrado14Color;
var cuadrado8, cuadrado8Color;
var cuadrado9, cuadrado9Color;
var cuadrado10, cuadrado10Color;

var cuadrado4Abierto, cuadrado4AbiertoColor;
var cuadrado6Abierto, cuadrado6AbiertoColor;
var cuadrado7Horizontal, cuadrado7HorizontalColor;

function iniciarBuffers() {
    //... puntos del cuadrado
    cua1 = puntosPoligono([
        0.0, 11.0, 0.0,
        -3.0, 11.0, 0.0,
        0.0, 10.0, 0.0,
        -3.0, 10.0, 0.0,
        -5.0, 10.0, 0.0,
        -3.0, 9.0, 0.0,
        -5.0, 9.0, 0.0,
        -7.0, 9.0, 0.0,
        -5.0, 8.0, 0.0,
        -7.0, 8.0, 0.0,
        -8.0, 8.0, 0.0,
        -7.0, 7.0, 0.0,
        -8.0, 7.0, 0.0,
        -9.0, 7.0, 0.0,
        -8.0, 6.0, 0.0,
        -9.0, 6.0, 0.0,
        -10.0, 6.0, 0.0,
        -9.0, 4.0, 0.0,
        -10.0, 4.0, 0.0,
        -11.0, 4.0, 0.0,
        -10.0, 0.0, 0.0,
        -11.0, 0.0, 0.0], 22);
    cua1C = colorPoligono([1.0, 0.8, 0.4, 1.0], 22);

    // contorno tercer cuadrante
    cuadradoT3 = puntosPoligono([
        -11.0, 0.0, 0.0,
        -10.0, 0.0, 0.0,
        -11.0, -4.0, 0.0,
        -10.0, -4.0, 0.0,
        -9.0, -4.0, 0.0,
        -10.0, -6.0, 0.0,
        -9.0, -6.0, 0.0,
        -8.0, -6.0, 0.0,
        -9.0, -8.0, 0.0,
        -8.0, -8.0, 0.0,
        -6.0, -8.0, 0.0,
        -8.0, -9.0, 0.0,
        -6.0, -9.0, 0.0,
        -5.0, -9.0, 0.0,
        -6.0, -10.0, 0.0,
        -5.0, -10.0, 0.0,
        -3.0, -10.0, 0.0,
        -5.0, -11.0, 0.0,
        -3.0, -11.0, 0.0,
        0.0, -11.0, 0.0,
        -3.0, -12.0, 0.0,
        0.0, -12.0, 0.0
    ], 22);
    cuadradoT3Color = colorPoligono([1.0, 0.8, 0.4, 1.0], 22);

    // relleno cara tercer cuadrante
    cuadradoT4 = puntosPoligono([
        0.0, 0.0, 0.0,
        -10.0, 0.0, 0.0,
        0.0, -4.0, 0.0,
        -10.0, -4.0, 0.0,
        -10.0, -4.0, 0.0,
        -9.0, -4.0, 0.0,
        0.0, -4.0, 0.0,
        -9.0, -6.0, 0.0,
        0.0, -6.0, 0.0,
        -8.0, -8.0, 0.0,
        0.0, -8.0, 0.0,
        -6.0, -9.0, 0.0,
        0.0, -9.0, 0.0,
        -5.0, -10.0, 0.0,
        0.0, -10.0, 0.0,
        -3.0, -11.0, 0.0,
        0.0, -11.0, 0.0
    ], 17);
    cuadradoT4Color = colorPoligono([1.0, 1.0, 0.0, 1.0], 17);

    // relleno  de la cara 1 y 2 cuadrante
    cuadrado2 = puntosPoligono([
        0.0, 10.0, 0.0,
        -3.0, 10.0, 0.0,
        0.0, 9.0, 0.0,
        -3.0, 9.0, 0.0,
        0.0, 9.0, 0.0,
        -5.0, 9.0, 0.0,
        0.0, 8.0, 0.0,
        -5.0, 8.0, 0.0,
        0.0, 8.0, 0.0,
        -7.0, 8.0, 0.0,
        0.0, 7.0, 0.0,
        -7.0, 7.0, 0.0,
        0.0, 7.0, 0.0,
        -8.0, 7.0, 0.0,
        0.0, 6.0, 0.0,
        -8.0, 6.0, 0.0,
        0.0, 6.0, 0.0,
        -9.0, 6.0, 0.0,
        0.0, 4.0, 0.0,
        -9.0, 4.0, 0.0,
        0.0, 4.0, 0.0,
        -10.0, 4.0, 0.0,
        0.0, 0.0, 0.0,
        -10.0, 0.0, 0.0
    ], 24);
    cuadrado2Color = colorPoligono([1.0, 1.0, 0.0, 1.0], 24);

    /*
      aaqui debe ir las sombras o brillos
    */
    // brillo rostro
    cuadrado11 = puntosPoligono([
        3.0, 5.0, 0.0,
        5.0, 5.0, 0.0,
        3.0, 4.0, 0.0,
        5.0, 4.0, 0.0,
        4.0, 4.0, 0.0,
        7.0, 4.0, 0.0,
        4.0, 3.0, 0.0,
        7.0, 3.0, 0.0,
        6.0, 3.0, 0.0,
        8.0, 3.0, 0.0,
        6.0, 2.0, 0.0,
        8.0, 2.0, 0.0,
        7.0, 2.0, 0.0,
        6.0, 2.0, 0.0,
        7.0, 1.0, 0.0,
        6.0, 1.0, 0.0,
        1.0, 1.0, 0.0,
        6.0, 0.0, 0.0,
        1.0, 0.0, 0.0
    ], 20);
    cuadrado11Color = colorPoligono([1.0, 1.0, 0.8, 1.0], 20);

    // brillo2 rostro
    cuadrado12 = puntosPoligono([
        -6.0, 4.0, 0.0,
        -5.0, 4.0, 0.0,
        -6.0, 5.0, 0.0,
        -5.0, 5.0, 0.0,
        -2.0, 5.0, 0.0,
        -5.0, 6.0, 0.0,
        -2.0, 6.0, 0.0,
        -1.0, 6.0, 0.0,
        -2.0, 7.0, 0.0,
        -1.0, 7.0, 0.0, //10
        -2.0, 8.0, 0.0,
        0.0, 7.0, 0.0,
        -2.0, 8.0, 0.0,
        0.0, 8.0, 0.0,
        -3.0, 8.0, 0.0,
        -3.0, 9.0, 0.0,
        0.0, 8.0, 0.0,
        0.0, 9.0, 0.0,
        -1.0, 9.0, 0.0,
        -1.0, 10.0, 0.0,
        2.0, 10.0, 0.0,
        0.0, 8.0, 0.0,
        2.0, 8.0, 0.0,
        2.0, 9.0, 0.0,
        3.0, 9.0, 0.0,
        3.0, 8.0, 0.0,
        2.0, 8.0, 0.0,
        5.0, 8.0, 0.0,
        2.0, 7.0, 0.0,
        5.0, 7.0, 0.0, //30
        7.0, 7.0, 0.0,
        5.0, 6.0, 0.0,
        7.0, 6.0, 0.0,
        6.0, 6.0, 0.0,
        8.0, 6.0, 0.0,
        6.0, 5.0, 0.0,
        8.0, 5.0, 0.0,
        7.0, 5.0, 0.0,
        7.0, 4.0, 0.0,
        8.0, 5.0, 0.0,
        8.0, 4.0, 0.0
    ], 41);
    cuadrado12Color = colorPoligono([1.0, 1.0, 0.8, 1.0], 41);

    // brillo3 rostro
    cuadrado13 = puntosPoligono([
        -5.0, 8.0, 0.0,
        -6.0, 8.0, 0.0,
        -5.0, 7.0, 0.0,
        -6.0, 7.0, 0.0,
        -7.0, 7.0, 0.0,
        -6.0, 6.0, 0.0,
        -7.0, 6.0, 0.0,
        -8.0, 6.0, 0.0,
        -7.0, 5.0, 0.0,
        -8.0, 5.0, 0.0,
        -9.0, 5.0, 0.0,
        -8.0, 3.0, 0.0,
        -9.0, 3.0, 0.0
    ], 13);
    cuadrado13Color = colorPoligono([1.0, 1.0, 0.8, 1.0], 13);
    //    -----------------------------------------------

    // boca
    cuadrado7 = puntosPoligono([
        -1.0, 0.0, 0.0,
        1.0, 0.0, 0.0,
        -1.0, -1.0, 0.0,
        1.0, -1.0, 0.0,
        -1.0, -1.0, 0.0,
        2.0, -1.0, 0.0,
        -1.0, -2.0, 0.0,
        2.0, -2.0, 0.0,
        1.0, -2.0, 0.0,
        3.0, -2.0, 0.0,
        1.0, -4.0, 0.0,
        3.0, -4.0, 0.0,
        2.0, -4.0, 0.0,
        0.0, -4.0, 0.0,
        2.0, -5.0, 0.0,
        0.0, -5.0, 0.0,
        1.0, -5.0, 0.0,
        3.0, -5.0, 0.0,
        1.0, -7.0, 0.0,
        3.0, -7.0, 0.0,
        2.0, -7.0, 0.0,
        -1.0, -7.0, 0.0,
        2.0, -8.0, 0.0,
        -1.0, -8.0, 0.0,
        1.0, -8.0, 0.0,
        -1.0, -9.0, 0.0,
        1.0, -9.0, 0.0
    ], 27);
    cuadrado7Color = colorPoligono([0.6, 0.4, 0.2, 1.0], 27);

    // ojo izquierdo
    cuadrado3 = puntosPoligono([
        -2.0, 5.0, 0.0,
        -4.0, 5.0, 0.0,
        -2.0, 4.0, 0.0,
        -4.0, 4.0, 0.0,
        -2.0, 4.0, 0.0,
        -5.0, 4.0, 0.0,
        -2.0, 0.0, 0.0,
        -5.0, 0.0, 0.0
    ], 8);
    cuadrado3Color = colorPoligono([0.6, 0.4, 0.2, 1.0], 8);

    // ojo derecho
    cuadrado4 = puntosPoligono([
        6.0, 3.0, 0.0,
        1.0, 3.0, 0.0,
        6.0, 1.0, 0.0,
        1.0, 1.0, 0.0
    ], 4);
    cuadrado4Color = colorPoligono([0.6, 0.4, 0.2, 1.0], 4);

    // ceja izquierda
    cuadrado5 = puntosPoligono([
        -2.0, 8.0, 0.0,
        -5.0, 8.0, 0.0,
        -2.0, 7.0, 0.0,
        -5.0, 7.0, 0.0,
        -2.0, 7.0, 0.0,
        -6.0, 7.0, 0.0,
        -2.0, 6.0, 0.0,
        -6.0, 6.0, 0.0,
        -5.0, 6.0, 0.0,
        -7.0, 6.0, 0.0,
        -5.0, 5.0, 0.0,
        -7.0, 5.0, 0.0,
        -6.0, 5.0, 0.0,
        -8.0, 5.0, 0.0,
        -6.0, 4.0, 0.0,
        -8.0, 4.0, 0.0,
        -7.0, 4.0, 0.0,
        -8.0, 4.0, 0.0,
        -7.0, 4.0, 0.0,
        -8.0, 4.0, 0.0,
        -7.0, 3.0, 0.0,
        -8.0, 3.0, 0.0,
        -9.0, 3.0, 0.0,
        -8.0, 2.0, 0.0,
        -9.0, 2.0, 0.0
    ], 25);
    cuadrado5Color = colorPoligono([0.6, 0.4, 0.2, 1.0], 25);

    // ceja derecha
    cuadrado6 = puntosPoligono([
        3.0, 6.0, 0.0,
        6.0, 6.0, 0.0,
        3.0, 5.0, 0.0,
        6.0, 5.0, 0.0,
        5.0, 5.0, 0.0,
        7.0, 5.0, 0.0,
        5.0, 4.0, 0.0,
        7.0, 4.0, 0.0,
        8.0, 4.0, 0.0,
        7.0, 3.0, 0.0,
        8.0, 3.0, 0.0
    ], 11);
    cuadrado6Color = colorPoligono([0.6, 0.4, 0.2, 1.0], 11);

    // fondo
    cuadrado14 = puntosPoligono([
        -12.0, 12.0, 0.0,
        14.0, 12.0, 0.0,
        -12.0, -13.0, 0.0,
        14.0, -13.0, 0.0
    ], 4);
    cuadrado14Color = colorPoligono([1.0, 1.0, 1.0, 1.0], 4);

    // contorno corazon completo
    cuadrado8 = puntosPoligono([
        9.0, -9.0, 0.0,
        8.0, -9.0, 0.0,
        9.0, -8.0, 0.0,
        8.0, -8.0, 0.0,
        7.0, -8.0, 0.0,
        8.0, -7.0, 0.0,
        7.0, -7.0, 0.0,
        6.0, -7.0, 0.0,
        7.0, -6.0, 0.0,
        6.0, -6.0, 0.0, //10
        5.0, -6.0, 0.0,
        6.0, -5.0, 0.0,
        5.0, -5.0, 0.0,
        4.0, -5.0, 0.0,
        5.0, -2.0, 0.0,
        4.0, -2.0, 0.0,
        5.0, -2.0, 0.0,
        8.0, -2.0, 0.0,
        5.0, -1.0, 0.0,
        8.0, -1.0, 0.0, //20
        8.0, -2.0, 0.0,
        8.0, -4.0, 0.0,
        9.0, -2.0, 0.0,
        9.0, -4.0, 0.0,
        9.0, -2.0, 0.0,
        9.0, -1.0, 0.0,
        12.0, -2.0, 0.0,
        12.0, -1.0, 0.0,
        12.0, -2.0, 0.0,
        12.0, -5.0, 0.0,
        13.0, -2.0, 0.0,
        13.0, -5.0, 0.0, //32
        12.0, -5.0, 0.0,
        11.0, -5.0, 0.0,
        12.0, -6.0, 0.0,
        11.0, -6.0, 0.0,
        10.0, -6.0, 0.0,
        11.0, -7.0, 0.0,
        10.0, -7.0, 0.0,
        9.0, -7.0, 0.0,
        10.0, -8.0, 0.0,
        9.0, -8.0, 0.0
    ], 42);
    cuadrado8Color = colorPoligono([0.8, 0.0, 0.2, 1.0], 42);

    // relleno corazon
    cuadrado9 = puntosPoligono([
        12.0, -2.0, 0.0,
        5.0, -2.0, 0.0,
        12.0, -5.0, 0.0,
        5.0, -5.0, 0.0,
        6.0, -5.0, 0.0,
        11.0, -5.0, 0.0,
        6.0, -6.0, 0.0,
        11.0, -6.0, 0.0,
        7.0, -7.0, 0.0,
        10.0, -7.0, 0.0,
        8.0, -8.0, 0.0,
        10.0, -8.0, 0.0
    ], 12);
    cuadrado9Color = colorPoligono([1.0, 0.0, 0.2, 1.0], 12);

    // brillo corazon
    cuadrado10 = puntosPoligono([
        5.0, -2.0, 0.0,
        6.0, -2.0, 0.0,
        5.0, -5.0, 0.0,
        6.0, -5.0, 0.0,
        7.0, -5.0, 0.0,
        6.0, -6.0, 0.0,
        7.0, -6.0, 0.0,
    ], 7);
    cuadrado10Color = colorPoligono([1.0, 0.4, 0.4, 1.0], 7);


    cuadrado4Abierto = puntosPoligono([
        2.0, 5.0, 0.0,
        4.0, 5.0, 0.0,
        2.0, 4.0, 0.0,
        4.0, 4.0, 0.0,
        2.0, 4.0, 0.0,
        5.0, 4.0, 0.0,
        2.0, 0.0, 0.0,
        5.0, 0.0, 0.0
    ], 8);
    cuadrado4AbiertoColor = colorPoligono([0.6, 0.4, 0.2, 1.0], 8);

    cuadrado6Abierto = puntosPoligono([
        2.0, 8.0, 0.0,
        5.0, 8.0, 0.0,
        2.0, 7.0, 0.0,
        5.0, 7.0, 0.0,
        2.0, 7.0, 0.0,
        6.0, 7.0, 0.0,
        2.0, 6.0, 0.0,
        6.0, 6.0, 0.0,
        5.0, 6.0, 0.0,
        7.0, 6.0, 0.0,
        5.0, 5.0, 0.0,
        7.0, 5.0, 0.0,
        6.0, 5.0, 0.0,
        8.0, 5.0, 0.0,
        6.0, 4.0, 0.0,
        8.0, 4.0, 0.0
    ], 16);
    cuadrado6AbiertoColor = colorPoligono([0.6, 0.4, 0.2, 1.0], 16);

    cuadrado7Horizontal = puntosPoligono([
    5.0, -4.0, 0.0,
    5.0, -6.0, 0.0,
    4.0, -4.0, 0.0,
    4.0, -6.0, 0.0,
    4.0, -4.0, 0.0,
    4.0, -7.0, 0.0,
    3.0, -4.0, 0.0,
    3.0, -7.0, 0.0,
    3.0, -6.0, 0.0,
    3.0, -8.0, 0.0,
    1.0, -6.0, 0.0,
    1.0, -8.0, 0.0,
    1.0, -7.0, 0.0,
    1.0, -5.0, 0.0,
    0.0, -7.0, 0.0,
    0.0, -5.0, 0.0,
    0.0, -6.0, 0.0,
    0.0, -8.0, 0.0,
    -2.0, -6.0, 0.0,
    -2.0, -8.0, 0.0,
    -2.0, -7.0, 0.0,
    -2.0, -4.0, 0.0,
    -3.0, -7.0, 0.0,
    -3.0, -4.0, 0.0,
    -3.0, -6.0, 0.0,
    -4.0, -4.0, 0.0,
    -4.0, -6.0, 0.0
], 27);
cuadrado7HorizontalColor = colorPoligono([0.6, 0.4, 0.2, 1.0], 27);

}
var mvMatriz = mat4.create();
var pMatriz = mat4.create();
function modificarMatrizUniforme() {
    gl.uniformMatrix4fv(programaShader.pMatrizUniforme, false, pMatriz);
    gl.uniformMatrix4fv(programaShader.mvMatrizUniforme, false, mvMatriz);
}

function poligono(pPoligono, pPoligonoC, pTraslacion, pAngulo, pEjeRotacion, pEscala) {
    mat4.identity(mvMatriz);
    mat4.translate(mvMatriz, pTraslacion);
    mat4.rotate(mvMatriz, pAngulo, pEjeRotacion);
    mat4.scale(mvMatriz, pEscala);
    gl.bindBuffer(gl.ARRAY_BUFFER, pPoligono);
    gl.vertexAttribPointer(programaShader.atribPosVertice, pPoligono.itemTam, gl.FLOAT, false, 0, 0);
    //... Aplicando color
    gl.bindBuffer(gl.ARRAY_BUFFER, pPoligonoC);
    gl.vertexAttribPointer(programaShader.vertColorAtributo, pPoligonoC.itemTam, gl.FLOAT, false, 0, 0);
    //... Fin aplicando color
    modificarMatrizUniforme();
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, pPoligono.numItems);
}

// Variables para la cara/fondo
var traslacionCuadrilatero = 0;

// Variables para la boca
var traslacionEnY = 13.0;
var alturaInicialBoca = 13.0;
var vueltasBoca = 2;
var totalRotacionBoca = 360 * vueltasBoca;
var rotarBoca = 0;
var mostrarCuadrado7 = false;

// Variables para los ojos
var mostrarOjos = false;
var traslacionOjoIzq = -20;
var traslacionOjoDer = 20;
var vueltasOjos = 1;
var rotacionTotal = 360 * vueltasOjos;
var rotacionOjoIzq = rotacionTotal;
var rotacionOjoDer = -rotacionTotal;
var velocidadRotacionOjos = 90;

var ojosAbiertos = false;
var bocaHorizontal = false;
var expresionNeutral = true;

// Variables para el corazón
var traslacionCorazonEnY = 20.0;
var mostrarCorazon = false;
var corazonIniciado = false;

// Variables para el parpadeo de color
var parpadeando = false;
var intervaloParpadeo = 400; // ms
var temporizadorParpadeo = 0;
var parpadeosHechos = 0;
var parpadeosObjetivo = 4;
var faseParpadeo = 0;

// Opciones de reinicio
function dibujarEscena() {
    gl.viewport(0, 0, gl.puertoVistaAncho, gl.puertoVistaAlto);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    mat4.perspective(45, gl.puertoVistaAncho / gl.puertoVistaAlto, 0.1, 100.0, pMatriz);
    if (mostrarCorazon) {
        poligono(cuadrado10, cuadrado10Color, [0.0, traslacionCorazonEnY, -40.0], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
        poligono(cuadrado8, cuadrado8Color, [0.0, traslacionCorazonEnY, -40.0], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
        poligono(cuadrado9, cuadrado9Color, [0.0, traslacionCorazonEnY, -40.0], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    }


    if (mostrarOjos) {
        // Ojo izquierdo siempre igual
        poligono(cuadrado3, cuadrado3Color, [traslacionOjoIzq, 0.0, -40.0], rotacionOjoIzq * Math.PI / 180, [0.0, 1.0, 0.0], [1.0, 1.0, 1.0]);
        poligono(cuadrado5, cuadrado5Color, [traslacionOjoIzq, 0.0, -40.0], rotacionOjoIzq * Math.PI / 180, [0.0, 1.0, 0.0], [1.0, 1.0, 1.0]);

        // Ojo derecho cambia según estado
        if (ojosAbiertos) {
            poligono(cuadrado4Abierto, cuadrado4AbiertoColor, [traslacionOjoDer, 0.0, -40.0], rotacionOjoDer * Math.PI / 180, [0.0, 1.0, 0.0], [1.0, 1.0, 1.0]);
            poligono(cuadrado6Abierto, cuadrado6AbiertoColor, [traslacionOjoDer, 0.0, -40.0], rotacionOjoDer * Math.PI / 180, [0.0, 1.0, 0.0], [1.0, 1.0, 1.0]);
        } else {
            poligono(cuadrado4, cuadrado4Color, [traslacionOjoDer, 0.0, -40.0], rotacionOjoDer * Math.PI / 180, [0.0, 1.0, 0.0], [1.0, 1.0, 1.0]);
            poligono(cuadrado6, cuadrado6Color, [traslacionOjoDer, 0.0, -40.0], rotacionOjoDer * Math.PI / 180, [0.0, 1.0, 0.0], [1.0, 1.0, 1.0]);
        }
    }
    if (mostrarCuadrado7) {
    if (bocaHorizontal) {
        // Usar la boca horizontal predefinida
        poligono(cuadrado7Horizontal, cuadrado7HorizontalColor, [0.0, traslacionEnY, -40.0], rotarBoca * Math.PI / 180, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    } else {
        // Usar la boca original
        poligono(cuadrado7, cuadrado7Color, [0.0, traslacionEnY, -40.0], 
                 rotarBoca * Math.PI / 180, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    }
}
    // brillos
    poligono(cuadrado11, cuadrado11Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    poligono(cuadrado12, cuadrado12Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    poligono(cuadrado13, cuadrado13Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    // -------------------------------------------------------------
    poligono(cua1, cua1C, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    poligono(cua1, cua1C, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [-1.0, 1.0, 1.0]);
    poligono(cuadradoT3, cuadradoT3Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    poligono(cuadradoT3, cuadradoT3Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [-1.0, 1.0, 1.0]);
    poligono(cuadradoT4, cuadradoT4Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    poligono(cuadradoT4, cuadradoT4Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [-1.0, 1.0, 1.0]);
    poligono(cuadrado2, cuadrado2Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [1.0, 1.0, 1.0]);
    poligono(cuadrado2, cuadrado2Color, [0.0, 0.0, -90.0 + traslacionCuadrilatero], 0.0, [0.0, 0.0, 1.0], [-1.0, 1.0, 1.0]);
    //fondo
    // poligono(cuadrado14, cuadrado14Color, [0.0, 0.0, -40.0], 0.0, [0.0, 0.0, 1.0], [-1.0, 1.0, 1.0]);

}

var ultimoTiempo = 0;


var colorCara = 2;

function animacion() {
    var tiempoAhora = new Date().getTime();
    if (ultimoTiempo != 0) {
        var lapso = tiempoAhora - ultimoTiempo;
        traslacionCuadrilatero += (10 * lapso) / 1000.0;

        if ((-90.0 + traslacionCuadrilatero) >= -40.0) {
            traslacionCuadrilatero = 50.0;
            if (!mostrarCuadrado7) {
                mostrarCuadrado7 = true;
                traslacionEnY = alturaInicialBoca;
                rotarBoca = totalRotacionBoca;
            }
        }

        if (mostrarCuadrado7 && traslacionEnY > 0.0) {
            traslacionEnY -= (5 * lapso) / 1000.0;
            rotarBoca = totalRotacionBoca * (traslacionEnY / alturaInicialBoca);
            if (rotarBoca < 0.0) rotarBoca = 0.0;
            if (traslacionEnY <= 0.0) {
                traslacionEnY = 0.0;
                rotarBoca = 0.0;
                mostrarOjos = true;
            }
        }

        if (mostrarOjos) {
            // Ojo izquierdo (desde izquierda)
            if (traslacionOjoIzq < 0.0) {
                traslacionOjoIzq += (5 * lapso) / 1000.0;
                // Proporcional a la traslación, como la boca
                rotacionOjoIzq = rotacionTotal * (Math.abs(traslacionOjoIzq) / 20.0);
                if (traslacionOjoIzq >= 0.0) {
                    traslacionOjoIzq = 0.0;
                    rotacionOjoIzq = 0.0;
                }
            }

            // Ojo derecho (desde derecha)
            if (traslacionOjoDer > 0.0) {
                traslacionOjoDer -= (5 * lapso) / 1000.0;
                // Proporcional a la traslación, pero en sentido negativo
                rotacionOjoDer = -rotacionTotal * (Math.abs(traslacionOjoDer) / 20.0);
                if (traslacionOjoDer <= 0.0) {
                    traslacionOjoDer = 0.0;
                    rotacionOjoDer = 0.0;
                }
            }

            // Verificar si ambos ojos llegaron para comenzar animación del corazón
            if (traslacionOjoIzq == 0.0 && traslacionOjoDer == 0.0) {
                if (!corazonIniciado) {
                    mostrarCorazon = true;
                    traslacionCorazonEnY = 20.0;
                    corazonIniciado = true;
                }
            }
        }


        if (mostrarCorazon && expresionNeutral) {
            ojosAbiertos = true;
            bocaHorizontal = true;
            expresionNeutral = false;
        }
        if (mostrarCorazon && traslacionCorazonEnY <= 0.0) {
            if (ojosAbiertos || bocaHorizontal) {
                ojosAbiertos = false;
                bocaHorizontal = false;
                expresionNeutral = true;
            }
        }

        if (mostrarCorazon && traslacionCorazonEnY > 0.0) {
            traslacionCorazonEnY -= (6 * lapso) / 1000.0;
            if (traslacionCorazonEnY <= 0.0) {
                traslacionCorazonEnY = 0.0;
                if (!parpadeando && parpadeosHechos < parpadeosObjetivo) {
                    parpadeando = true;
                    temporizadorParpadeo = 0;
                    faseParpadeo = 1; // empezar por rosa opcional
                }
            }
        }



        if (parpadeando) {
            temporizadorParpadeo += lapso;
            if (temporizadorParpadeo >= intervaloParpadeo) {
                faseParpadeo = 1 - faseParpadeo;
                colorCara = (faseParpadeo === 1) ? 1 : 2;
                if (faseParpadeo === 0) parpadeosHechos += 1;
                temporizadorParpadeo -= intervaloParpadeo;
            }
            if (parpadeosHechos >= parpadeosObjetivo) {
                parpadeando = false;
                colorCara = 2;
            }
        }

    }

    switch (colorCara) {
        case 1:
            // rosa
            cuadradoT4Color = colorPoligono([1.0, 0.6, 0.8, 1.0], 17);
            cuadrado2Color = colorPoligono([1.0, 0.6, 0.8, 1.0], 24);
            break;
        case 2:
            // amarillo
            cuadradoT4Color = colorPoligono([1.0, 1.0, 0.0, 1.0], 17);
            cuadrado2Color = colorPoligono([1.0, 1.0, 0.0, 1.0], 24);
            break;
        default:
            colorCara = 2;
            break;
    }

    if (parpadeosHechos >= parpadeosObjetivo) {
        parpadeando = false;
        colorCara = 2;
        // reiniciar todo para repetir el ciclo
        reiniciarAnimacion(tiempoAhora);
    }

    ultimoTiempo = tiempoAhora;
}


function reiniciarAnimacion(tiempoActual) {
    // volver a estados iniciales
    traslacionCuadrilatero = 0;
    traslacionEnY = 13.0;
    mostrarCuadrado7 = false;
    rotarBoca = 0;

    traslacionOjoIzq = -20;
    traslacionOjoDer = 20;
    rotacionOjoIzq = rotacionTotal;
    rotacionOjoDer = -rotacionTotal;
    mostrarOjos = false;

    traslacionCorazonEnY = 20.0;
    mostrarCorazon = false;
    corazonIniciado = false;

    parpadeando = false;
    temporizadorParpadeo = 0;
    parpadeosHechos = 0;
    faseParpadeo = 0;

    ojosAbiertos = false;
    bocaHorizontal = false;
    expresionNeutral = true;

    colorCara = 2; // amarillo inicial

    // evitar salto grande en la siguiente frame
    ultimoTiempo = tiempoActual;
}




function mover() {
    dibujarEscena();
    animacion();
    requestAnimFrame(mover);
}

function webGLEjecutar() {
    var canvas = document.getElementById("leccion02-movimiento");
    iniciarGL(canvas);
    iniciarShaders();
    iniciarBuffers();
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.enable(gl.DEPTH_TEST);
    //dibujarEscena();
    mover();
}