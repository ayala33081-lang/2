const fs = require ('node:fs');
fs.readFile('about.txt','utf8',(err,content)=>{
    if(err){
        console.log('error!!!');
    }
    else{
        console.log('about',content.length);
    }    
});
fs.readFile('part6.txt','utf8',(err,content)=>{
    if(err){
        console.log('error!!!');
    }
    else{
        console.log('part6',content.includes('פרק ו'));
    }    
});
fs.readFile('part8.txt','utf8',(err,content)=>{
    if(err){
        console.log('error!!!');
    }
    else{
        console.log('part8',content.includes('פרק א'));
    }    
});

fs.readFile('part.txt','utf8',(err,content)=>{
    if(err){
        console.log('error!!!');
    }
    else{
        console.log('part',content.includes('פרק א'));
    }    
});
