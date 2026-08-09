import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../../store/utilty/thank";
import { Button, Spinner } from "react-bootstrap";

import Masonry from 'react-masonry-css'
import { Link } from "react-router";
import moment from "moment";

const HomePosts = () => {
    const dispatch = useDispatch();
    const homePosts = useSelector(state => state.posts)

    useEffect(()=> {
        if(homePosts.articles.items.length <= 0){
            dispatch(fetchPosts({page: 1, per_page: 6}))
        }
    }, []);

    const loadMorePosts = () => {
        const page = homePosts.articles.page + 1;
        console.log(page)
        console.log(homePosts.articles.page)
        dispatch(fetchPosts({page: page, per_page: 6}))
    }


  return (
    <>
            <Masonry
                breakpointCols={{default: 3, 800: 2, 400: 1}}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column">
            {homePosts.articles ?
                homePosts.articles.items.map((item) => (
                    <div>
                        <img 
                            style={{width: '100$', height: '300px' }}
                            src={`${item.image}?${item.id}`}
                            alt="some pic"
                        />
                        <div className="author">
                            <span>{`${item.author}`} -</span>
                            <span>{moment( item.createdAt).format('DD/MM/YYYY')}</span>
                        </div>
                        <div className="content">
                            <div className="title">{item.title}</div>
                            <div className="excerpt">{item.excerpt}</div>
                            <Button 
                                variant="light"
                                as={Link}
                                to={`/articles/${item.id}`}
                            >
                                Read More
                            </Button>
                        </div>
                    </div>
            ))
            : null}
            </Masonry>

        {homePosts.loading ? 
            <div style={{textAlign: 'center'}}>
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">loading...</span>
                </Spinner>
            </div>
        : null}

        <Button variant="outline-dark" onClick={()=> loadMorePosts()}>
            Load more...
        </Button>
    </>
  )
}

export default HomePosts