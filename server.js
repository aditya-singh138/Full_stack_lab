
const http = require('http');
const fs = require('fs');
const os = require('os');

const PORT = 3000;
const FILE = 'visitors.log';
const BACKUP = 'backup.log';

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/updateUser') {
        const log = `Visitor at ${new Date().toISOString()}\n`;

        fs.appendFile(FILE, log, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error writing log");
            }
            res.end("Visitor logged successfully");
        });
    }


    else if (req.method === 'GET' && req.url === '/saveLog') {
        fs.readFile(FILE, 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error reading file");
            }
            res.end(data);
        });
    }


    else if (req.method === 'POST' && req.url === '/backup') {
        fs.readFile(FILE, (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error reading original file");
            }

            fs.writeFile(BACKUP, data, (err) => {
                if (err) {
                    res.writeHead(500);
                    return res.end("Error creating backup");
                }
                res.end("Backup created successfully");
            });
        });
    }


    else if (req.method === 'GET' && req.url === '/clearLog') {
        fs.writeFile(FILE, '', (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error clearing file");
            }
            res.end("Log cleared");
        });
    }


    else if (req.method === 'GET' && req.url === '/serverInfo') {
        const info = {
            platform: os.platform(),
            cpuArch: os.arch(),
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            uptime: os.uptime(),
            hostname: os.hostname()
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(info));
    }

    
    else {
        res.writeHead(404);
        res.end("Route not found");
    }
});


server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
