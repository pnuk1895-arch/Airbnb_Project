const jwt=require("jsonwebtoken")

async function genToken(userId ,userEmail){

    try{    
        const token=await jwt.sign({userId,userEmail},process.env.jwt_secret,{expiresIn:"7d"})
        return {success:true,message:token}
    }catch(error){
    
        return {success:false,message:error}
    }
}

module.exports=genToken