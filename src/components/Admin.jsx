import { useState, useEffect } from "react";
import booksData from "../data/books";



function Admin() {
  
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks(booksData);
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
                      <button className="button-edit" type="button">Edit</button>
                    </td>

                    <td>
                      <button className="button-delete" type="button">Delete</button>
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