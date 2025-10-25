import React from "react";
import content from "../../content/content.json";

const AboutSection: React.FC = () => {
  const { title, description, image, features } = content.about;

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.imageContainer}>
          <img src={image} alt="About Bright Path Horizon" style={styles.image} />
        </div>
        <div style={styles.content}>
          <h2 style={styles.title}>{title}</h2>
          <p style={styles.description}>{description}</p>
          <ul style={styles.featureList}>
            {features.map((feature, index) => (
              <li key={index} style={styles.featureItem}>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "4rem 1rem",
    backgroundColor: "#f9f9f9"
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    flexWrap: "wrap" as const,
    alignItems: "center",
    gap: "2rem"
  },
  imageContainer: {
    flex: "1 1 40%"
  },
  image: {
    width: "100%",
    borderRadius: "8px"
  },
  content: {
    flex: "1 1 55%"
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
    color: "#333"
  },
  description: {
    fontSize: "1.1rem",
    marginBottom: "1.5rem",
    color: "#555",
    lineHeight: "1.6"
  },
  featureList: {
    listStyleType: "disc",
    paddingLeft: "1.5rem"
  },
  featureItem: {
    fontSize: "1rem",
    marginBottom: "0.5rem",
    color: "#555"
  }
};

export default AboutSection;
