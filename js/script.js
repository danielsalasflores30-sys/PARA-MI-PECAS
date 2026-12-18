const botonEntrar = document.getElementById("entrar");
const loader = document.getElementById("loader");
const contenido = document.getElementById("contenido");
const galeria = document.getElementById("galeria");
const textoCarta = document.getElementById("textoCarta");

const carta = `Querida Guadalupe,

Si estás leyendo esto, significa que aceptaste recorrer este pequeño rincón que preparé para ti.

Cada fotografía guarda un instante especial. Algunos fueron divertidos, otros sencillos, pero todos tienen algo en común: tú estabas ahí.

Quería hacer algo diferente, algo que no fuera un simple mensaje, sino una experiencia que pudieras recordar.

Gracias por cada sonrisa, por cada momento compartido y por formar parte de tantos recuerdos bonitos.

Espero que disfrutes este pequeño regalo hecho con mucho cariño.

Con muchísimo cariño,

Daniel ❤️`;

const recuerdos = [
    {
        titulo: "PARA MI PECAS",
        descripcion: "Hola mi amor pecas preciosa hermosa mi amorrrr TE AMOOOOO",
        imagen: "img/foto1.jpeg"
    },
    {
        titulo: "Una sonrisa inolvidable",
        descripcion: "La ve que te vas quedando dormido y te tome la foto, la ver me gusta ver como duermes porque eres lo mas importante en mi vida",
        imagen: "img/foto2.jpeg"
    },
    {
        titulo: "Un día muy especial",
        descripcion: " DONDE TE PUDE INVITAR A MI CASA Y COMIMOS NUSTRO CHIFITA MUY RICO A TU LADO MI AMOR",
        imagen: "img/foto3.jpeg"
    },
    {
        titulo: "Contigo todo es mejor",
        descripcion: "donde por primera ves me quistaste mis granos y me dijiste que te gustaba mi cara y me que te gustaba sacarme granitos TE AMOR MI AMOR",
        imagen: "img/foto4.jpeg"
    },
    {
        titulo: "Mi lugar favorito",
        descripcion: "Mi lugar favortio es donde tu esta mi amor y donde me siento feliz",
        imagen: "img/foto5.jpeg"
    },
    {
        titulo: "Un momento para sonreír",
        descripcion: "la ves que salimos y nos divetimos muchoc y comimos rico pero lo mas importante fue estar tu lado ",
        imagen: "img/foto6.jpeg"
    },
    {
        titulo: "El primer regalo que me diste mi amor",
        descripcion: "A quie me desmotraste lo mucho que me amas y me diste mi primer regalo que fue una flores y me dijiste que me amabas y ",
        imagen: "img/foto7.jpeg"
    },
    {
        titulo: "LA MUJER QUE SIEMPRE VOY A AMAR",
        descripcion: "Te amo mi amor y siempre te voy a amar y siempre voy a estar a tu ladooooo",
        imagen: "img/foto8.jpeg"
    },
    {
        titulo: "MOMENTO INOLVIDABLE",
        descripcion: "TE AMOOOO MI AMOR Y SIEMPRE TE VOY A QUERERR Y PROTEGER",
        imagen: "img/foto9.jpeg"
    },
    {
        titulo: "ME GUSTAS MUCHO MI AMOR",
        descripcion: "MI NIÑA HERMOSA PRECIOSA MI PECAS TE AMO MUCHO MI AMOR",
        imagen: "img/foto10.jpeg"
    },
    {
        titulo: "ME ENCANTAS MI AMOR",
        descripcion: "LA CHICAS MAS HERMOSA DEL MUNDO MI AMOR TE AMO MUCHO MI PECAS",
        imagen: "img/foto11.jpeg"
    },
    {
        titulo: "MI AMOR ERES LO MAS HERMOSO DEL MUNDO",
        descripcion: "Un beso que representa cariño compañia y conexion un beso que representa todo lo que siento por ti ",
        imagen: "img/foto12.jpeg"
    },
    {
        titulo: "Una noche para recordar",
        descripcion: "Una noche especial dos personas compartiendo un momento y un recuerdo que merece quedarse guardado para siempre de esos instantes que se vuelven parte de nuestra historia",
        imagen: "img/foto13.jpeg"
    },
    {
        titulo: "MI LUGAR FAVORITO",
        descripcion: "No hacen falta grandes palabras cuando una persona puede transmitir tanta tranquilidad con un simple gesta a veces, la felicidad está en tenerla cerquita.",
        imagen: "img/foto14.jpeg"
    },
    {
        titulo: "UNA SONRISA, MIL TRAVESURAS",
        descripcion: "Entre bromas miradas y pequeños gestos encontramos nuestra propia manera de demostrar cariño porque el amor también está hecho de momentos divertidos y espontáneos.",
        imagen: "img/foto15.jpeg"
    },
    {
        titulo: "NUESTRO PEQUEÑO MUNDO",
        descripcion: "Una familia, un amor y un pequeño motivo para sonreír esta fotografía representa la ilusión de construir un hogar juntos mi amor compartir sueños y crear recuerdos juntos, mas que todo el hijo que siemmpre vamos a amar",
        imagen: "img/foto16.jpeg"
    }
];

let indiceActual = 0;
// ==============================
// INICIAR LA EXPERIENCIA
// ==============================

botonEntrar.addEventListener("click", () => {

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
        contenido.classList.remove("oculto");

        escribirCarta();
        crearGaleria();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 800);

});

// ==============================
// CARTA EFECTO MÁQUINA
// ==============================

function escribirCarta() {

    textoCarta.innerHTML = "";

    let i = 0;

    const velocidad = 35;

    const escribir = setInterval(() => {

        textoCarta.innerHTML += carta.charAt(i);

        i++;

        if (i >= carta.length) {
            clearInterval(escribir);
        }

    }, velocidad);

}
// =======================================
// ÁLBUM DE RECUERDOS
// =======================================

function crearGaleria() {

    galeria.innerHTML = `
        <div class="visor-recuerdo">

            <div class="progreso">
                <div class="barra">
                    <div id="barraProgreso"></div>
                </div>

                <span id="contador"></span>
            </div>

            <div class="polaroid">

                <img
                    id="imagenRecuerdo"
                    src=""
                    alt="Recuerdo">

                <h3 id="tituloRecuerdo"></h3>

                <p id="descripcionRecuerdo"></p>

            </div>

            <div class="controles">

                <button id="anterior">
                    ⬅ Anterior
                </button>

                <button id="siguiente">
                    Siguiente ➜
                </button>

            </div>

        </div>
    `;

    document
        .getElementById("anterior")
        .addEventListener("click", anterior);

    document
        .getElementById("siguiente")
        .addEventListener("click", siguiente);

    mostrarRecuerdo();
}

function mostrarRecuerdo(){

    const recuerdo = recuerdos[indiceActual];

    const imagen = document.getElementById("imagenRecuerdo");
    const titulo = document.getElementById("tituloRecuerdo");
    const descripcion = document.getElementById("descripcionRecuerdo");
    const contador = document.getElementById("contador");
    const barra = document.getElementById("barraProgreso");

    imagen.style.opacity = "0";
    imagen.style.transform = "scale(.94)";

    setTimeout(()=>{

        imagen.src = recuerdo.imagen;

        titulo.textContent = recuerdo.titulo;

        descripcion.textContent = recuerdo.descripcion;

        contador.textContent =
        `${indiceActual+1} / ${recuerdos.length}`;

        barra.style.width =
        `${((indiceActual+1)/recuerdos.length)*100}%`;

        imagen.style.opacity = "1";
        imagen.style.transform = "scale(1)";

    },250);

}

function siguiente() {

    if (indiceActual < recuerdos.length - 1) {

        indiceActual++;
        mostrarRecuerdo();

    } else {

        mostrarFinal();

    }

}

function anterior() {

    if (indiceActual > 0) {

        indiceActual--;
        mostrarRecuerdo();

    }

}
// =======================================
// CORAZONES FLOTANDO
// =======================================

function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.className = "corazon";

    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random()*100 + "vw";

    corazon.style.fontSize =
        (18 + Math.random()*25) + "px";

    document.body.appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },6000);

}

setInterval(crearCorazon,900);
// =======================================
// MÚSICA
// =======================================

const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btnMusica");

let reproduciendo = false;

botonEntrar.addEventListener("click",()=>{

    musica.play();

    reproduciendo = true;

});

btnMusica.addEventListener("click",()=>{

    if(reproduciendo){

        musica.pause();

        btnMusica.innerHTML="🔇 Música";

    }else{

        musica.play();

        btnMusica.innerHTML="🔊 Música";

    }

    reproduciendo=!reproduciendo;

});
// =======================================
// GIRASOLES FLOTANDO
// =======================================

function crearGirasol(){

    const flor = document.createElement("div");

    flor.className="girasol-flotante";

    flor.innerHTML="🌻";

    flor.style.left =
    Math.random()*100+"vw";

    flor.style.fontSize =
    (25 + Math.random()*30)+"px";


    document.body.appendChild(flor);


    setTimeout(()=>{

        flor.remove();

    },8000);

}


setInterval(crearGirasol,1500);


// =======================================
// PARTICULAS DORADAS
// =======================================

function crearParticula(){

    const p=document.createElement("div");

    p.className="particula";

    p.style.left =
    Math.random()*100+"vw";

    p.style.top =
    Math.random()*100+"vh";


    document.body.appendChild(p);


    setTimeout(()=>{

        p.remove();

    },5000);

}


setInterval(crearParticula,500);
function mostrarFinal() {

    galeria.innerHTML = `
        <div class="visor-recuerdo">

            <h2>❤️ Llegamos al final ❤️</h2>

            <p>
                Gracias por recorrer todos nuestros recuerdos.
            </p>

            <button id="regalo">
                🎁 Abrir regalo secreto
            </button>

            <br><br>

            <button id="reiniciar">
                Volver a ver los recuerdos ❤️
            </button>

        </div>
    `;

    // BOTÓN REGALO
    document.getElementById("regalo").addEventListener("click", () => {

        const secreto = document.createElement("div");

        secreto.className = "mensaje-secreto";

        secreto.innerHTML = `
            <h2>🌻 Para Guadalupe 🌻</h2>

            <p>
                Hay recuerdos que se guardan en fotografías...
                <br><br>

                Pero hay personas que se guardan en el corazón.
                <br><br>

                Gracias por cada momento,
                cada sonrisa y cada recuerdo.
                <br><br>

                Espero que este pequeño detalle
                te saque una sonrisa.
                ❤️
            </p>

            <button id="cerrarSecreto">
                ✖ Cerrar
            </button>
        `;

        document.body.appendChild(secreto);

        // BOTÓN CERRAR
        document.getElementById("cerrarSecreto").addEventListener("click", () => {
            secreto.remove();
        });

    });

    // BOTÓN REINICIAR
    document.getElementById("reiniciar").addEventListener("click", () => {

        indiceActual = 0;
        crearGaleria();

    });

}