const ListingHomeclass = require("../model/hostListedHome")

async function SubmitHomeData(req, res) {

    console.log("backendForm", req.body)
    console.log("decoded id and email", req.user)
    try {
        const { userId, userEmail } = req.user;
        const FormData = req.body;
        const listedHome = await ListingHomeclass.create(
            {
                owner: {
                    ownerId:userId,
                    ownerEmail:userEmail,
                    ownername:FormData.hostName
                },
                title:FormData.title,
                location:FormData.location, 
                price:FormData.price,
                guests:FormData.guests, 
                bedroom:FormData.bedrooms, 
                beds:FormData.beds, 
                baths:FormData.baths, 
                description:FormData.description,
                amenities: {
                    ac:FormData.amenities.ac ==="on",
                    dryer:FormData.amenities.dryer ==="on",
                    heating:FormData.amenities.heating ==="on",
                    kitchen:FormData.amenities.kitchen ==="on", 
                    tv:FormData.amenities.tv ==="on",
                    washer:FormData.amenities.washer ==="on", 
                    wifi:FormData.amenities.wifi ==="on",
                    workspace:FormData.amenities.workspace ==="on"
                }
            }
        )
        res.status(200).json(
            {
                success:true,
                message:"list home saved"
            }
        )
    } catch (error) {
        console.log(`error while listed home submission ${error}`)
        res.status(400).json(
            {
                success:false,
                message:"listed home data didn't save successfully, try again "
            }
            
        )
    }


}

module.exports = {
    SubmitHomeData
}