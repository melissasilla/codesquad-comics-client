function About() {
  return (
<main>
  <div className="entire-about">  
      
    <div className="top-about">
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

    <div className="middle-about">
    <div className="middle-about-content">
    <h1>ABOUT CODESQUAD COMICS</h1>
    <p>CodeSquad Comics is a collection of graphic novels read by Melissa Silla. The site is intended to display comic book covers along with information about each book, including the author, a rating, and other details about the graphic novel. Browse through the complete collection below. Click on the cover image or the Details link to see even more information about each graphic novel, including the publisher, genre, number of pages, and a brief synopsis. The About page includes metadata about this collection. Login is only available to the site administrator at this time.</p>
   
     <h1>COLLECTION DETAILS</h1>
     <ul>
        <li>total comic books:12</li>
        <li>latest additions:12</li>
        <li>5-star ratings:5</li>
        <li>publishers:9</li>
     </ul>
     </div>
     </div>
</div>


</main>
  )
}


export default About;