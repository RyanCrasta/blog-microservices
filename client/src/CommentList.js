import React, {useEffect, useState} from "react";

import axios from 'axios'

const CommentList = ({postId, commentsList}) => {

    const [comments, setComments] = useState([])

    const fetchData = async () => {
        const res = await axios.get(`http://localhost:4001/posts/${postId}/comments`)

        setComments(res.data)
    }

    useEffect(() => {
        // fetchData()
    }, [])

    const renderedComments = commentsList && commentsList.map(comment => {
        return <li key={comment.id}>
            {comment.status === 'approved' ? comment.content : comment.status === 'rejected' ? 'rejected': 'awaiting for approval'}
        </li>
    }) 

    return <ul>
        {renderedComments}
    </ul>

}

export default CommentList