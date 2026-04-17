import { Link, useNavigate } from "react-router-dom";


function Header({user, setUser}) {

    const navigate = useNavigate();

    const bookLogout = () => {
    e.preventDefault();
}

fetch("https://course-project-codesquad-comics-server.onrender.com/logout" ,{method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(body)
        } )
           .then(response) => {
                if(!Response.ok) {
                    throw new Error ("Logout has failed");
                }
                return response.json();
           }
             .then((data) => {
                console.log("You have logged out successfully:", data);
                setUser({});
                localStorage.removeItem("user");
                navigate("/");

            .catch((error) => {
                console.error("Logout error:", error);
                navigate("/admin");
            });

             });
 


  return (
  <header>

     <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <a href="#" />
    <link rel="stylesheet" to="#" />
    <link rel="preconnect" to="https://fonts.googleapis.com" />
    <link rel="preconnect" to="https://fonts.gstatic.com" crossorigin />
    <link to="#" rel="stylesheet" />
    <a href="#">LOGOUT</a>
    <script src="https://kit.fontawesome.com/f7fbad1ef5.js" crossorigin="anonymous"></script>

     <title>CodeSquad Comics</title>

  </header>
  )
}


export default Header;