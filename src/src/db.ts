import mongoose,{model,Schema} from "mongoose"
mongoose.connect("mongodb://127.0.0.1:27017/projects")
const UserSchema = new Schema({

    Username:{type: String,unique:true},
    password:String
})

export const UserModel = model ("User",UserSchema);

