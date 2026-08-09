import { useSelector, useDispatch } from "react-redux"
import { useEffect } from "react"
import { useParams } from "react-router"
import moment from "moment"

import { fetchPostById } from "../../store/utilty/thank"
import { clearPostById } from "../../store/reducer/posts"

const PostShow = () => {
    const dispatch = useDispatch();
    const posts = useSelector(state => state.posts);

    const params = useParams();

    useEffect(()=> {
        // thank method call
        dispatch(fetchPostById(params.id));
    }, []);

    useEffect(()=>{
        return () => {
            console.log("close this ")
            dispatch(clearPostById())
        }
    }, []);


    console.log(posts.postById)

  return (
    <>
        {posts.postById ?
            <div className="article_container">
                <h1>{posts.postById.title}</h1>
                <div
                    style={{background: (`url(${posts.postById.imagexl})`)}}
                    className="image"
                >
                </div>

                <div className="author">
                    Create by: <span>{posts.postById.author} - </span>
                    {moment(posts.postById.createdAt).format('dd MMMM YYYY')}
                </div>
                <div className="mt-3 content">
                    <div
                        dangerouslySetInnerHTML= {{
                            __html: posts.postById.content
                        }}
                    >
                    </div>
                   
                </div>
            </div>
        : null}
    </>
  )
}

export default PostShow