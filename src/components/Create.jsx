import { useNavigate } from "react-router-dom";

function Create() {

    const navigate = useNavigate();

    const bookCreate = (e) => {
        e.preventDefault();
        console.log('Default behavior has been prevented.');
        
        console.log("Title:", e.target.title.value);
        console.log("Author:", e.target.author.value);
        console.log("Publisher:", e.target.publisher.value);
        console.log("Genre:", e.target.genre.value);
        console.log("Number of Pages:", e.target.pages.value);
        console.log("Rating:", e.target.rating.value);
        console.log("Synopsis:", e.target.synopsis.value);

        const body = {
            title: e.target.title.value,
            author: e.target.author.value,
            publisher: e.target.publisher.value,
            genre: e.target.genre.value,
            pages: e.target.pages.value,
            rating: e.target.rating.value,
            synopsis: e.target.synopsis.value
        }


        fetch("https://course-project-codesquad-comics-server.onrender.com/api/books/create" ,{method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(body)
        } )
           .then(response) => {
                if(!Response.ok) {
                    throw new Error ("Failed to create book");
                }
                return response.json();
           }
             .then((data) => {
                console.log("Book has been created successfully:", data);
                navigate("/admin");

            .catch((error) => {
                console.error("Error creating book:", error);
            });

             });

  return (
    <main>
      <div className="entire-create">

     <div className="top-create">
     <img src="public/images/CodeSquad-Comics-logo.png" alt="CodeSquad Comics logo" />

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

      <div className="middle-create">
        <section>
        <div className="middle-create-content">
            <form onSubmit = {bookCreate} />
            <h1>CREATE NEW COMIC</h1>

         <form className="form-one" action="">
            <label htmlFor="email">Title:</label>
            <input type="text" id="title" placeholder="title value stored in the database" />

        </form>

        <form className="form-two" action="">
            <label htmlFor="password">Author:</label>
            <input type="text" id="author" placeholder="author value stored in the database" />

        </form>

        <form className="form-three" action="">
            <label htmlFor="password">Publisher:</label>
            <select id="publisher" name="publisher">
                <option value="option0">publisher value stored in the database</option>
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

        </form>

        <form className="form-four" action="">
            <label htmlFor="genre">Genre:</label>
            <input type="text" id="genre" placeholder="genre data stored in the database" />

        </form>


        <form className="form-five" action="">
            <label htmlFor="number">Number of Pages:</label>
            <input type="number" id="number" placeholder="255" />

        </form>

        <form className="form-six"  action="">
            <label htmlFor="rating">Rating:</label>
            <input type="number" id="rating" placeholder="5" />

        </form>


         <form className="form-seven"  action="">
            <label htmlFor="synopsis">Synopsis:</label>
            <textarea id="feedback" name="feedback" rows="10" cols="20" placeholder="synopsis value stored in the database">
            </textarea>

        </form>

         <button className="button-create" type="submit">Submit</button>

        </div>
    </section>

    </div>
    </main>
  )
}


export default Create;