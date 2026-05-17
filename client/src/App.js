
import React from 'react'

import PostCreate from './PostCreate'
import PostList from './PostList'

const BlogApp = () => {
    return (
        <div className='container'>
            <h1>Create post</h1>

            <PostCreate />

            <hr/>
            <h1>posts</h1>
            <PostList/>
        </div>
    )   
}

export default BlogApp