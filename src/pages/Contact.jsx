// pages/Contact.jsx
import React from "react";

const Contact = () => (
  <main>
    <h1>Contact Us</h1>
    <form style={{maxWidth:"500px",margin:"0 auto",display:"flex",flexDirection:"column",gap:"10px"}}>
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Email" required />
      <textarea placeholder="Message" rows="5" required></textarea>
      <button style={{padding:"10px",background:"var(--primary)",color:"#fff",border:"none",borderRadius:"8px"}}>Send</button>
    </form>
  </main>
);

export default Contact;