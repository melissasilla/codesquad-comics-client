import React, {useState, useEffect} from 'react';
import booksData from "../data/books";
import { useParams } from "react-router-dom";

function Update() {

const { bookId } = useParams();

const [book, setBook] = useState({});

useEffect(() => {
    const findBookId = booksData.find((item) => item.id === id);
    if (findBookId) {
        setBook(findBookId);
    }

    fetch("https://course-project-codesquad-comics-server.onrender.com/api/books/${bookId}" ,{method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(body)
        } )
           .then(response) => {
                if(!Response.ok) {
                    throw new Error ("Book could not be found.");
                }
                return response.json();
           }
             .then((data) => {
                console.log("Book has been found:", data);
                localStorage.setItem("user", JSON.stringify(data));
                navigate("/admin");

            .catch((error) => {
                console.error("Error finding book:", error);
            });

             }, 
            [bookId]);

}, []);

const bookUpdate = (e) => {
    e.preventDefault();
    console.log('Default behavior has been prevented.');


     console.log("Title:", e.target.title.value);
     console.log("Author:", e.target.author.value);
     console.log("Publisher:", e.target.publisher.value);
     console.log("Genre:", e.target.genre.value);
     console.log("Number of Pages:", e.target.pages.value);
     console.log("Rating:", e.target.rating.value);
     console.log("Synopsis:", e.target.synopsis.value);
} 


const body = {
            title: e.target.title.value,
            author: e.target.author.value,
            publisher: e.target.publisher.value,
            genre: e.target.genre.value,
            pages: e.target.pages.value,
            rating: e.target.rating.value,
            synopsis: e.target.synopsis.value
}


fetch("https://course-project-codesquad-comics-server.onrender.com/api/books/edit/${bookId}" ,{method: "PUT",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(body)
        } )
           .then(response) => {
                if(!Response.ok) {
                    throw new Error ("Update has failed.");
                }
                return response.json();
           }
             .then((data) => {
                console.log("Book updated successfully:", data);
                setBook(result);
                navigate("/admin");

            .catch((error) => {
                console.error("Update error:", error);
            });

             });



return (
<main>
  <div className="entire-update">
  <div className="top-update">
    <img src="/images/CodeSquad-Comics-logo.png" alt="CodeSquad Comics logo" />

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

    <div className="middle-update">
    <section>
        <div className="middle-update-content">
        <h1>Update Comic</h1>

    <form onSubmit = {bookUpdate}>


        <div className="form-group">
            <label htmlFor="title">Title:</label>
            <input type="text" id="title" name = "title" placeholder="title value stored in the database" required defaultValue ={book.title || ""}/>
 
        </div>
    

        <div className="form-group">
            <label htmlFor="author">Author:</label>
            <input type="text" id="author" name = "author" placeholder="author value stored in the database" required defaultValue = {book.author || ""}/>

        </div>

        <div className = "form-group">
            <label htmlFor="publisher">Publisher:</label>
            <select id="publisher" name="publisher" defaultValue ={book.publisher || ""}>
                <option value="option">"publisher value stored in the database"</option>
                <option value="option1">BOOM! Box</option>
                <option value="option2">DC Comics</option>
                <option value="option3">Harry N. Abrams</option>
                <option value="option4">Icon Books</option>
                <option value="option5">Image Comics</option>
                <option value="option6">Marvel</option>
                <option value="option7">Simon & Schuster</option>
                <option value="option8">Top Shelf Productions</option>
                <option value="option9">VIZ Media LLC</option>
            </select>

        </div>

        <div className = "form-group">
            <label htmlFor="genre">Genre:</label>
            <input type="text" id="genre" name = "genre" placeholder="genre data stored in the database"  required defaultValue = {book.genre || ""} />

        </div>


        <div className = "form-group">
            <label htmlFor="pages">Number of Pages:</label>
            <input type="number" id="pages" name = "pages" placeholder="255"  required defaultValue = {book.pages || ""}/>

        </div>

        <div className = "form-group">
            <label htmlFor="rating">Rating:</label>
            <input type="number" id="rating" name = "rating" placeholder="5"  required defaultValue = {book.rating || ""} />
        </div>


         <div className = "form-group">
            <label htmlFor="synopsis">Synopsis:</label>
            <textarea 
            id="synopsis" 
            name="synopsis" 
            rows="5" 
            cols="10" 
            placeholder="synopsis value stored in the database" 
            defaultValue = {book.synopsis || ""}>
            </textarea>
        </div>
     
        
       
    
       

    <button className="button-update" type="submit">Submit</button>

    </form>
    </div>
    </section>
</div>
</div>
</main>

  );
  
}


export default Update;