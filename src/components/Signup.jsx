function Signup() {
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
        <h1>LOGIN</h1>

        <form className="first-name" action="">
            <label htmlFor="name">First Name:</label>
            <input type="text" id="name" placeholder="First Name" />

        </form>

      <form className="last-name" action="">
            <label htmlFor="name">Last Name:</label>
            <input type="text" id="name" placeholder="Last Name" />

        </form>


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


export default Signup;