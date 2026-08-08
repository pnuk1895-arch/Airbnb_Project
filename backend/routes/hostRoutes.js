const express = require("express")
const { SubmitHomeData }= require("../controllers/hostControllers")
const filterId =require("../middleware/filterId")

const hostRoutes=express.Router()

hostRoutes.post("/AddHome", filterId, SubmitHomeData )

module.exports=hostRoutes


