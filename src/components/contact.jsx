import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">
          <p className="section-small">GET IN TOUCH</p>

          <h2>Let's Build a Greener Future Together</h2>

          <p>
            Have a question about our renewable energy solutions?
            Contact the CROREON team and our experts will get back to you.
          </p>

          <div className="contact-details">

            <div>
              <strong>Email</strong>
              <span>info@croreon.com</span>
            </div>

            <div>
              <strong>Phone</strong>
              <span>+91 98765 43210</span>
            </div>

            <div>
              <strong>Location</strong>
              <span>Tamil Nadu, India</span>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form">

          {!submitted ? (
            <>
              <h3>Send Us a Message</h3>

              <form onSubmit={handleSubmit}>

                <input
                  type="text"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  required
                />

                <input
                  type="text"
                  placeholder="Subject"
                  required
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>

                <button type="submit">
                  Send Message
                </button>

              </form>
            </>
          ) : (
            <div className="success-message">

              <h3>Thank You! 🎉</h3>

              <p>
                Your message has been submitted successfully.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default Contact;