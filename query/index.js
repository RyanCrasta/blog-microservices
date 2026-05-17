const express = require('express')

const bodyParser = require('body-parser')
const axios = require('axios')

const cors = require('cors')

const app = express()

app.use(bodyParser.json())
app.use(cors())

const entireData = {}

const getAllEventsData = async () => {
   const {data} = await axios.get('http://localhost:4005/allEvents');
   console.log('-data-', data)
   return data;
}

const dispatchEvent = (type, data) => {
    
        if(type === 'PostCreated'){
            entireData[data.id] = {
                id: data.id,
                title: data.title
            }
        }else if(type === 'CommentCreated'){
    
           const comments = entireData[data.postId] && entireData[data.postId].comments ? [...entireData[data.postId].comments, {
                id: data.id,
                content: data.content,
                status: data.status
            }] : [{
                id: data.id,
                content: data.content,
                status: data.status
            }]
    
            entireData[data.postId] = {
                ...entireData[data.postId],
                comments
            }
        } else if(type === 'CommentUpdated') {
            const newComments = []
            entireData[data.postId].comments.map(({id, postId, content, status}) => {
                if(id === data.id){
                    newComments.push(data)
                }else {
                    newComments.push({
                        id, postId, content, status
                    })
                }
            })
            entireData[data.postId].comments = newComments
        }
    
    
}

app.get('/posts', async (req, res) => {
    const data = await getAllEventsData()
    console.log('get me all data', data)
    console.log('-entireData-', entireData)

    let i = 0;
    let len = data.allEvents.length;
    while(i < len){
        dispatchEvent(data.allEvents[i].type, data.allEvents[i].data)
        i = i + 1;
    }

    res.send({posts: entireData})

})

app.post('/events', (req, res) => {
    console.log('query-body', req.body)
    const {type, data} = req.body;

    if(type === 'PostCreated'){
        entireData[data.id] = {
            id: data.id,
            title: data.title
        }
    }else if(type === 'CommentCreated'){

       const comments = entireData[data.postId] && entireData[data.postId].comments ? [...entireData[data.postId].comments, {
            id: data.id,
            content: data.content,
            status: data.status
        }] : [{
            id: data.id,
            content: data.content,
            status: data.status
        }]

        entireData[data.postId] = {
            ...entireData[data.postId],
            comments
        }
    } else if(type === 'CommentUpdated') {
        const newComments = []
        entireData[data.postId].comments.map(({id, postId, content, status}) => {
            if(id === data.id){
                newComments.push(data)
            }else {
                newComments.push({
                    id, postId, content, status
                })
            }
        })
        entireData[data.postId].comments = newComments
    }

    console.log('entire-data', JSON.stringify(entireData))

    res.send({})
})

app.listen(4002, () => {
    console.log('query service listening on 4002')
})