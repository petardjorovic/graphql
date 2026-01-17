//* OVO SU FAZE EVENT LOOP-a U NODE JS
// timers -> pending callback -> idle, prepare -> poll -> check -> close callback

const fs = require('fs');
const crypto = require('crypto');


console.log('number 1. action');

setTimeout(() => {
    console.log('set timeout number 2. action', '(macrotask)');
}, 0);

setImmediate(() => {
    console.log('set immediate number 3. action', '(macrotask)');
});

Promise.resolve().then(() => {
    console.log('promise number 4. action', '(microtask)');
});

fs.readFile(__filename, (err, data) => {
    console.log('readfile number 5. action', '(I/O callback)');
})

crypto.pbkdf2('secret','salt', 10000, 64, 'sha512', (err,key) => {
    if(err) throw err;
    console.log('crypto.pbkdf2 operation complete number 6. action', '(macrotask cpu intensive)');
})

process.nextTick(() => {
    console.log('process.nextTick number 7. action', '(microtask)');
})

console.log('number 8. action');







