const express=require("express")
const { submitSignUp, 
        submitLogin,
        logout,
        getCurrentUser }=require("../controllers/userControllers")


const userRoute=express.Router()

userRoute.post("/submit:signUp", submitSignUp )
userRoute.post("/login", submitLogin)
userRoute.get("/Logout", logout)
userRoute.get("/currentUser",getCurrentUser)


module.exports=userRoute