function Header() {
  return (
    <header className="site-header">
      <div className="brand">THE MIST</div>
      <nav className="site-nav">
        <a href="#services">Services</a>
        <a href="#benefits">Why Choose Us</a>
        <a href="#reviews">Reviews</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="header-cta" href="#contact">
        Book Now
      </a>
    </header>
  );
}

export default Header;
