const { default: mongoose } = require("mongoose");

const connectDb = async ()=>{
   try {
    await mongoose.connect("mongodb+srv://ranesakshi272_db_user:cohort123@cluster-cluster.fhfiptf.mongodb.net/");
    console.log("mongodb connected");

   } catch (error) {
    console.log("error while connecting db", error);
   }
};

module.exports = connectDb;