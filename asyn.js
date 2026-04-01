console.log('I am the first output');

setTimeout(() => {
    console.log('I am the timer');
})

console.log('I am the second output');
console.log('I am the third output');

//Time and Date
function clock() {
    const today = new Date;
    
    // const hour = today.getHours();
    // const minute = today.getMinutes();
    // const second = today.getSeconds();
    
    // document.getElementById('timer').innerHTML += hour + ":" + minute + ":" + second;

    document.getElementById('timer').innerHTML = today.toLocaleTimeString();
}

setInterval(() => {
    clock();
}, 1000);


let count = 30;

setInterval(() => {
    if (count >= 0) {
        console.log(count--);
    }
}, 1000);