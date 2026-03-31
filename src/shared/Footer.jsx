function Footer() {
  return (
  <footer className="footer" >
       

    <section className="footer-section">
        <h3>VISIT US</h3>
        <p>
            CodeSquad Comics <br />
            123 Dorchester Avenue <br />
            Boston, MA 02124
        </p>
      </section>
         
    <section className="footer-section">
        <h3>LINKS</h3>
        <nav>
        <ul>
           <li><a href="#">HOME</a></li>
           <li><a href="#">ABOUT</a></li>
           <li><a href="#">Login</a></li>
        </ul>
    </nav>
    </section>

    <section className="footer-section">
        <h3>FOLLOW US</h3>
    <ul>

        <li><i className="fa-brands fa-facebook"></i></li>
        <li><i className="fa-brands fa-instagram"></i></li>
        <li><i className="fa-brands fa-twitter"></i></li>
    </ul>
    </section>
    
    <section className="footer-section">
      <h3>A PRODUCT OF</h3>
      <a href="#" />
      <img src="public/images/CodeSquad-logo-a.png" alt="CodeSquad Footer Logo" target="_blank" />
    </section>



  </footer>

  )
}


export default Footer;