import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = process.env.PORT || 3001;
//const path = require('path')

app.use(express.json());
app.use(cors);


//routes
app.get('/', (req, res) => {
  res.send('Hello World!')
})
//error handling 

//server
app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`)
})
