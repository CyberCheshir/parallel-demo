import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { tasks } from './api.mjs'

const page = readFileSync(new URL('./index.html', import.meta.url))
createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname === '/api/tasks') {
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify(tasks(url)))
  } else if (url.pathname === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    res.end(page)
  } else {
    res.writeHead(404).end()
  }
}).listen(4391, '127.0.0.1')
