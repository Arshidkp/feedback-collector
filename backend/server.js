// ============================================================
// server.js - The Backend Server
// ============================================================
// This file runs on Node.js and does 3 things:
//   1. Connects to MongoDB (our database)
//   2. Sets up API routes (URLs the frontend can call)
//   3.  for requests on port 5000
// ============================================================

// --- Step 1: Import the packages we need ---

// "express" helps us create a web server easily
const express = require("express");

// "mongoose" helps us talk to MongoDB
const mongoose = require("mongoose");

// "cors" allows our frontend (on a different port) to talk to this server
const cors = require("cors");


// --- Step 2: Create the Express app ---
const app = express();


// --- Step 3: Turn on middleware ---
// Middleware = code that runs on every request before our route code

// Allow requests from the frontend (Cross-Origin Resource Sharing)
app.use(cors());

// Automatically read JSON data sent in requests
app.use(express.json());


// --- Step 4: Connect to MongoDB ---
// Change this URL if you use MongoDB Atlas (cloud):
//   "mongodb+srv://username:password@cluster.mongodb.net/feedbackDB"
const mongoURL = "mongodb://localhost:27017/feedbackDB";

mongoose.connect(mongoURL)
  .then(() => {
    console.log("Connected to MongoDB!");
  })
  .catch((error) => {
    console.log("Could not connect to MongoDB:", error);
  });

// --- Step 5: Define what a "Feedback" looks like in the database ---
// This is called a Schema - it's like a template/blueprint

const feedbackSchema = new mongoose.Schema({

  name: {
    type: String,       // must be text
    required: true      // cannot be empty
  },

  message: {
    type: String,       // must be text
    required: true      // cannot be empty
  }

}, {
  timestamps: true      // automatically adds "createdAt" date to each record
});

// Create a "Model" from the schema - this is what we use to read/write data
const Feedback = mongoose.model("Feedback", feedbackSchema);


// ============================================================
// --- Step 6: Create the API Routes ---
// Routes are URLs that the frontend can send requests to
// ============================================================


// --- ROUTE 1: Save a new feedback ---
// POST /addFeedback
// The frontend sends { name, message } and we save it to MongoDB

app.post("/addFeedback", async function(req, res) {

  // req.body contains the data sent from the frontend
  const name    = req.body.name;
  const message = req.body.message;

  // Check that name and message are not empty
  if (!name || !message) {
    // Send back an error with status 400 (Bad Request)
    return res.status(400).json({ error: "Name and message are required!" });
  }

  // Create a new Feedback object using our model
  const newFeedback = new Feedback({
    name: name,
    message: message
  });

  // Try to save it to the database
  try {
    await newFeedback.save();
    // Send back a success message with status 201 (Created)
    res.status(201).json({ message: "Feedback saved successfully!" });

  } catch (error) {
    // Something went wrong - send back error with status 500 (Server Error)
    res.status(500).json({ error: "Something went wrong: " + error.message });
  }

});


// --- ROUTE 2: Get all feedbacks ---
// GET /feedbacks
// The frontend calls this to load all feedbacks from MongoDB

app.get("/feedbacks", async function(req, res) {

  try {
    // .find() gets ALL documents from the "feedbacks" collection
    // { sort: { createdAt: -1 } } means newest first
    const allFeedbacks = await Feedback.find().sort({ createdAt: -1 });

    // Send the list back to the frontend
    res.status(200).json(allFeedbacks);

  } catch (error) {
    res.status(500).json({ error: "Something went wrong: " + error.message });
  }

});


// --- ROUTE 3: Delete a feedback ---
// DELETE /feedback/:id
// :id is a variable - the frontend sends the MongoDB ID of the feedback to delete

app.delete("/feedback/:id", async function(req, res) {

  // req.params.id gets the :id from the URL
  const feedbackId = req.params.id;

  try {
    // findByIdAndDelete() finds the document with that ID and removes it
    const deletedFeedback = await Feedback.findByIdAndDelete(feedbackId);

    if (!deletedFeedback) {
      // No feedback found with that ID
      return res.status(404).json({ error: "Feedback not found!" });
    }

    res.status(200).json({ message: "Feedback deleted successfully!" });

  } catch (error) {
    res.status(500).json({ error: "Something went wrong: " + error.message });
  }

});


// --- Step 7: Start the server ---
// Listen for incoming requests on port 5000
app.listen(5000, function() {
  console.log("Server is running at http://localhost:5000");
});
