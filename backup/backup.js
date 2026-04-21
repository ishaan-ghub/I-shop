// require('dotenv').config();
import express, { json, urlencoded } from 'express';
import cors from 'cors';
const app = express()
import datas from './data.js';

app.use(cors())
app.use(json())
app.use(urlencoded({extended:true}))

app.get("/backupAPI", (_req, res)=>{
    try {
        const response = datas
        res.json(response)
    } catch (error) {
        res.json("no data found")
        console.log(error)
    }
})

const port = 4000;

app.listen(port, () => {
    console.log("server connected...");
    console.log(`server running at: http://localhost:${port}`);
})
