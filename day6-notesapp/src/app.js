
const express = require('express');
const connectDB = require('./config/db');
const createNotesController = require('./controllers/notes.controller');
const notesRoute = require('./router/notes.router');

const app = express();

connectDB();
 
app.use(express.json());

app.get('/',(req, res) => {
    res.send("hello all");
});

app.use("/notes", notesRoute);


module.exports = app;





