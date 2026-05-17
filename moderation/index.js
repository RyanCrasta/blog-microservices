const express = require('express')
const bodyParser = require('body-parser')
const axios = require('axios')

const app = express()
app.use(bodyParser.json())

const moderatedWord = 'orange'

app.post('/events', async (req, res) => {
    const {type, data} = req.body;

    console.log('my-type', type)
    if(type === 'CommentCreated'){

      

        if (data.content.includes(moderatedWord)) {
            console.log('comment rejected')
            await axios.post('http://localhost:4005/events', {
                type: 'CommentModerated',
                data: {
                    ...data,
                    status: 'rejected'
                }
            })
        }else {
            console.log('comment approved')

            await axios.post('http://localhost:4005/events', {
                type: 'CommentModerated',
                data: {
                    ...data,
                    status: 'approved'
                }
            })
        }
       
       
    }

    res.send({})
})

app.listen(4003, () => {
    console.log('moderation service listening on 4003')
})