import React, {useState, useEffect} from "react";
import axios from 'axios'
import CommentCreate from "./CommentCreate";
import CommentList from "./CommentList";


const PostList = () => {

    const [posts, setPosts] = useState({})

    const fetchPost = async() => {

       const res = await axios.get('http://localhost:4002/posts')
        console.log('-res-', res)
       setPosts(res.data.posts)
    }

    useEffect(() => {
        fetchPost();
    }, [])

    const renderedPosts = Object.values(posts).map(post => {
        return <div className="card" style={{width: '30%', marginBottom: '20px'}} key={post.id}>
            <div className="card-body">
                <h3>{post.title}</h3>

                <CommentCreate postId={post.id} />

                <CommentList postId={post.id} commentsList={post.comments} />
            </div>
        </div>
    })

    return <div className="d-flex flex-wrap flex-row justify-content-between">{renderedPosts}
    

    </div>

}


export default PostList