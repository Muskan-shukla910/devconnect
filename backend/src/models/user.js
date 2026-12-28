const mongoose = require("mongoose");
const validator=require("validator");
const UserShcema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
        minLength: 4,
        maxLength: 50,
    },
    lastName: {
        type: String,
        trim: true,
        minLength: 2,
        maxLength: 12,
    },
    about: {
        type: String,
        default: "This is my default bio",
        minLength: 4,
        maxLength: 100,
    },
    skills: {
        type:[String],
        default:[],
    },
    profileURL: {
        type: String,
        default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKQ6TQvhYZuzj9Jz59tJgPAFnQuMEhGTXK82NJCOCo_A&s=10",
        validate(value){
            if(! validator.isURL(value)){
                throw new Error ("Url must be real")
            }
        }
    },
    gender: {
        type: String,
        validate(value) {
            if (!["male", "female", "others"].includes(value)) {
                throw new Error("Gender data is not valid");
            }
        }
    },
    age: {
        type: Number,
        min: 18,
        max: 100,
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        lowercase: true,
        validate(value){
            if(! validator.isEmail(value)){
                throw new Error ("Invalid email address shcema",+value);
            }
        }
    },
    password: {
        type: String,
        required: true,
        min: 8,
        max: 12,
        validate(value){
            if(! validator.isStrongPassword(value)){
                throw new Error ("password must have a uppercase ,lowercase and a special character and number strong,")
            }
        }
    }
}, { timestamps: true });
const User = mongoose.model("User", UserShcema);
module.exports = { User };