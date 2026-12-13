input.onButtonPressed(Button.AB, function () {
    basic.showString(control.deviceName())
    basic.showString("" + (control.deviceSerialNumber()))
})
input.onButtonPressed(Button.A, function () {
    basic.showString("Gychuv")
    basic.clearScreen()
})
function Gychuv () {
    basic.showString("Gychuv")
    basic.pause(500)
    basic.showLeds(`
        # # # # #
        # . . . #
        # . # . #
        # . . . #
        # # # # #
        `)
    basic.clearScreen()
    basic.pause(1000)
    basic.showLeds(`
        . . # . .
        . # . . .
        # # # # #
        . # . . .
        . . # . .
        `)
    basic.pause(500)
    basic.showLeds(`
        . . # . .
        . . . # .
        # # # # #
        . . . # .
        . . # . .
        `)
    basic.clearScreen()
    basic.pause(500)
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.clearScreen()
    basic.pause(500)
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.clearScreen()
}
function Wireless_Transmission () {
    radio.setGroup(216)
    radio.setFrequencyBand(30)
    radio.sendNumber(123)
    radio.sendString("OK")
}
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        # # # # #
        # . . . #
        # . # . #
        # . . . #
        # # # # #
        `)
    basic.clearScreen()
})
Gychuv()
