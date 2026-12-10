import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { AiOutlineFundProjectionScreen, AiOutlineMail } from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";
import { FaRobot } from "react-icons/fa";

const stats = [
  { value: "4", label: "Years Experience" },
  { value: "15+", label: "Apps Shipped" },
  { value: "8", label: "Live on the Stores" },
  { value: "5K+", label: "Installs" },
];

const learningStack = ["OpenAI API", "Claude API", "LangChain", "RAG"];

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <div className="hero-greeting">
                <span className="hero-badge">Available for New Opportunities</span>
                <h2 className="heading">
                  Hi There!{" "}
                  <span className="wave" role="img" aria-labelledby="wave">
                    👋🏻
                  </span>
                </h2>
              </div>

              <h1 className="heading-name">
                I'M <strong className="main-name">Danish Razik</strong>
              </h1>

              <div className="hero-subtitle">
                <span className="purple">Mobile App Engineer</span>
                <span className="hero-divider">•</span>
                <span className="purple">MERN Stack Engineer</span>
              </div>

              <p className="hero-tagline">
                I can independently build complete projects from scratch to{" "}
                <span style={{ whiteSpace: "nowrap" }}>production-ready.</span>
              </p>

              <p className="hero-pitch">
                4 years shipping <b>React Native</b> and <b>MERN Stack</b> apps
                to Google Play and the App Store, now learning to build{" "}
                <b>AI agents</b>.
              </p>

              <div className="typewriter-container">
                <span className="typewriter-prefix">I build</span>
                <Type />
              </div>

              <div className="hero-cta-group">
                <Button
                  as={Link}
                  to="/project"
                  className="btn-primary hero-btn-primary"
                >
                  <AiOutlineFundProjectionScreen style={{ marginRight: "8px", verticalAlign: "middle" }} />
                  View Projects
                </Button>
                <Button
                  as={Link}
                  to="/resume"
                  variant="outline-light"
                  className="hero-btn-secondary"
                >
                  <CgFileDocument style={{ marginRight: "8px", verticalAlign: "middle" }} />
                  Resume
                </Button>
                <a href="mailto:danishrazik2001@gmail.com" className="hero-contact-link">
                  <AiOutlineMail /> Get in touch
                </a>
              </div>

              <div className="hero-stats">
                {stats.map((stat) => (
                  <div key={stat.label} className="hero-stat">
                    <span className="hero-stat-value">{stat.value}</span>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </Col>

            <Col md={5} className="text-center home-image-col">
              <div className="home-visual">
                <img
                  src={homeLogo}
                  alt="Danish Razik - Developer"
                  className="img-fluid home-illustration"
                  style={{ maxHeight: "450px" }}
                />

                <div className="learning-card">
                  <div className="learning-card-header">
                    <span className="learning-card-icon">
                      <FaRobot />
                    </span>
                    <div>
                      <span className="learning-card-label">
                        <span className="learning-card-pulse" />
                        Currently learning
                      </span>
                      <span className="learning-card-title">Agentic AI</span>
                    </div>
                  </div>
                  <div className="learning-card-chips">
                    {learningStack.map((item) => (
                      <span key={item} className="learning-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
