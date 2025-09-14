import mongoose from "mongoose";

const mongo_connection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("database connected");
  } catch (error) {
    console.log(error);
  }
};

export default mongo_connection