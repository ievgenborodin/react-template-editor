const { createServer } = require('node:http')
const { readFile, stat } = require('node:fs/promises')
const { extname, join, normalize, resolve, sep } = require('node:path')

const root = resolve(__dirname, 'public')
const port = Number(process.env.PORT) || 8000
const types = {
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.ico': 'image/x-icon',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.js': 'text/javascript; charset=utf-8',
    '.map': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain; charset=utf-8'
}

createServer(async (req, res) => {
    try {
        const url = new URL(req.url, `http://${req.headers.host}`)
        let pathname = decodeURIComponent(url.pathname)
        if (pathname.endsWith('/')) {
            pathname += 'index.html'
        }

        const filePath = normalize(join(root, pathname))
        if (filePath !== root && !filePath.startsWith(root + sep)) {
            res.writeHead(403).end('Forbidden')
            return
        }

        const info = await stat(filePath)
        const target = info.isDirectory() ? join(filePath, 'index.html') : filePath
        const body = await readFile(target)
        res.writeHead(200, {
            'Content-Type': types[extname(target)] || 'application/octet-stream'
        })
        res.end(body)
    } catch {
        res.writeHead(404).end('Not found')
    }
}).listen(port, () => {
    console.log(`Template Editor running at http://localhost:${port}`)
})
