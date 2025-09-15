import { connect } from "mongoose";

export const connectToDatabase = async () => {
  try {
    await connect(process.env.MONGO_URI!);
    console.log("Connected to database");
  } catch (err) {
    console.error(err);
  }
};
