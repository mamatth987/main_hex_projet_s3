function Ouvrir_volet () {
    pins.servoWritePin(AnalogPin.P9, 180)
}
function Alarme_sonore () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
    basic.pause(1000)
    music.stopMelody(MelodyStopOptions.All)
}
function Activer_moteur () {
    pins.digitalWritePin(DigitalPin.P12, 1)
}
function Allumer_clim () {
    pins.digitalWritePin(DigitalPin.P12, 1)
}
function Fermer_volet () {
    pins.servoWritePin(AnalogPin.P9, 0)
}
function Allumer_lumière () {
    pins.digitalWritePin(DigitalPin.P16, 1)
}
function Eteindre_lumière () {
    pins.digitalWritePin(DigitalPin.P16, 0)
}
function gaz () {
    return "" + pins.digitalReadPin(DigitalPin.P1) + "|"
}
function mouv () {
    return "" + pins.digitalReadPin(DigitalPin.P15) + "|"
}
serial.onDataReceived(serial.delimiters(Delimiters.Pipe), function () {
    recu = serial.readUntil(serial.delimiters(Delimiters.Pipe))
    if (recu == "Alarme") {
        Alarme_sonore()
        Ouvrir_volet()
    } else if (recu == "Eteindre") {
        Eteindre_lumière()
    } else if (recu == "Clim_a") {
        Allumer_clim()
    } else if (recu == "Gaz") {
        Ouvrir_volet()
        Alarme_sonore()
    } else if (recu == "recup_g") {
        serial.writeLine("G;" + gaz())
    } else if (recu == "recup_m") {
        serial.writeLine("M:" + mouv())
    } else if (recu == "recup_th") {
        serial.writeLine("" + (temp_hum()))
    } else if (recu == "Allumer") {
        Allumer_lumière()
    } else if (recu == "Clim") {
        eteindre_clim()
    } else {
        basic.pause(10)
    }
})
function temp_hum () {
    dht11_dht22.queryData(
    DHTtype.DHT11,
    DigitalPin.P5,
    true,
    false,
    false
    )
    return "T:" + ("" + dht11_dht22.readData(dataType.temperature)) + ";H:" + ("" + dht11_dht22.readData(dataType.humidity)) + "|"
}
function eteindre_clim () {
    pins.digitalWritePin(DigitalPin.P12, 0)
}
let recu = ""
serial.redirectToUSB()
serial.setRxBufferSize(64)
music.setVolume(255)
