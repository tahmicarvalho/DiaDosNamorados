let abriu = false;

function abrirCarta() {

    const flap = document.getElementById("flap");
    const carta = document.getElementById("letter");
    const musica = document.getElementById("musica");
    const selo = document.querySelector(".seal");

    if (!abriu) {

        abriu = true;

        selo.style.transform =
            "translateX(-50%) scale(0)";

        flap.style.transform =
            "rotateX(180deg)";

        carta.style.transform =
            "translateY(-180px)";

        carta.style.opacity = "1";

        musica.play();

    } else {

        abriu = false;

        selo.style.transform =
            "translateX(-50%) scale(1)";

        flap.style.transform =
            "rotateX(0deg)";

        carta.style.transform =
            "translateY(150px)";

        carta.style.opacity = "0";

        musica.pause();
        musica.currentTime = 0;
    }
}