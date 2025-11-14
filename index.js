 const express =  require("express")
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());


app.get("/health", (req,res)=> {
	   res.send("hellow world");

} )



app.listen(4000, () =>{
		console.log("the server is running on port 4000") ; 
})

