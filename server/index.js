import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { getLeadModel } from './models/Lead.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001
const MONGODB_URI = process.env.MONGODB_URI || ''
const ADMIN_KEY = process.env.ADMIN_KEY || 'dev-admin-key'

app.use(cors())
app.use(express.json())

const memoryLeads = []
let dbReady = false

async function initDb() {
  if (!MONGODB_URI) {
    console.log('No MONGODB_URI — using in-memory lead store')
    return
  }
  try {
    await mongoose.connect(MONGODB_URI)
    dbReady = true
    console.log('MongoDB connected')
  } catch (e) {
    console.error('MongoDB connection failed, using memory store:', e.message)
  }
}

async function saveLead(doc) {
  if (dbReady) {
    const Lead = getLeadModel()
    const created = await Lead.create(doc)
    return { id: created._id.toString(), stored: 'mongo' }
  }
  const row = { _id: String(Date.now()), ...doc, createdAt: new Date() }
  memoryLeads.push(row)
  return { id: row._id, stored: 'memory' }
}

app.post('/api/leads', async (req, res) => {
  try {
    const body = req.body || {}
    const { type, name, phone, city, vehicle, vehicleSlug, category, ...rest } =
      body
    if (!type) {
      return res.status(400).json({ success: false, message: 'type required' })
    }
    const result = await saveLead({
      type,
      name,
      phone,
      city,
      vehicle,
      vehicleSlug,
      category,
      meta: Object.keys(rest).length ? rest : undefined,
    })
    res.json({ success: true, ...result })
  } catch (e) {
    res.status(500).json({ success: false, message: e.message })
  }
})

app.get('/api/admin/leads', async (req, res) => {
  const key = req.headers['x-admin-key']
  if (key !== ADMIN_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized' })
  }
  try {
    if (dbReady) {
      const Lead = getLeadModel()
      const list = await Lead.find().sort({ createdAt: -1 }).lean().limit(500)
      return res.json({ success: true, leads: list, source: 'mongo' })
    }
    res.json({
      success: true,
      leads: [...memoryLeads].reverse(),
      source: 'memory',
    })
  } catch (e) {
    res.status(500).json({ success: false, message: e.message })
  }
})

app.get('/api/health', (_, res) => {
  res.json({ ok: true, mongo: dbReady })
})

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`AutoBazar API http://localhost:${PORT}`)
  })
})
