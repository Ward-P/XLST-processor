/**
 * XSLT Workbench - Node.js Development Server
 * 
 * A simple HTTP server for running the XSLT Workbench locally.
 * 
 * Usage:
 *   node serve.js [port] [--dark]
 * 
 * Examples:
 *   node serve.js              # Start on port 8000 (light mode)
 *   node serve.js 3000         # Start on port 3000
 *   node serve.js --dark       # Start with dark mode
 *   node serve.js 8080 --dark  # Port 8080 with dark mode
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Parse command line arguments
const args = process.argv.slice(2);
let PORT = 8000;
let THEME = 'light';

args.forEach(arg => {
    if (arg === '--dark' || arg === '-d') {
        THEME = 'dark';
    } else if (arg === '--light' || arg === '-l') {
        THEME = 'light';
    } else if (!isNaN(parseInt(arg))) {
        PORT = parseInt(arg);
    }
});

// MIME types for common files
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.xml': 'application/xml',
    '.xsl': 'application/xml',
    '.xslt': 'application/xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain',
    '.zip': 'application/zip'
};

// Get the directory where this script is located
const SCRIPT_DIR = __dirname;

// Create HTTP server
const server = http.createServer((req, res) => {
    // Parse URL
    let urlPath = req.url.split('?')[0];
    
    // Default to index.html
    if (urlPath === '/') {
        urlPath = '/index.html';
    }
    
    // Build file path
    const filePath = path.join(SCRIPT_DIR, urlPath);
    
    // Security: prevent directory traversal
    if (!filePath.startsWith(SCRIPT_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }
    
    // Get file extension
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    
    // Read and serve the file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File not found: ' + urlPath);
            } else {
                res.writeHead(500);
                res.end('Server error: ' + err.code);
            }
            console.log(`[${new Date().toISOString()}] ${req.method} ${urlPath} - ${err.code}`);
            return;
        }
        
        // Set headers
        res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': data.length,
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': '*'
        });
        
        res.end(data);
        console.log(`[${new Date().toISOString()}] ${req.method} ${urlPath} - 200`);
    });
});

// Handle server errors
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`\nError: Port ${PORT} is already in use.`);
        console.log(`\nOptions:`);
        console.log(`  1. Use a different port: node serve.js ${PORT + 1}`);
        console.log(`  2. Kill the process using port ${PORT}:`);
        console.log(`     Windows: netstat -ano | findstr :${PORT}`);
        console.log(`              taskkill /PID <pid> /F`);
        console.log(`     Linux:   lsof -i :${PORT} && kill -9 <pid>`);
        process.exit(1);
    } else {
        throw err;
    }
});

// Start server
server.listen(PORT, () => {
    const url = `http://localhost:${PORT}?theme=${THEME}`;
    const themeIcon = THEME === 'dark' ? '🌙' : '☀️';
    
    console.log('');
    console.log('============================================================');
    console.log('         XSLT Workbench Development Server (Node.js)');
    console.log('============================================================');
    console.log(`  🌐 URL:   http://localhost:${PORT}`);
    console.log(`  ${themeIcon} Theme: ${THEME}`);
    console.log(`  📁 Dir:   ${SCRIPT_DIR}`);
    console.log('------------------------------------------------------------');
    console.log('  Features:');
    console.log('    • Drag & drop XML/XSLT files');
    console.log('    • Multi-step XSLT transformations (1-5 steps)');
    console.log('    • ZIP batch processing');
    console.log('    • Dark/Light theme toggle');
    console.log('------------------------------------------------------------');
    console.log('  Press Ctrl+C to stop the server');
    console.log('============================================================');
    console.log('');
    
    // Open browser
    console.log(`🚀 Opening browser to ${url}`);
    openBrowser(url);
    
    console.log('\n📋 Request log:');
    console.log('------------------------------------------------------------');
});

// Open browser cross-platform
function openBrowser(url) {
    const platform = process.platform;
    let command;
    
    if (platform === 'win32') {
        command = `start "" "${url}"`;
    } else if (platform === 'darwin') {
        command = `open "${url}"`;
    } else {
        command = `xdg-open "${url}"`;
    }
    
    exec(command, (err) => {
        if (err) {
            console.log('Could not open browser automatically. Please open:', url);
        }
    });
}

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\n👋 Server stopped.');
    process.exit(0);
});
