const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    
    googleId : String,
    name : String,
    email : {
        type : String,
        unique : true
    },
    picture : String
},
{
    timestamps : true
});

module.exports = mongoose.model('User', UserSchema); // 'User' is the name of the collection in MongoDB, and userSchema is the schema we defined above. 
// it will create a new collection called 'User' in MongoDB, and we can use this model to interact with that collection.