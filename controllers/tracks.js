import Track from "../models/track.js";
import express from "express";

const router = express.Router();

// * Create
// path:/api/tracks
router.post("", async (req, res) => {
  try {
    const track = await Track.create(req.body);
    return res.status(201).json(track);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// * Index
// path:/api/tracks
router.get("", async (req, res) => {
  try {
    const tracks = await Track.find();
    return res.json(tracks);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// * Show
// path:/api/tracks/:trackId
router.get("/:trackId", async (req, res) => {
  try {
    const track = await Track.findById(req.params.trackId);
    return res.json(track);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// * Update
// path://api/tracks/:trackId
router.put("/:trackId", async (req, res) => {
  try {
    //const track = await Track.findById(req.params.trackId);
    const updatedTrack = await Track.findByIdAndUpdate(
      req.params.trackId,
      req.body
    );
    return res.json(updatedTrack);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// * Delete
// path://api/tracks/:trackId
router.delete("/:trackId", async (req, res) => {
  try {
    //const track = await Track.findById(req.params.trackId);
    await Track.findByIdAndDelete(req.params.trackId); // await is important here! otherwise you can't really delete your track!!
    return res.status(204).send();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
export default router;
