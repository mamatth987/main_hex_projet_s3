function Ouvrir_volet () {
    pins.servoWritePin(AnalogPin.P9, 180)
}
function Alarme_sonore () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.mysterious), music.PlaybackMode.UntilDone)
    basic.pause(1000)
    music.stopMelody(MelodyStopOptions.All)
}
function Activer_moteur () {
    pins.digitalWritePin(DigitalPin.P14, 1)
}
function Fermer_volet () {
    pins.servoWritePin(AnalogPin.P9, 0)
}
function Eteindre_lumière () {
    pins.digitalWritePin(DigitalPin.P14, 1)
}
function mouv () {
    return pins.digitalReadPin(DigitalPin.P15)
}
function Basse_chaleur () {
    pins.digitalWritePin(DigitalPin.P14, 0)
}
function vapeur () {
    return pins.analogReadPin(AnalogReadWritePin.P0)
}
function gaz_fumée () {
    return pins.digitalReadPin(DigitalPin.P1)
}
function temp_hum () {
    dht11_dht22.queryData(
    DHTtype.DHT11,
    DigitalPin.P5,
    true,
    false,
    true
    )
    basic.pause(2000)
    return "T:" + ("" + dht11_dht22.readData(dataType.temperature)) + ";H:" + ("" + dht11_dht22.readData(dataType.humidity))
}
let recu = ""
serial.redirectToUSB()
basic.forever(function () {
    recu = serial.readUntil(serial.delimiters(Delimiters.Pipe))
    basic.showString(recu)
    if (recu == "Alarme") {
        Alarme_sonore()
        Ouvrir_volet()
    } else if (recu == "Haute Chaleur") {
        Ouvrir_volet()
        Activer_moteur()
    } else if (recu == "Eteindre") {
        Eteindre_lumière()
    } else if (recu == "Basse Chaleur") {
        Basse_chaleur()
    } else if (recu == "Gaz") {
        Ouvrir_volet()
        Alarme_sonore()
    } else if (recu == "recup_g") {
        serial.writeLine("" + (gaz_fumée()))
    } else if (recu == "recup_m") {
        serial.writeLine("" + (mouv()))
    } else if (recu == "recup_v") {
        serial.writeLine("" + (vapeur()))
    } else {
        serial.writeLine("" + (temp_hum()))
    }
    basic.pause(1000)
})
