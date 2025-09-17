const { urlencoded } = require('body-parser');
const express = require('express');
const app = express();
const path = require('path');
const ejsMate = require('ejs-mate');

const {incrementUser} = require('./utility/user.js');


const PORT = 3000;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }))
app.use(express.json());


app.get('/', (req, res)=>{
    incrementUser();
    res.render('home');
})
app.get('/teams', (req, res)=>{
    res.render('teams');
})
app.get('/achievements', (req, res)=>{
    res.render('achievements');
})
app.get('/events', (req, res)=>{
    res.render('events');
})
app.get('/contact', (req, res)=>{
    res.render('contact');
})
app.all('/:id', (req, res) => {
    res.status(404).render('pof');
});

app.listen(PORT, function (err) {
    if (err) console.log(err);
    console.log("Server listening at http://localhost:"+PORT);
});