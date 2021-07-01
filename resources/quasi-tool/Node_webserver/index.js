var fs = require('fs'),
    express = require('express'),
    app = express(),
    https = require('https'),
    server = https.createServer({
        key: fs.readFileSync('./key.pem'),
        cert: fs.readFileSync('./cert.pem'),
        passphrase: 'qwerty123'
    }, app),
    mainConfig = require('./config/main.js');
app.use(express.static(mainConfig.staticPath));

app.use(function (req, response) { //redirect all other requests to index.html
    fs.readFile(mainConfig.staticPath+'index.html', function(err, data){
        if(err){
            console.log(err);
            response.writeHead(500, { "Content-Type": "text/plain" });
            response.end('No index.html file');
        }else{
            response.writeHead(200, { "Content-Type": "text/html" });
            response.end(data);
        }
    });
});
server.listen(mainConfig.port, function(){
    console.log('We are live on ' + mainConfig.port);
});