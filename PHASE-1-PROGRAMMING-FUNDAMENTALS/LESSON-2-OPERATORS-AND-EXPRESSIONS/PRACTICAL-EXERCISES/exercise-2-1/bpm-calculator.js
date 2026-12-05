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

bpmValue = 195;

calculateBeatDuration()


// Fastest version

const calculateBeatDuration = (bpm) => {
  if (typeof bpm !== 'number' || bpm <= 0) {
    throw new Error('BPM must be a positive number');
  }
  return 60000 / bpm;
};

const duration = calculateBeatDuration(195);
console.log(`This beat duration is: ${duration.toFixed(2)} milliseconds`);
// Output: This beat duration is: 307.69 milliseconds


/* This passes bpm as a parameter so it doesn't need to be called outside the function
   It also returns the result so I can display it in a webpage, pass it to another calculation or log it when needed
   Finally, it guards against invalid input and avoids long repeating decimals  */