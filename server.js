// * -------- Import Section --------
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";

// * -------- Import Routers --------
import trackRouter from "./controllers/tracks.js";

// * -------- Const Section --------
const app = express();
const port = process.env.PORT || 3000;

// * -------- Middleware Section --------
app.use(express.json());
app.use(morgan("dev"));

// * -------- Routes Section --------
app.use("/api/tracks", trackRouter);

// * -------- Server Section --------
/* mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
}); */

const startServers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(`🔒 Database connected`);
    app.listen(port, () =>
      console.log(`🚀 Server up and running on port ${port}`)
    );
  } catch (error) {
    console.log(error);
  }
};
startServers();
