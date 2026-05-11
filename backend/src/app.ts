import express from 'express'
import cors from 'cors'
import routes from './routes'
import { errorHandler } from './middlewares/errorHandler'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use('/api', routes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Bola & Traço API' })
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Bola & Traço API running on http://localhost:${PORT}`)
})

export default app
