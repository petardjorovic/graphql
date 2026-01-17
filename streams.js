// readable -> use for read
// writeable -> use for write
// duplex -> can be used for both read and write (TCP socket)
// transform -> zliv steams

const fs = require('fs');
const zlib = require('zlib');
const crypto = require('crypto');  // compression gzip
const { Transform } = require('stream');

class EncryptStream extends Transform {
    constructor(key, vector) {
        super()
        this.key = key;
        this.vector = vector;
    }

    _transform(chunk, encoding, callback) {
        const cipher = crypto.createCipheriv('aes-256-cbc', this.key, this.vector);
        const encrypted = Buffer.concat([cipher.update(chunk), cipher.final()]); // ecrypt the chunk data
        this.push(encrypted);
        callback();
    }
}

const key = crypto.randomBytes(32)
const vector = crypto.randomBytes(16)

const rs = fs.createReadStream('input.txt');

const compressGzip = zlib.createGzip();

const ecryptedStream = new EncryptStream(key, vector);

const ws = fs.createWriteStream('output.txt.gz.enc');

// read -> compress -> encrypt -> write

rs.pipe(compressGzip).pipe(ecryptedStream).pipe(ws);

console.log('Streaming -> compressing -> encrypting -> wriing data');



