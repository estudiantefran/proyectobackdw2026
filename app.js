//1 importar las dependencias necesarias

import express from 'express'
import dotenv from 'dotenv'
import { conectionMongo } from './src/config/dataBase.js'
import { userRouter } from './src/router/users.routers.js';
import { productsRouter } from './src/router/products.router.js';

// 2. crear las configuraciones necesarias
const app = express();//llamara express para crear la app
dotenv.config()//llamara dotenv para poder usar las variables de entorno .env
console.log("URL_MONGO =", process.env.URL_MONGO);
let port = process.env.PORT || 3000; //puede ser que el puerto no este definido en el .env, por eso se le asigna un valor por defecto
conectionMongo();//llamar el metodo de conexion
app.use(express.json());//permite recibir datos en formato json
//3.rutas

app.get('/', (req, res) => {
  res.send('nuestra back funciona correctamente ')
})
app.use("/usuario" ,userRouter);
app.use("/productos" ,productsRouter);
//4. ejecutar el servidor
app.listen(port, () => {
  console.log(`el servidor se esta ejecuntado en http://localhost:${port}`)
})