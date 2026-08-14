import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            unique: true,
            required :true,

        },
        firstname: {
            type: String,
            required:true,
        },
        Lastname: {
            type: String,
            required:true,
        },
        password: {
            type: String,
            required:true,
        },
        isAdmin: {
            type: Boolean,
            required:true,
            default:false,
        },
        isBlock: {
            type: Boolean,
            required:true, 
            default: false,

        },
        isemailVerify: {
            type: Boolean,
            required:true,
            default: false,
        },
        image: {
            type: String,
            required:true,
            default: "/default.profile.png",
        }


    }
)
const User = mongoose.model('User', userSchema);

export default User;