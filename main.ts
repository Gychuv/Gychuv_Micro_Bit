input.onButtonPressed(Button.AB, function () {
    basic.showString(control.deviceName())
    basic.pause(1000)
    basic.showString("" + control.deviceSerialNumber())
    basic.pause(2000)
    basic.showNumber(run_times)
})
function Wireless_Transmission () {
    radio.setGroup(216)
    radio.setFrequencyBand(30)
    radio.sendNumber(123)
    radio.sendString("OK")
}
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
let run_times = 0
Gychuv()
control.inBackground(function () {
    input.calibrateCompass()
    while (true) {
        run_times = input.runningTime()
        pauseUntil(() => input.buttonIsPressed(Button.A))
        pauseUntil(() => input.buttonIsPressed(Button.B))
        pauseUntil(() => input.buttonIsPressed(Button.AB))
    }
})
