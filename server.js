const express = require("express")
const app = express()
app.use(express.json())

app.use("/schedule",require("./routes/schedule"))
const PORT = 3000;

app.use((req,res) => {
    res.status(404).json({ message:"Route not found"});
});

app.listen(PORT,()=>{
    console.log(`Server runs on ${PORT}`)
});