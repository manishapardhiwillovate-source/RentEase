
function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your inquiry has been submitted.");
    e.target.reset();
  }

  return (
    <section className="contact-section">
      <div className="section-heading">
        <span>GET IN TOUCH</span>
        <h2>Contact RentEase</h2>
        <p>Interested in a property? Send us your inquiry.</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input placeholder="Your Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="tel" placeholder="Phone Number" required />
        <textarea placeholder="Your Message" rows="5" required />
        <button type="submit">Submit Inquiry</button>
      </form>
    </section>
  );
}

export default Contact;
