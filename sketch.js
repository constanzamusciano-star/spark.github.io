let sketch1 = function(p) {
  let tamano;
  let columnas, filas;
  let margen = 15;
  let posicionesZ = [];
  let colores = [];
  let tiempoInicio;
  let duracionAnimacion = 30000;

  p.setup = function() {
    p.createCanvas(
      p.windowWidth,
      p.windowHeight * 0.7,
      p.WEBGL
    ).parent("canva-1");
    calcularGrilla();
    tiempoInicio = p.millis();
    p.noStroke();
  };

  function calcularGrilla(){
    if(p.width < p.height){
      tamano = p.width * 0.15;
    }else{
      tamano = p.height * 0.15;
    }
    if(tamano < 10){
      tamano = 10;
    }

    let columnasCalculadas =
    p.floor((p.width - margen * 2) / tamano);
    let filasCalculadas =
    p.floor((p.height - margen * 2) / tamano);
    
    if(columnasCalculadas < 1){
      columnas = 1;
    }else{

      columnas = columnasCalculadas;
    }

    if(filasCalculadas < 1){
      filas = 1;
    }else{
      filas = filasCalculadas;
    }

    posicionesZ = [];
    colores = [];
    let cantidadCubos =
    columnas * filas;
    let paleta = [
      "#C96F35",
      "#a92323",
      "#f49c27",
      "#e7d297"
    ];

    for(let i = 0; i < cantidadCubos; i++){
      posicionesZ[i] = 0;
      colores[i] =
      p.random(paleta);
    }
  }

  p.draw = function(){
    if(
      p.millis() - tiempoInicio >
      duracionAnimacion
    ){
      p.noLoop();
      return;
    }
    p.background(
      25,
      8,
      5
    );
    p.ambientLight(
      40,
      25,
      15
    );
    p.pointLight(
      255,
      160,
      60,
      0,
      0,
      0
    );
    p.directionalLight(
      80,
      80,
      100,
      -1,
      0,
      -0.5
    );
    p.ambientMaterial(
      225,
      180,
      120
    );

    let anchoGrilla =
    columnas * tamano;
    let altoGrilla =
    filas * tamano;
    let numeroCubo = 0;

    for(
      let i = 0;
      i < columnas;
      i++
    ){

      for(
        let j = 0;
        j < filas;
        j++
      ){

        p.push();
        let x =
        -anchoGrilla / 2 +
        tamano / 2 +
        i * tamano;
        let y =
        -altoGrilla / 2 +
        tamano / 2 +
        j * tamano;
        let mouseRealX =
        p.mouseX -
        p.width / 2;
        let mouseRealY =
        p.mouseY -
        p.height / 2;
        let diferenciaX =
        mouseRealX - x;
        let diferenciaY =
        mouseRealY - y;
        let distanciaCuadrada =
        diferenciaX * diferenciaX +
        diferenciaY * diferenciaY;
        let radio =
        tamano * 1.5;
        let radioCuadrado =
        radio * radio;
        let profundidadObjetivo = 0;
       
        if(
          distanciaCuadrada <
          radioCuadrado
        ){
          profundidadObjetivo =
          -tamano * 2;
        }
        posicionesZ[numeroCubo] =
        posicionesZ[numeroCubo] +
        (
          profundidadObjetivo -
          posicionesZ[numeroCubo]
        ) * 0.1;
        p.translate(
          x,
          y,
          posicionesZ[numeroCubo]
        );
        p.fill(
          colores[numeroCubo]
        );
        p.box(
          tamano * 0.8
        );
        p.pop();
        numeroCubo++;
      }
    }
  };

  p.windowResized = function(){
    p.resizeCanvas(
      p.windowWidth,
      p.windowHeight * 0.7
    );
    calcularGrilla();
    tiempoInicio =
    p.millis();
    p.loop();
  };
};

new p5(
  sketch1,
  "canva-1"
);

let sketch2 = function(p) {
  let totalTarjetas = 4;
  let indiceActivo = 0;
  let yActuales = [];
  let escalasActuales = [];
  let opacidadesActuales = [];
  let anchoTarjeta;
  let altoTarjeta;
  let tarjetas = [];

  p.preload = function(){
    tarjetas[0] =
    p.loadImage("imagenes/senegal.jpg");
    tarjetas[1] =
    p.loadImage("imagenes/tokio.jpg");
    tarjetas[2] =
    p.loadImage("imagenes/formula1.jpg");
    tarjetas[3] =
    p.loadImage("imagenes/bondly.png");
  };

  p.setup = function(){
    p.createCanvas(
      700,
      p.windowHeight * 0.7
    ).parent("canva-2");
    p.rectMode(
      p.CENTER
    );
    calcularTamañoTarjeta();
    
    for(
      let i = 0;
      i < totalTarjetas;
      i++
    ){
      yActuales[i] =
      p.height / 2;
      escalasActuales[i] = 1;
      opacidadesActuales[i] = 255;
    }
  };

  p.draw = function(){
    p.background(242);
    for(
      let d = totalTarjetas;
      d >= 0;
      d--
    ){
      for(
        let i = 0;
        i < totalTarjetas;
        i++
      ){
        let diff =
        i - indiceActivo;
        if(
          diff > totalTarjetas / 2
        ){
          diff -= totalTarjetas;
        }
        if(
          diff < -totalTarjetas / 2
        ){
          diff += totalTarjetas;
        }
        let distancia = diff;
        if(distancia < 0){
          distancia *= -1;
        }
        if(
          p.floor(distancia) == d
        ){
          let separacion =
          altoTarjeta * 0.6;
          let yTarget =
          p.height / 2 +
          diff * separacion;
          let escalaTarget =
          p.map(
            distancia,
            0,
            totalTarjetas / 2,
            1,
            0.5
          );

          let opacidadTarget =
          p.map(
            distancia,
            0,
            totalTarjetas / 2,
            255,
            60
          );
          
          yActuales[i] +=
          (
            yTarget -
            yActuales[i]
          ) * 0.1;

          escalasActuales[i] +=
          (
            escalaTarget -
            escalasActuales[i]
          ) * 0.1;

          opacidadesActuales[i] +=
          (
            opacidadTarget -
            opacidadesActuales[i]
          ) * 0.1;

          dibujarTarjeta(
            i,
            yActuales[i],
            escalasActuales[i],
            opacidadesActuales[i]
          );
        }
      }
    }
  };

  function dibujarTarjeta(
    id,
    y,
    escala,
    opacidad
  ){

    p.push();
    p.translate(
      p.width / 2,
      y
    );
   p.scale(
      escala
    );
    let desvioY = 15;
    for(
      let i = 8;
      i > 0;
      i--
    ){
      p.fill(
        0,
        p.map(
          opacidad,
          0,
          255,
          0,
          12
        )
      );
      p.noStroke();
      p.rect(
        0,
        desvioY,
        anchoTarjeta + i * 5,
        altoTarjeta + i * 5,
        25 + i
      );
    }
    p.tint(
      255,
      opacidad
    );
    p.imageMode(
      p.CENTER
    );
    p.image(
      tarjetas[id],
      0,
      0,
      anchoTarjeta,
      altoTarjeta
    );
    p.noTint();
    p.pop();
  }
  function calcularTamañoTarjeta(){
    let tamañoBase;
    if(
      p.width < p.height
    ){
      tamañoBase = p.width;
    }else{
      tamañoBase = p.height;
    }
    anchoTarjeta =
    tamañoBase * 0.9;
    altoTarjeta =
    anchoTarjeta * 0.9;
  }
  p.windowResized = function(){
    p.resizeCanvas(
      p.windowWidth,
      p.windowHeight * 0.7
    );
    calcularTamañoTarjeta();
  };
  p.mouseWheel = function(event){
    if(
      p.mouseX >= 0 &&
      p.mouseX <= p.width &&
      p.mouseY >= 0 &&
      p.mouseY <= p.height
    ){
      if(event.delta > 0){
        indiceActivo =
        (
          indiceActivo + 1
        ) % totalTarjetas;
      }else{
        indiceActivo =
        (
          indiceActivo - 1 + totalTarjetas
        ) % totalTarjetas;
      }
      return false;
    }
  };
  p.keyPressed = function(){
    if(
      p.keyCode === p.DOWN_ARROW
    ){
      indiceActivo =
      (
        indiceActivo + 1
      ) % totalTarjetas;
    }
    if(
      p.keyCode === p.UP_ARROW
    ){
      indiceActivo =
      (
        indiceActivo - 1 + totalTarjetas
      ) % totalTarjetas;
    }
  };
};
new p5(sketch2,"canva-2");