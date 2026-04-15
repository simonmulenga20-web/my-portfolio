function Contact() {

  function handleSubmit(e) {
    e.preventDefault();
    alert("✅ Message sent!");
  }

  return (
    <section id="contact" style={{
      padding: "60px",
      textAlign: "center",
      background: "#020617",
      color: "white"
    }}>
      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" required /><br /><br />
        <input type="email" placeholder="Email" required /><br /><br />
        <textarea placeholder="Message" required></textarea><br /><br />
        <button type="submit">Send</button>
        <p>Email: simonmulenga20@email.com</p>
        <p>WhatsApp: +260 772876794</p>
      </form>
    </section>
  );
}

export default Contact;
