const pantallas = document.querySelectorAll('.pantalla');
let pantallaActual = 0;
let timers = [];
let intervaloTexto;




function mostrarPantalla(indice) {
  detenerAcciones();

  pantallas.forEach((p, i) => {
    if (i === indice) {
      p.style.display = "flex"; // o "block", según el diseño
    } else {
      p.style.display = "none";
    }
    p.classList.remove("active");
  });

  pantallaActual = indice;
  pantallas[indice].classList.add("active");

  ejecutarAcciones(indice);
}

function ejecutarAcciones(indice) {
  switch (indice) {

    case 1:
      timers.push(setTimeout(() => {
        ejecutarPantalla1();
        timers.push(setTimeout(() => mostrarPantalla(2), 11000));
      }, 1000));
      break;

    case 2:
      ejecutarPantalla2();
      const audio2 = new Audio('audio/intro.mp3');
      audio2.play();
      audio2.onended = () => mostrarPantalla(3);
      break;

    case 3:

      ejecutarPantalla3();
      timers.push(setTimeout(() => mostrarPantalla(4), 23000));
      break;

    case 4:
      ejecutarPantalla4();
      timers.push(setTimeout(() => mostrarPantalla(5), 5000));
      break;

    case 5:
      ejecutarPantalla5();
      //const audio5 = new Audio('audio2.mp3');
      //audio5.play();
      //audio5.onended = () => mostrarPantalla(6);
      break;

    case 6:
      pantallas[6].innerHTML += '<p>Gracias por participar</p>';
      break;
  }
}

function detenerAcciones() {
  timers.forEach(t => clearTimeout(t));
  timers = [];
  pantallas.forEach((p, i) => {
    if (i !== 0 && i !== 6) p.innerHTML = '';
  });
  const audios = document.querySelectorAll('audio');
  audios.forEach(a => {
    a.pause();
    a.currentTime = 0;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btnInicio').addEventListener('click', () => mostrarPantalla(1));
  document.getElementById('btnSalir').addEventListener('click', () => {
    alert('Fin de la presentación');
    location.reload();
  });
});


function ejecutarPantalla1() {
  const pantalla = document.getElementsByClassName("pantalla1")[0];


  Object.assign(pantalla.style, {
    backgroundColor: "black",
    color: "white",
    width: "100%",
    height: "100vh",
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "500px",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0"
  });


  const contenedor = document.createElement("div");

  contenedor.style.display = "flex";
  contenedor.style.justifyContent = "center";
  contenedor.style.alignItems = "center";
  contenedor.style.height = "100%";


  pantalla.appendChild(contenedor);
  const audio = document.createElement("audio");
  audio.src = "audio/beep.mp3"; // Reemplaza por la ruta correcta
  audio.autoplay = true;
  audio.loop = false;
  //document.body.appendChild(audio); // Opcional si quieres mantener referencia


  function imprimirConDelay() {
    for (let i = 5; i >= 0; i--) {
      setTimeout(() => {
       contenedor.innerHTML = `<div class="circulo">${i}</div>`;
        audio.play()
      }, (5 - i) * 2000); // Aumenta el delay con cada iteración
    }
  }

  imprimirConDelay();


}


function ejecutarPantalla2() {

  const pantalla = document.getElementsByClassName("pantalla2")[0];


  // 🖼️ Configura el estilo del body
  Object.assign(pantalla.style, {
    height: "100vh",
    width: "100%",
    backgroundColor: "black",
    color: "white",
    letterSpacing: "10px", // 👈 espaciado entre letras
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "300px",
    fontWeight: "100",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    margin: "0",
    padding: "0" // 👈 opcional para eliminar el espacio interno
  });




  // 📦 Crea contenedor del texto
  const contenedor = document.createElement("div");

  pantalla.appendChild(contenedor);
  contenedor.innerHTML = "INDIFERENTE";


  // 🔊 Crea y reproduce el audio
  const audio = document.createElement("audio");
  audio.src = "audio/intro.mp3"; // Reemplaza por la ruta correcta
  audio.autoplay = true;
  audio.loop = false;
  document.body.appendChild(audio); // Opcional si quieres mantener referencia*/

  animarTexto(contenedor);

  // ⏱️ Finaliza todo tras X segundos
  setTimeout(() => {
    clearInterval(intervaloTexto);
    audio.pause();
    audio.currentTime = 0;
    pantalla.innerHTML = "<p style='color:white;'>Fin de la animación 🎬</p>";
  }, 16000);
}

function animarTexto(contenedor) {
  clearInterval(intervaloTexto);
  intervaloTexto = setInterval(() => {
    const letras = contenedor.innerText.split('');
    contenedor.innerHTML = '';

    letras.forEach(letra => {
      const span = document.createElement('span');
      span.innerText = letra;

      const escala = 1 + Math.random() * 0.6;
      Object.assign(span.style, {
        display: 'inline-block',
        transform: `scale(${escala})`,
        transition: 'transform 0.2s ease'
      });

      contenedor.appendChild(span);
    });
  }, 200);
}


function ejecutarPantalla3() {

  const pantalla = document.getElementsByClassName("pantalla3")[0];

  document.body.style.backgroundColor = "black";
  document.body.style.color = "white";
  document.body.style.fontFamily = "'Courier New', monospace";
  document.body.style.textAlign = "left";
  document.body.style.padding = "40px";

  const contenedor = document.createElement("div");
  contenedor.style.fontSize = "40px";

  contenedor.id = "texto";
  contenedor.style.whiteSpace = "pre-line";
  pantalla.appendChild(contenedor);

  const mensaje = `Un estado de ánimo indiferente se caracteriza por: la falta de interés, emoción o motivación hacia personas, objetos o situaciones. \n\nEs una actitud neutral donde no se experimentan ni inclinación ni aversión.\n\nNo es mi caso...\n\nfirmado: Joan `;
  const velocidad = 80;
  let i = 0;

  tecla = new Audio("audio/type-writing-6834 (mp3cut.net).mp3");
  campana = new Audio("audio/075856_typewriter-bell-amp-carriage-reset-82407.mp3");

  function escribir() {
    if (i < mensaje.length) {
      contenedor.innerHTML += mensaje.charAt(i);
      tecla.currentTime = 0;
      tecla.play();
      i++;
      setTimeout(escribir, velocidad);
    } else {
      campana.play();
      tecla.pause();
    }
  }

  escribir();
}



function ejecutarPantalla4() {



  const pantalla = document.getElementsByClassName("pantalla4")[0];


  Object.assign(pantalla.style, {
    textAlign: "center",
    display: "flex",

    flexWrap: "wrap",

    alignItems: "center",
    justifyContent: "center",
    fontSize: "1rem"

  });



  pantalla.innerHTML = `
    <h <div class="titulo">

  <h2>me es indiferente...me gusta el cine...pon la que quieras! </h2><br>
    </div>
    <div class="imagenes">
    <img src="img/chaplin.gif" alt="Foto 1" style="height:140px; margin:10px;">
    <img src="img/starWars.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/casablanca.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/western.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/padrino.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/musical.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/musical2.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/bond.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/blade-runner-crying.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/2001.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/atraco3.gif" alt="Foto 2" style="height:140px; margin:10px;">
    <img src="img/spartacus.gif" alt="Foto 2" style="height:140px; margin:10px;">
     <img src="img/tora.gif" alt="Foto 2" style="height:140px; margin:10px;">
      <img src="img/ipcress.gif" alt="Foto 2" style="height:140px; margin:10px;">
 </div>
  `;
}

function ejecutarPantalla5() {
  const pantalla = document.getElementsByClassName("pantalla5")[0];

  Object.assign(pantalla.style, {
    textAlign: "center",
    display: "flex",
    flexDirection:"column",
    //flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1rem"
  });

  pantalla.innerHTML = `
    <div class="titulo">
      <h2>me es indiferente...me gusta la musica...pon lo que quieras!</h2>
    </div>
    <div class="imagenes"></div>
  `;

  const contenedor = pantalla.querySelector('.imagenes');

  const imagenes = [
    "img/beatles.jpg", "img/santana.jpg", "img/PinkFloid.jpg",
    "img/LedZeppelin.jpg", "img/ACDC.jpg", "img/IanDury.jpg",
    "img/Madness.jpg", "img/StrayCats.jpg", "img/GeneAmmons.jpg",
    "img/Clash.jpg", "img/StevieWonder.jpg", "img/SammyDavis.jpg",
    "img/Satchmo.jpg", "img/TeteMontoliu.jpg", "img/the-man-horn.jpg",
    "img/GerryMulligan.jpg", "img/AldiMeola.jpg", "img/johnColtrane.jpg", "img/JimmieSmith.jpg",
    "img/LarrieCoryel.jpg", "img/PatMetheny.jpg", "img/ChetBaker.jpg",
    "img/FrankSinatra.jpg"
   
  ];

  let index = 0;

  function mostrarImagenJazz() {
    if (index < imagenes.length) {
      const img = document.createElement('img');
      img.src = imagenes[index];
      img.alt = `Foto ${index + 1}`;
      img.className = "imagen-jazz";
      img.style.height = "200px";
      img.style.margin = "10px";
      contenedor.appendChild(img);

      setTimeout(() => {
        img.classList.add('mostrar');
      }, 50);

      index++;

      // Tempo jazzístico con ligera variación para swing
      const tiempo = 250 + Math.random() * 150;
      setTimeout(mostrarImagenJazz, tiempo);
    }
  }

  mostrarImagenJazz();
}



function ejecutarPantalla6() {
  const pantalla = document.getElementById("pantalla6")[0];
  pantalla.innerHTML = "pantalla6";
  pantalla.innerHTML = `
    <h2>No me es indiferente...por aqui no paso</h2>
    <img src="img/img1.jpg" alt="Foto 1" style="width:200px; margin:10px;">
    <img src="img/img2.jpg" alt="Foto 2" style="width:200px; margin:10px;">
    <img src="img/img3.jpg" alt="Foto 2" style="width:200px; margin:10px;">
    <img src="img/img4.jpg" alt="Foto 2" style="width:200px; margin:10px;">
    <img src="img/img5.jpg" alt="Foto 2" style="width:200px; margin:10px;">
  `;
}

