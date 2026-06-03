const User = require('../models/User');
const jwt = require('jsonwebtoken');

const { OAuth2Client } = require('google-auth-library');

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

exports.googleLogin = async (req, res) => {
    try{

        const { token } = req.body;

        const ticket = await client.verifyIdToken({
            idToken : token,
            audience : process.env.GOOGLE_CLIENT_ID
        });

        const { name, email, picture, sub } = ticket.getPayload(); // sub is the unique identifier for the user provided by Google

        let user = await User.findOne({ email});

        if(!user){
            console.log("User Found:", user);
            user = await User.create({
                googleId : sub,
                name,
                email,
                picture
            });
            console.log("New User Created");
        }

        const jwtToken = jwt.sign(
            {
                id : user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn : '7d'
            }
        );
        
        res.json({
            success : true,
            token : jwtToken,
            user : {
                name : user.name,
                email : user.email,
                picture : user.picture
            }
        });

        }catch(err){
            res.status(500).json({
                success : false,
                message : err.message,
            });
        }
    };