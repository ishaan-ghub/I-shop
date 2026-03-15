// require('dotenv').config();
const express = require('express')
const cors = require('cors');
const app = express()
const datas = require('./data')

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/backupAPI",async (req, res)=>{
    try {
        const response = await datas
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
