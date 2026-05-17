const express = require('express')
const bodyParser = require('body-parser')
const axios = require('axios')

const app = express()
app.use(bodyParser.json())

const allEvents = [];

app.post('/events', async (req, res) => {
    const event = req.body;

    allEvents.push(event)

   await axios.post('http://localhost:4000/events', event).catch((err) => console.log(err))
   await axios.post('http://localhost:4001/events', event).catch((err) => console.log(err))
   await axios.post('http://localhost:4002/events', event).catch((err) => console.log(err))
   await axios.post('http://localhost:4003/events', event).catch((err) => console.log(err))

    res.send({status:'ok'})

})

app.get('/allEvents', async(req, res) => {
    res.send({
        allEvents
    })
})

app.listen(4005, () => {
    console.log('event bus listening at port 4005')
})