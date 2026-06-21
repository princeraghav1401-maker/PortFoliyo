import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
    const formRef = useRef();
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("Sending...");

        emailjs
            .sendForm(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                formRef.current,
                "YOUR_PUBLIC_KEY"
            )
            .then(
                () => {
                    setStatus("Message sent successfully ✅");
                    formRef.current.reset();
                },
                () => {
                    setStatus("Something went wrong ❌");
                }
            );
    };

    return (
        <section id="contact" className="section contact">
            <div className="sectionHead">
                <span>Contact</span>
                <h2>Let's Work Together</h2>
            </div>

            <div className="contactBox">
                <div className="contactInfo">
                    <h3>Get In Touch</h3>

                    <div className="contactItem">📧 <span>prince.raghav1401@gmail.com</span></div>
                    <div className="contactItem">📱 <span>+91 7078378216</span></div>
                    <div className="contactItem">📍 <span>India</span></div>

                    <div className="contactDivider"></div>

                    <div className="availability">
                        <h4>Availability</h4>
                        <p>🟢 Available for Freelance Projects & Entry-Level Roles</p>
                    </div>

                    <div className="availability">
                        <h4>Role</h4>
                        <p>💻 Java Full Stack Developer</p>
                    </div>

                    <div className="availability">
                        <h4>Response Time</h4>
                        <p>⚡ Usually within 24 hours</p>
                    </div>

                    <div className="socialLinks">
                        <a href="#" target="_blank" rel="noreferrer">GitHub</a>
                        <a href="#" target="_blank" rel="noreferrer">LinkedIn</a>
                    </div>
                </div>

                <form ref={formRef} onSubmit={sendEmail} className="contactForm">
                    <div className="formGroup">
                        <label>Your Name</label>
                        <input type="text" name="user_name" placeholder="Enter your name" required />
                    </div>

                    <div className="formGroup">
                        <label>Your Email</label>
                        <input type="email" name="user_email" placeholder="Enter your email" required />
                    </div>

                    <div className="formGroup">
                        <label>Your Message</label>
                        <textarea name="message" placeholder="Write your message..." required></textarea>
                    </div>

                    <button type="submit">Send Message</button>

                    {status && <p className="formStatus">{status}</p>}
                </form>
            </div>
        </section>
    );
}