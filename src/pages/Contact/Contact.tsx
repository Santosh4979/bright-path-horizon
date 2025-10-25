import React, { useState } from 'react';
import content from '../../content/content.json';
import './Contact.css';

const Contact: React.FC = () => {
  const { title, form } = content.contactPage;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
    console.log(formData);
  };

  return (
    <section className="contact-page" id="contact">
      <header className="contact-header">
        <h1 className="contact-title">{title}</h1>
      </header>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder={form.name}
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder={form.email}
          value={formData.email}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder={form.message}
          value={formData.message}
          onChange={handleChange}
        />
        <button type="submit">{form.submitText}</button>
      </form>
    </section>
  );
};

export default Contact;
