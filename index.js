

//   Ronald Kiefer
//    ר ו נ  א ל ד 
//   February 24, 2022
//   rest-rant application back end programming
//   boot camp


require('dotenv').config()  //configuration
const express = require('express')// dependency
const app = express()//configuration
let PORT = process.env.PORT
const methodOverride = require('method-override')


// MIDDLEWARE
app.set('views', __dirname + '/views')

app.set('view engine', 'jsx')
app.engine('jsx', require('express-react-views').createEngine())
app.use(express.static('public'))

//Middleware
app.use(express.urlencoded({ extended: true }))

// Middleware
app.use(methodOverride('_method'))

// places
app.use('/places', require('./controllers/places'))

//routes
app.get('/', (req, res) => {
    res.render('home')
})//home page


app.get('*', (req, res) => {
    res.status(404).render('error404')
})

PORT || (PORT = 3000) //default port

//listen
app.listen(PORT, () => {
    console.log('nomming at port ' + PORT)
})
