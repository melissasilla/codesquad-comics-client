import { useState, useEffect } from "react";
import booksData from "../data/books";



function Admin() {
  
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

        const booksDelete = (bookId) => {
          fetch(`https://course-project-codesquad-comics-server.onrender.com/api/books/delete/${bookId}`, {method: "DELETE"}
      )}
          .then((response) => {
            if (!response.ok) {
              throw new Error("Failed to delete book");
            }
            return response.json();
          })
          .then((data) => {
            console.log("Book deleted successfully:", data);
          })
          .catch((error) => {
            console.error("Error deleting book:", error);
          });

  }, []);


  return (
    <main>
<div className="entire-admin">

<div className="top-admin">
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

    <div className="middle-admin">
  <section>
        <div className="middle-admin-content">
        <h1>ADMIN PAGE</h1>
        <button className="button-top" type="button">ADD NEW COMIC</button>
  <div style={{ overflowX: 'auto' }}>
        <table className="comic-table">
            <thead className="comic-thead">
                <tr>
                    <th>Comic Title</th>
                     <th>Edit</th>
                      <th>Delete</th>
                </tr>
            </thead>

            
            <tbody className="comic-tbody">
              {books.map((book) => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>
                      <Link to="/update" className="button-update" type="button">Update</Link>
                      
                    </td>

                    <td>
                      <button className="button-delete" type="button" onClick={() => booksDelete(book.id)}>Delete
                      </button>
                    </td>

                  </tr>
              ))}
                  
            </tbody>
        </table>
    </div>
        </div>
  </section>
  </div>
</div>
    </main>
  )
}


export default Admin;