let score = 0

basic.showIcon(IconNames.Happy)

input.onGesture(Gesture.Shake, function () {
    let n = randint(1, 6)
    basic.showNumber(n)
    if (n == 6) {
        music.baDing.play()
        score += 1
    }
})

input.onButtonPressed(Button.A, function () {
    basic.showString("S")
    basic.showNumber(score)
})

input.onButtonPressed(Button.B, function () {
    score = 0
    basic.showIcon(IconNames.Happy)
})