import User from "../models/User.js";
import { Webhook } from "svix";

const clerkwebhooks = async () => {
    try {
        // create a svix instance with clerk webhook secret
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)

        // getting heders
        const headers = {
            "svix-id" : req.headers["svix-id"],
            "svix-timeStamp" : req.headers["svix-timeStamp"],
            "svix-signature" : req.headers["svix-signature"],
        }

        // verifing headers
        await whook.verify(JSON.stringify(req.body), headers)

        // getting data from req body
        const {data, type} = req.body

        const userData = {
            _id : data.id,
            email : data.email_address[0].email_address,
            username : data.first_name + " " + data.last_name,
            image : data.image_url,
        }

        // switch case for different events
        switch (type) {
            case "User.created":{
                await User.create(userData)
                break;
            }

            case "User.updated":{
                await User.findByIdAndUpdate(data.id, userData)
                break;
            }

            case "User.deleted":{
                await User.findByIdAndDeleted(data.id)
                break;
            }
        
            default:
                break;
        }
        res.json({sucess : true, message : "webhook received"})

    } catch (error) {
    console.log(error.message);
    res.json({sucess : false, message : error.message})
    }
}

export default clerkwebhooks