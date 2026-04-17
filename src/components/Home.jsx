import { useState, useEffect } from "react";
import booksData from "../data/books";

function Home() {

  const [books, setBooks] = useState([]);

  useEffect(() => {
  
    fetch("https://course-project-codesquad-comics-server.onrender.com/api/books")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }
        return response.json();
      })
        .then((data) => {
          setBooks(data);
        })
        .catch((error) => {
          console.error("Error fetching books:", error);
        });

  }, []);


  return (
  
<main>
    <div className="entire-index">
    <div className="top-index">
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

  <div className="middle-index">
    <div className="middle-index-content">
     <div className="middle-index-one">     

   <h1>CODESQUAD COMICS</h1>
    <p>CodeSquad Comics is a collection of graphic novels read by Melissa Silla. The site is intended to display comic book covers along with information about each book, including the author, a rating, and other details about the graphic novel. Browse through the complete collection below. Click on the cover image or the Details link to see even more information about each graphic novel, including the publisher, genre, number of pages, and a brief synopsis. The About page includes metadata about this collection. Login is only available to the site administrator at this time.</p>
    </div> 

<div className="middle-index-two">
    <div className="h1-index">
    <h1>COMPLETE COMIC COLLECTION</h1>
    </div>

<section className="index-middle">

{books.map((book) => (
    <div className="comic-index" key={book.id} >
    <div className="comic-img" >
   <img src={book.image} style={{ width: '200px' }} alt={book.title} />
    </div>

  <div className="comic-text">
   <h4><em>{book.title}</em></h4>
        <h4>{book.author}</h4>
        <h4>{book.rating}stars</h4>
        <p><a href="#">Details</a></p>
    </div>
  </div>

))}

 <button className="button-index" type="button">Display More</button>

 </section> 

  </div>
    </div>
    </div>

    </div>
</main>

  )
}


export default Home;