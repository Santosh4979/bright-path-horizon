import React from "react";
import content from "../../content/content.json";

const TestimonialsSection: React.FC = () => {
  const { title, testimonials } = content.testimonials;

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>{title}</h2>
      <div style={styles.grid}>
        {testimonials.map((testimonial, index) => (
          <div key={index} style={styles.card}>
            <p style={styles.text}>"{testimonial.text}"</p>
            <p style={styles.name}>- {testimonial.name}</p>
            <p style={styles.role}>{testimonial.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "2rem",
    backgroundColor: "#f9f9f9",
    textAlign: "center" as const
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1.5rem",
    color: "#444"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1rem",
    justifyContent: "center"
  },
  card: {
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1rem",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)"
  },
  text: {
    fontStyle: "italic",
    marginBottom: "1rem"
  },
  name: {
    fontWeight: "bold",
    color: "#333"
  },
  role: {
    color: "#777",
    fontSize: "0.9rem"
  }
};

export default TestimonialsSection;
