import { useParams, useLocation } from "react-router"

const SinglePost = () => {
    const params = useParams();
    const location = useLocation();

    console.log(params)
    console.log(location)
  return (
    <>
        <div>SinglePost</div>
        <div>Post ID is: {params.id}</div>
    </>
  )
}

export default SinglePost