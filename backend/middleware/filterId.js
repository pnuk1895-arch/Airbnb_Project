const jwt=require("jsonwebtoken");

function filterId(req, res, next){

    const { token } = req.cookies
    console.log("token in filterId:",token)

    const decoded= jwt.verify(token, process.env.JWT_SECRET)
    console.log(`filterId token decoded:${decoded}`)

    req.user=decoded

    next()

}

module.exports=filterId