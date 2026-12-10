import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillInstagram,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am a <b className="purple">Mobile App Engineer</b> with{" "}
              <b className="purple">nearly 4 years of experience</b> shipping{" "}
              <b className="purple">15+ React Native and MERN Stack apps</b>,{" "}
              8 of them live on Google Play and the App Store, including one
              with <b className="purple">5,000+ installs</b>. 🚀
              <br />
              <br />
              My core technical foundation includes:
              <i>
                <b className="purple">
                  {" "}
                  React Native, Expo, React.js, Next.js, TypeScript, Node.js, and Express.js.
                </b>
              </i>
              <br />
              <br />
              I specialize in{" "}
              <i>
                <b className="purple">
                  subscriptions, payments, push notifications, and secure authentication
                </b>
              </i>
              , and have delivered apps for healthcare, fintech, education,
              e-commerce, logistics, and HR clients.
              <br />
              <br />
              On the backend I work with{" "}
              <b className="purple">MongoDB, MySQL, PostgreSQL</b> and{" "}
              <b className="purple">Firebase</b>, and I am currently expanding
              into{" "}
              <i>
                <b className="purple">AI agent development</b>
              </i>{" "}
              with the OpenAI and Claude APIs, LangChain, and RAG.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>GET IN TOUCH</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/danishhusain"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="GitHub"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/danishrazik2000"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:danishrazik2001@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="Email"
                >
                  <AiOutlineMail />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="tel:+918934971231"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="Phone"
                >
                  <FaPhoneAlt />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/danisharab_hindustan/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="Instagram"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
