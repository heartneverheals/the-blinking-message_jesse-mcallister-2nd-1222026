input.onButtonPressed(Button.A, function () {
    timer = randint(5, 15)
    basic.showLeds(`
        . # . # .
        # . # . #
        . # . # .
        # . # . #
        . # . # .
        `)
    while (timer) {
        timer += -1
        basic.pause(1000)
    }
    while (true) {
        basic.showLeds(`
            . # # # .
            # . # . #
            # # # # #
            . # . # .
            . # . # .
            `)
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
            `)
    }
})
function doSomething () {
	
}
gamerbit.onEvent(GamerBitPin.P11, GamerBitEvent.Click, function () {
    music.play(music.stringPlayable("B E - C5 A G - - ", sonar.ping(
    DigitalPin.P0,
    DigitalPin.P0,
    PingUnit.MicroSeconds
    )), music.PlaybackMode.UntilDone)
    record.playAudio(record.BlockingState.Blocking)
})
let list: Image = null
let timer = 0
basic.showLeds(`
    . # . # .
    # # # # #
    # # # # #
    . # # # .
    . . # . .
    `)
basic.showLeds(`
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    `)
basic.forever(function () {
    serial.redirectToUSB()
    record.setSampleRate(11000)
    record.playAudio(record.BlockingState.Blocking)
    pins.analogWritePin(AnalogPin.P0, 1023)
    control.raiseEvent(
    EventBusSource.MICROBIT_ID_BUTTON_AB,
    EventBusValue.MICROBIT_ACCELEROMETER_EVT_DATA_UPDATE
    )
    turtle.forward(1)
    turtle.back(1)
    turtle.turnRight()
    turtle.turnRight()
})
control.inBackground(function () {
    serial.redirect(
    SerialPin.P0,
    SerialPin.P1,
    BaudRate.BaudRate115200
    )
    list = images.createBigImage(`
        # # # . . # . # . .
        . # . . # # # # # .
        . # . . # # # # # .
        # # # . . # # # . .
        . . . . . . # . . .
        `)
})
