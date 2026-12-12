serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    cmd = serial.readUntil(serial.delimiters(Delimiters.NewLine))
    if (cmd == "on") {
        pins.digitalWritePin(DigitalPin.P0, 1)
        basic.showIcon(IconNames.Yes)
    } else if (cmd == "off") {
        pins.digitalWritePin(DigitalPin.P0, 0)
        basic.showIcon(IconNames.No)
    }
})
let cmd = ""
serial.redirectToUSB()
pins.digitalWritePin(DigitalPin.P0, 0)
basic.forever(function () {
	
})
