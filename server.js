import Fastify from 'fastify'
import fastifyCors from '@fastify/cors'
import fastifyStatic from '@fastify/static'
import { fileURLToPath } from 'url'
import { join, dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = Fastify()

app.register(fastifyCors, {
  origin: process.env.CORS_ORIGIN ?? '*'
})

app.register(fastifyStatic, {
  root: join(__dirname, 'dist'),
  prefix: '/',
})

app.setNotFoundHandler((_req, reply) => {
  reply.sendFile('index.html')
});

app.get('*', (req, reply) => {
  reply.sendFile('index.html')
})

const port = process.env.PORT ? Number(process.env.PORT) : 3000
const host = process.env.HOST ?? '0.0.0.0'

app.listen({ port, host }, (err) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
  console.log(`Server running at http://${host}:${port}`)
})
