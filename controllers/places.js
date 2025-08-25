
// name:  Ronald Kiefer
// Hebrew name:   ר ו נ  א ל ד
// date:  February 24, 2022  Thursday
// description:  js controller file for rest-rant app


const router = require('express').Router()
// take out 2025 to get it to run
const db = require('../models')
const places = require('../models/places')
//const db = require('../seeders/seed-places')

// index route list of places
router.get('/', (req, res) => {

    

    db.Place.find()
        .then((places) => {
            res.render('places/index', { places:places })
        })
        .catch(err => {
            console.log(err)
            res.render('error404')
        })
      


/*
       let places = [{
    name: 'H-Thai-ML',
    city: 'Seattle',
    state: 'WA',
    cuisines: 'Thai, Pan-Asian',
    pic: 'https://www.bing.com/th?id=OIP.qpa37kQZAQcyBz-' +
        'InejAkwHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2',
    founded: 1989
    },{
    name: 'H-Thai-ML',
    city: 'Seattle',
    state: 'WA',
    cuisines: 'Thai, Pan-Asian',
    pic: 'https://www.bing.com/th?id=OIP.qpa37kQZAQcyBz-' +
        'InejAkwHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2',
    founded: 1989
    },{
    name: 'Coding Cat Cafe',
    city: 'Phoenix',
    state: 'AZ',
    cuisines: 'Coffee, Bakery',
    pic: '/images/coffee.jpg',
    founded: 2020
}




]


        res.render('places/index', { places:places })

})

// create new place route
router.post('/', (req, res) => {
    console.log(req.body)
    if (!req.body.pic) {
        // Default image if one is not provided
        req.body.pic = 'http://placekitten.com/400/400'
    }
    db.Place.create(req.body)
        .then((placeVar) => {
            console.log(placeVar)
            res.redirect('/places')
        })
        .catch(err => {
            console.log('err', err)
            res.render('error404')
        })
})




router.get('/new', (req, res) => {
    res.render('places/new')


    */

})


//show route
router.get('/:id', (req, res) => {
    db.Place.findById(req.params.id)
        .then(place => {
            res.render('places/show', { place })
        })
        .catch(err => {
            console.log('err', err)
            res.render('error404')
        })
})



// update a place
router.put('/:id', (req, res) => {
    res.send('PUT /places/:id stub')
})

// delete
router.delete('/:id', (req, res) => {
    res.send('DELETE /places/:id stub')
})

// go to edit page
router.get('/:id/edit', (req, res) => {
    res.send('GET edit form stub')
})


router.post('/:id/rant', (req, res) => {
    res.send('GET /places/:id/rant stub')
})

router.delete('/:id/rant/:rantId', (req, res) => {
    res.send('GET /places/:id/rant/:rantId stub')
})

module.exports = router
