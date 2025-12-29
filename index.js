const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    

    let filePath;

    console.log('Switch');
    switch (req.url) {
        case '/':
            filePath = 'index.html';
            break;
        case '/about.html':
            filePath = 'about.html';
            break;
        case '/contact-me.html':
            filePath = 'contact-me.html';
            break;
        default: 
            filePath = '404.html';
    }

    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500);
            res.end('Server Error');
            return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    });
    
})

server.listen(8080);