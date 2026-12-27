def Ouvrir_volet():
    pins.servo_write_pin(AnalogPin.P9, 180)
def Alarme_sonore():
    music.play(music.builtin_playable_sound_effect(soundExpression.twinkle),
        music.PlaybackMode.UNTIL_DONE)
    basic.pause(1000)
    music.stop_melody(MelodyStopOptions.ALL)
def Activer_moteur():
    pins.digital_write_pin(DigitalPin.P12, 1)
def Fermer_volet():
    pins.servo_write_pin(AnalogPin.P9, 0)
def Eteindre_lumière():
    pins.digital_write_pin(DigitalPin.P16, 1)
def gaz():
    return "" + str(pins.digital_read_pin(DigitalPin.P1)) + "|"
def mouv():
    return "" + str(pins.digital_read_pin(DigitalPin.P15)) + "|"
def Basse_chaleur():
    pins.digital_write_pin(DigitalPin.P12, 0)
def temp_hum():
    led.plot(0,0)
    dht11_dht22.query_data(DHTtype.DHT11, DigitalPin.P5, True, False, False)
    led.unplot(0,0)
    return "T:" + ("" + str(dht11_dht22.read_data(dataType.TEMPERATURE))) + ";H:" + ("" + str(dht11_dht22.read_data(dataType.HUMIDITY))) + "|"

recu = ""
serial.redirect_to_usb()
serial.set_rx_buffer_size(64)
music.set_volume(255)

def on_data_received():
    global recu
    recu = serial.read_until(serial.delimiters(Delimiters.PIPE))
    if recu == "Alarme":
        Alarme_sonore()
        Ouvrir_volet()
    elif recu == "Eteindre":
        Eteindre_lumière()
    elif recu == "Basse Chaleur":
        Basse_chaleur()
    elif recu == "Gaz":
        Ouvrir_volet()
        Alarme_sonore()
    elif recu == "recup_g":
        serial.write_string("G;" + gaz())
    elif recu == "recup_m":
        serial.write_string("M:" + mouv())
    elif recu == "recup_th":
        serial.write_string("" + (temp_hum()))
    else:
        basic.pause(10)
serial.on_data_received(serial.delimiters(Delimiters.PIPE), on_data_received)


