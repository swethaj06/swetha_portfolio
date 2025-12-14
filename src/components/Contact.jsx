import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false });

    // EmailJS configuration
    // You need to create an account at emailjs.com and get these credentials
    const serviceId = 'YOUR_SERVICE_ID'; // Replace with your EmailJS service ID
    const templateId = 'YOUR_TEMPLATE_ID'; // Replace with your EmailJS template ID
    const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your EmailJS public key

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      to_email: 'swethaj723@gmail.com',
      message: formData.message
    };

    // For now, we'll simulate the email sending
    // Uncomment the emailjs.send() when you have your credentials
    
    /*
    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus({ loading: false, success: true, error: false });
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus({ loading: false, success: false, error: false }), 5000);
      })
      .catch((error) => {
        console.error('FAILED...', error);
        setStatus({ loading: false, success: false, error: true });
        setTimeout(() => setStatus({ loading: false, success: false, error: false }), 5000);
      });
    */

    // Simulated success for demonstration
    setTimeout(() => {
      setStatus({ loading: false, success: true, error: false });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus({ loading: false, success: false, error: false }), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'swethaj723@gmail.com',
      link: 'mailto:swethaj723@gmail.com'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'Connect with me',
      link: '#'
    },
    {
      icon: '💻',
      title: 'GitHub',
      value: 'View my work',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <motion.div
        className="contact-header"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Have a project in mind or want to collaborate? Feel free to reach out!
        </p>
      </motion.div>

      <div className="contact-container">
        <motion.div
          className="contact-info-section"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="contact-info-title">Let's Connect</h3>
          <p className="contact-info-desc">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="contact-methods">
            {contactInfo.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                className="contact-method"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <div className="method-icon">{item.icon}</div>
                <div className="method-info">
                  <h4 className="method-title">{item.title}</h4>
                  <p className="method-value">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            className="social-links"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <h4 className="social-title">Follow Me</h4>
            <div className="social-icons">
              {['LinkedIn', 'GitHub', 'Twitter', 'Instagram'].map((platform, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="social-icon"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {platform.charAt(0)}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="contact-form-section"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your name"
                required
              />
            </motion.div>

            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </motion.div>

            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Enter your message"
                rows="6"
                required
              />
            </motion.div>

            <motion.button
              type="submit"
              className="submit-btn"
              disabled={status.loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              {status.loading ? (
                <span className="loading">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    ⏳
                  </motion.span>
                  Sending...
                </span>
              ) : (
                <>
                  Send Message
                  <motion.span
                    className="send-arrow"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    ✉️
                  </motion.span>
                </>
              )}
            </motion.button>

            {status.success && (
              <motion.div
                className="status-message success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                ✅ Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}

            {status.error && (
              <motion.div
                className="status-message error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                ❌ Failed to send message. Please try again.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>

      {/* Background animation */}
      <div className="contact-bg">
        <motion.div
          className="contact-circle circle-contact-1"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        <motion.div
          className="contact-circle circle-contact-2"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </div>
    </section>
  );
};

export default Contact;
