import express from 'express'
import mongoose from 'mongoose'

const frontendOrigin = process.env.FRONTEND_URL || 'http://localhost:5173'

const app = express()
app.use(express.json())
app.use((request, response, next) => {
  response.header('Access-Control-Allow-Origin', frontendOrigin)
  response.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  response.header('Access-Control-Allow-Headers', 'Content-Type')

  if (request.method === 'OPTIONS') {
    return response.sendStatus(204)
  }

  next()
})

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Conectado ao banco de dados Mongo"))
  .catch((error) => console.log(error))

  const usuarioSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    sexo: { type: String, required: true },
    dataNascimento: { type: Date, required: true },
    celular: { type: String, required: true, trim: true }
  },
  { timestamps: true }
)


const Usuario = mongoose.model('Usuario', usuarioSchema)




app.get('/usuarios', async (request, response) => {

  const usuariosDoBanco = await Usuario.find()


  response.json(usuariosDoBanco)

})


app.post('/usuarios', async (request, response) => {

   const usuarioCriado = await Usuario.create(request.body)

  response.json(usuarioCriado)

})



app.listen(5500, () => {
  console.log("Servidor rodando ok")
})

