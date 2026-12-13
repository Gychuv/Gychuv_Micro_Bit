def Wireless_Transmission():
    radio.set_group(216)
    radio.set_frequency_band(30)
    radio.send_number(123)
    radio.send_string("OK")

def on_button_pressed_a():
    basic.show_string("Gychuv")
    basic.clear_screen()
input.on_button_pressed(Button.A, on_button_pressed_a)

def Gychuv():
    basic.show_string("Gychuv")
    basic.pause(500)
    basic.show_leds("""
        # # # # #
        # . . . #
        # . # . #
        # . . . #
        # # # # #
        """)
    basic.clear_screen()
    basic.pause(1000)
    basic.show_leds("""
        . . # . .
        . # . . .
        # # # # #
        . # . . .
        . . # . .
        """)
    basic.pause(500)
    basic.show_leds("""
        . . # . .
        . . . # .
        # # # # #
        . . . # .
        . . # . .
        """)
    basic.clear_screen()
    basic.pause(500)
    basic.show_leds("""
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        """)
    basic.clear_screen()
    basic.pause(500)
    basic.show_leds("""
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        """)
    basic.clear_screen()

def on_button_pressed_ab():
    basic.show_string(control.device_name())
    basic.show_string("" + str(control.device_serial_number()))
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    basic.show_leds("""
        # # # # #
        # . . . #
        # . # . #
        # . . . #
        # # # # #
        """)
    basic.clear_screen()
input.on_button_pressed(Button.B, on_button_pressed_b)

Gychuv()