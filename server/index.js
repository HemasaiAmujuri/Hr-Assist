import express from 'express'
import  router  from './controllers/geminiApi.js'

const  app = express()

app.use(express.json());

const PORT = process.env.PORT || 5000

app.use("/api", router)

app.listen(PORT,() => {
   console.log(`Server running on port ${PORT}`);
})