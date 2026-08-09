import { Navigate, useNavigate, useSearchParams } from "react-router"

const Profile = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    console.log(searchParams);

  return (
    <>
        <h1>Profile</h1>
        {/* <Navigate to="/"/> */}
        <button 
            onClick={()=> navigate("/")}
            className="btn btn-primary"
        >Go to home</button>
    </>
  )
}

export default Profile