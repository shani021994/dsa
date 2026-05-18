function takeShower() {
    console.log("shower")
    return "take shower"
}

function eatBreakFast() {
     console.log("eating")
    return "eating in process"
}

function cookFood() {
     console.log("cooking")
    return "cooking"
}


function wakeUp() {
    takeShower();
    cookFood();
    eatBreakFast()
}

wakeUp()