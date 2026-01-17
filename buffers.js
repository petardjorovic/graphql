// objects -> handle binary data
// file system operations, cryptography, image proccessing 

const {Buffer} = require('buffer');

const bufferOne = Buffer.alloc(10); // 
console.log(bufferOne);

const bufferfromString = Buffer.from('Hello');
console.log(bufferfromString);

const bufferFromArrayOfIntegers = Buffer.from([1,2,3,4,5,0])
console.log(bufferFromArrayOfIntegers);

bufferOne.write('Petar')
console.log('After writing Node JS to bufferOne ',bufferOne.toString());

console.log(bufferfromString[0]);

console.log(bufferfromString.slice(0,3));

const concatBuffers = Buffer.concat([bufferfromString, bufferFromArrayOfIntegers])
console.log(concatBuffers);
console.log(concatBuffers.toJSON());
