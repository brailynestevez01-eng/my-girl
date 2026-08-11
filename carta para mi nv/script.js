const abrirCarta = document.getElementById("abrirCarta");

const inicio = document.getElementById("inicio");

const carta = document.getElementById("carta");

const audio = document.getElementById("audio");

const botonMusica = document.getElementById("botonMusica");

const heartsContainer =
document.querySelector(".hearts-container");

/* =====================================
ABRIR CARTA
===================================== */

abrirCarta.addEventListener("click", () => {

```
inicio.style.display = "none";

carta.style.display = "block";

window.scrollTo({
    top: 0,
    behavior: "smooth"
});

reproducirMusica();
```

});

/* =====================================
MÚSICA
===================================== */

function reproducirMusica() {

```
audio.play()
    .then(() => {

        botonMusica.textContent = "🎵";

        botonMusica.classList.add(
            "reproduciendo"
        );

    })
    .catch(() => {

        /*
         * Algunos navegadores pueden impedir
         * la reproducción automática.
         *
         * En ese caso Samantha puede pulsar
         * el botón de música.
         */

        botonMusica.textContent = "▶️";

    });
```

}

botonMusica.addEventListener("click", () => {

```
if (audio.paused) {

    audio.play();

    botonMusica.textContent = "🎵";

    botonMusica.classList.add(
        "reproduciendo"
    );

} else {

    audio.pause();

    botonMusica.textContent = "🔇";

    botonMusica.classList.remove(
        "reproduciendo"
    );

}
```

});

/* =====================================
CORAZONES FLOTANDO
===================================== */

function crearCorazon() {

```
const heart =
    document.createElement("div");

heart.classList.add("heart");

const corazones = [
    "❤️",
    "💕",
    "💗",
    "💖",
    "💓",
    "💘"
];

heart.textContent =
    corazones[
        Math.floor(
            Math.random() *
            corazones.length
        )
    ];

heart.style.left =
    Math.random() * 100 + "%";

heart.style.fontSize =
    (15 + Math.random() * 20) + "px";

const duracion =
    6 + Math.random() * 6;

heart.style.animationDuration =
    duracion + "s";

heartsContainer.appendChild(heart);


setTimeout(() => {

    heart.remove();

}, duracion * 1000);
```

}

/*

* Crea corazones continuamente.
  */

setInterval(crearCorazon, 700);

/*

* Crea algunos corazones
* inmediatamente al cargar.
  */

for (let i = 0; i < 8; i++) {

```
setTimeout(
    crearCorazon,
    i * 300
);
```

}
