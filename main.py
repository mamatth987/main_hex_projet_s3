def Ouvrir_volet():
    pins.servo_write_pin(AnalogPin.P9, 180)
def Alarme_sonore():
    music.play(music.builtin_playable_sound_effect(soundExpression.giggle),
        music.PlaybackMode.UNTIL_DONE)
    basic.pause(1000)
    music.stop_melody(MelodyStopOptions.ALL)
def Activer_moteur():
    pins.digital_write_pin(DigitalPin.P14, 1)
def Fermer_volet():
    pins.servo_write_pin(AnalogPin.P9, 0)
def Eteindre_lumière():
    pins.digital_write_pin(DigitalPin.P14, 1)
def mouv():
    return pins.digital_read_pin(DigitalPin.P15)
def Basse_chaleur():
    pins.digital_write_pin(DigitalPin.P14, 0)
def vapeur():
    return pins.analog_read_pin(AnalogReadWritePin.P0)
def gaz_fumée():
    return pins.digital_read_pin(DigitalPin.P1)
def temp_hum():
    dht11_dht22.query_data(DHTtype.DHT11, DigitalPin.P5, True, False, True)
    basic.pause(2000)
    return "T:" + str(dht11_dht22.read_data(dataType.TEMPERATURE)) + ";H:" + str(dht11_dht22.read_data(dataType.HUMIDITY))
recu = ""
serial.redirect_to_usb()

def on_forever():
    global recu
    recu = serial.read_until(serial.delimiters(Delimiters.PIPE))
    basic.show_string(recu)
    if recu == "Alarme":
        Alarme_sonore()
        Ouvrir_volet()
    elif recu == "Haute Chaleur":
        Ouvrir_volet()
        Activer_moteur()
    elif recu == "Eteindre":
        Eteindre_lumière()
    elif recu == "Basse Chaleur":
        Basse_chaleur()
    elif recu == "Gaz":
        Ouvrir_volet()
        Alarme_sonore()
    else:
        serial.write_line("" + (temp_hum()))
    basic.pause(1000)
basic.forever(on_forever)
