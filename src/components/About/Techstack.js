import React from "react";
import { Col, Row } from "react-bootstrap";
import { DiJavascript1, DiReact, DiNodejs } from "react-icons/di";
import {
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiRedux,
  SiExpo,
  SiNextdotjs,
  SiCapacitor,
  SiStripe,
  SiJsonwebtokens,
  SiOpenai,
} from "react-icons/si";
import { BsStars, BsChatSquareText, BsDiagram3 } from "react-icons/bs";
import { MdManageSearch } from "react-icons/md";

function Techstack() {
  const skills = [
    { icon: <DiReact />, name: "React Native" },
    { icon: <SiExpo />, name: "Expo" },
    { icon: <DiReact />, name: "React.js" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <DiJavascript1 />, name: "JavaScript" },
    { icon: <SiRedux />, name: "Redux Toolkit" },
    { icon: <SiCapacitor />, name: "Capacitor" },
    { icon: <DiNodejs />, name: "Node.js" },
    { icon: <SiExpress />, name: "Express.js" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiFirebase />, name: "Firebase" },
    { icon: <SiStripe />, name: "Stripe" },
    { icon: <SiJsonwebtokens />, name: "JWT" },
  ];

  const agenticAiSkills = [
    { icon: <SiOpenai />, name: "OpenAI API" },
    { icon: <BsStars />, name: "Claude API" },
    { icon: <BsDiagram3 />, name: "LangChain" },
    { icon: <MdManageSearch />, name: "RAG" },
    { icon: <BsChatSquareText />, name: "Prompt Engineering" },
  ];

  const renderGrid = (items) => (
    <Row className="justify-content-center techstack-grid pb-5">
      {items.map((skill) => (
        <Col
          xs={6}
          sm={4}
          md={3}
          lg={2}
          className="tech-icons-col"
          key={skill.name}
        >
          <div className="tech-icons" title={skill.name}>
            <div className="tech-icon-svg">{skill.icon}</div>
            <span className="tech-name">{skill.name}</span>
          </div>
        </Col>
      ))}
    </Row>
  );

  return (
    <>
      {renderGrid(skills)}
      <h3 className="skills-subheading">
        Agentic AI <span className="skills-subheading-note">· currently learning</span>
      </h3>
      {renderGrid(agenticAiSkills)}
    </>
  );
}

export default Techstack;
