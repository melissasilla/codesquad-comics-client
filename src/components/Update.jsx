function Update() {
  return (
<main>
  <div className="entire-update">
  <div className="top-update">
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

    <div className="middle-update">
    <section>
        <div className="middle-update-content">
        <h1>Update Comic</h1>

        <form action="">
            <label for="email">Title:</label>
            <input type="text" id="title" placeholder="title value stored in the database" />

        </form>

        <form action="">
            <label for="password">Author:</label>
            <input type="text" id="author" placeholder="author value stored in the database" />

        </form>

        <form action="">
            <label for="password">Publisher:</label>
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

        <form action="">
            <label for="genre">Genre:</label>
            <input type="text" id="genre" placeholder="genre data stored in the database" />

        </form>


        <form action="">
            <label for="number">Number of Pages:</label>
            <input type="number" id="number" placeholder="255" />

        </form>

        <form action="">
            <label for="rating">Rating:</label>
            <input type="number" id="rating" placeholder="5" />

        </form>


         <form action="">
            <label for="synopsis">Synopsis:</label>
            <textarea id="feedback" name="feedback" rows="5" cols="10" placeholder="synopsis value stored in the database">
            </textarea>

        </form>

         <button className="button-update" type="submit">Submit</button>

        </div>

    </section>
    </div>
    </div>
</main>

  )
}


export default Update;