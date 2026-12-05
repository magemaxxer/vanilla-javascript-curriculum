// Attempt 1

let bpmValue = 160;

let beatDuration = 60000/bpmValue;

console.log(beatDuration)

bpmValue = 180;

beatDuration = 60000/bpmValue

console.log(beatDuration)

// Attempt 2

function calculateBeatDuration() {
    console.log(`This beat duration is: ${60000/bpmValue} milliseconds`)
}

bpmValue = 155;

calculateBeatDuration()

bpmValue = 195;

calculateBeatDuration()

// Attempt 3

function beatDurationCalculation (bpm) {
    console.log(`The beat duration in this song is ${60000/bpm} milliseconds`)
}

beatDurationCalculation(120)