const config = {
    type: Phaser.AUTO,
    width: 360,
    height: 640,
    parent: "juego",
    backgroundColor: "#050010",
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: {
        create: crear
    }
};

const game = new Phaser.Game(config)

let boton;
let contador = 0;
let textoContador;
let textoEstado;

let colores = [
    0x00ffff,
    0xff00ff,
    0x8a2be2,
    0xff1493,
    0x00ff9f
]

let indiceColor = 0
let juegoTerminado = false;

function crear(){

    boton = this.add.circle(this.scale.width / 2, this.scale.height / 2, 100, colores[indiceColor])
    boton.setInteractive()

    this.add.text(this.scale.width / 2 - 70, this.scale.height / 2 - 10, "NO DES CLICK", {
        fontFamily: "Orbitron",
        fontSize: "20px",
        color: "#ffffff"
    })

    textoContador = this.add.text(70, 50, "Clics: 0", {
        fontFamily: "Orbitron",
        fontSize: "40px",
        color: "#ff00ff"
    })

    textoEstado = this.add.text(80, 110, "Jugando...", {
        fontFamily: "Orbitron",
        fontSize: "24px",
        color: "#00ffff"
    })

    boton.on("pointerdown", () => cambiarColor(this))
}

function cambiarColor(scene){

    if(juegoTerminado) return

    scene.tweens.add({
        targets: boton,
        scaleX: 1.2,
        scaleY: 1.2,
        duration: 100,
        yoyo: true
    })

    contador++

    textoContador.setText("Clics: " + contador)

    indiceColor++

    if(indiceColor < colores.length){

        boton.setFillStyle(colores[indiceColor])

    } else {

        textoEstado.setText("¡GANASTE!")

        boton.disableInteractive()

        juegoTerminado = true
    }
}