import path from 'node:path'
import fs from 'node:fs'
import express from 'express'
import cookieParser from 'cookie-parser'
import { config } from './config'
import { attachUser } from './auth'
import { authRouter } from './routes/auth'
import { progressRouter } from './routes/progress'
import './db'

const app = express()

app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())
app.use(attachUser)

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', authRouter)
app.use('/api', progressRouter)

// In production, serve the built SPA and fall back to index.html for client routes.
if (config.isProd) {
  const distDir = path.join(process.cwd(), 'dist')
  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir))
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'))
    })
  } else {
    console.warn('[server] dist/ not found - run `npm run build` before `npm start`.')
  }
}

app.listen(config.port, () => {
  console.log(`[server] listening on http://localhost:${config.port} (prod=${config.isProd})`)
})
