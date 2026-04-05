import mongoose from "mongoose";
const connectDB=()=>{
    mongoose.connect('mongodb://localhost:27017/personsDB')
        .then(()=>console.log('Connected to personsDB'))
        .catch((err)=>console.log(err))
}
export default connectDB;