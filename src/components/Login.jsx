import { useNavigate } from "react-router-dom";


function Login({ user, setUser }) {

  const navigate = useNavigate();

  const bookLogin = (e) => {
        e.preventDefault();
        console.log('Default behavior has been prevented.');

        console.log("Email Address:", e.target.email.value);
        console.log("Password:", e.target.password.value);
  }

  const body ={
    email: e.target.email.value,
    password: e.target.password.value
  }

 fetch("https://course-project-codesquad-comics-server.onrender.com/login/local" ,{method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(body)
        } )
           .then(response) => {
                if(!Response.ok) {
                    throw new Error ("Login has failed");
                }
                return response.json();
           }
             .then((data) => {
                console.log("You have logged in successfully:", data);
                localStorage.setItem("user", JSON.stringify(data));
                navigate("/admin");

            .catch((error) => {
                console.error("Login error:", error);
            });

             });




  return (
<main>
<div className="entire-login">
    <div className="top-login">
    <img src="public/images/CodeSquad-Comics-logo.png" alt="CodeSquad Comics logo" />

     <div className="entire-nav-bar">
     <nav className="nav-bar">
         <ul>
           <li><a className="nav-link" href="about.html">HOME</a></li>
           <li><a className="nav-link" href="about.html">ABOUT</a></li>
           <li><a className="nav-link" href="login.html">Login</a></li>
        </ul>
        <i className="fa-solid fa-bars"></i>
    </nav>
    </div>
    </div>

    <div className="middle-login">
    <section>
        <div className="middle-login-content">
        <form onSubmit = {bookLogin} />
        <h1>LOGIN</h1>

        <form className="form-eight" action="">
            <label htmlFor="email">Email Address:</label>
            <input type="email" id="email" placeholder="Email Address" />

        </form>

        <form className="form-nine" action="">
            <label htmlFor="password">Password:</label>
            <input type="text" id="password" placeholder="Password" />

        </form>

         <button className="button-login"  type="button">Submit</button>
         </div>
    </section>
    </div>
  </div>

    </main>
  )
}


export default Login;