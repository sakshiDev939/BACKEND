
const express = require('express');
const cors = require("cors");
const connectDB = require('./config/db');
const createNotesController = require('./controllers/notes.controller');
const notesRoute = require('./router/notes.router');

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
}),
);

connectDB();
 
app.use(express.json());

app.get('/',(req, res) => {
    res.send("hello all");
});

app.use("/notes", notesRoute);


module.exports = app;





