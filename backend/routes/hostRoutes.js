const express= require("express")
const { SubmitHomeData }= require("../controllers/hostControllers")

const hostRoutes=express.Router()

hostRoutes.post("/AddHome", SubmitHomeData )

module.exports=hostRoutes