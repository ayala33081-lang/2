const startTime=Date.now();
const fs = require ('node:fs');
const about =fs.readFileSync('about.txt','utf8');
const part6=fs.readFileSync('part6.txt','utf8');
const part8=fs.readFileSync('part8.txt','utf8');

console.log('about',about.length);
console.log('part6',part6.includes('פרק ו'));
console.log('part8',part8.includes('פרק א'));

const endTime = Date.now();
const totalTime = endTime - startTime;
console.log(`התוכנית לקחה ${totalTime} מילישניות`);