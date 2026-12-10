import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import { BsBriefcaseFill } from "react-icons/bs";
import { MdLocationOn, MdDateRange } from "react-icons/md";

const experiences = [
  {
    company: "UpCodo Digital",
    role: "MERN Stack & React Native Developer",
    location: "Noida, India",
    duration: "Mar 2026 – Present",
    current: true,
    highlights: [
      "Delivered 8+ cross-platform apps for healthcare, fintech, and education clients, releasing each to both Android and iOS stores.",
      "Integrated Firebase push notifications into 3 production apps, re-engaging users with real-time alerts.",
    ],
    projects: [
      {
        name: "Learn Gurbani Sangeet — Music Education",
        tech: ["Next.js", "Capacitor", "Stripe", "Android & iOS"],
        points: [
          "Launched on 2 platforms from 1 Next.js codebase via Capacitor, reaching 5,000+ installs with Stripe subscriptions.",
          "Created 6 learning features: courses, a Shabad library, audio and video lessons, PDF notations, a practice tracker, and a community forum.",
        ],
      },
      {
        name: "BedaHealth — Healthcare",
        tech: ["React Native", "Expo", "Next.js", "REST APIs", "Push Notifications"],
        points: [
          "Built in React Native (Expo) for 2 user roles, letting patients book appointments and doctors manage OPD in one app.",
          "Built the web app in Next.js.",
        ],
      },
      {
        name: "CryptoPremium — Fintech",
        tech: ["React Native", "react-native-iap", "Email OTP", "Price Alerts"],
        points: [
          "Engineered 3 core features: react-native-iap subscriptions, secure email OTP login, and real-time price alerts.",
        ],
      },
    ],
  },
  {
    company: "XICOM Technologies",
    role: "MERN Stack & React Native Developer",
    location: "Delhi, India",
    duration: "Apr 2025 – Mar 2026",
    current: false,
    highlights: [
      "Completed 4+ client projects, including BoxxDocks and GoHRGo, both published on Google Play.",
    ],
    projects: [
      {
        name: "BoxxDocks — Logistics",
        tech: ["React Native", "Barcode/QR Scanning", "Parcel Tracking"],
        points: [
          "Shipped scan-based parcel tracking, updating each package's status at every scan.",
        ],
      },
      {
        name: "GoHRGo — HR Management",
        tech: ["React Native", "REST APIs", "Attendance & Leave"],
        points: [
          "Developed 2 HR modules (attendance and leave) for an employee-management app.",
        ],
      },
    ],
  },
  {
    company: "Photon Softwares",
    role: "MERN Stack & React Native Developer",
    location: "Noida, India",
    duration: "Jun 2023 – Apr 2025",
    current: false,
    highlights: [
      "Produced 7+ React Native apps for e-commerce and delivery clients, 3 of which reached the Play Store.",
    ],
    projects: [
      {
        name: "E-Commerce Retailer Admin App",
        tech: ["React Native", "Redux Toolkit", "REST APIs", "Play Store"],
        points: [
          "Architected a retailer admin app from scratch to Play Store release, covering product CRUD and date-wise orders.",
        ],
      },
      {
        name: "E-Commerce Customer App",
        tech: ["React Native", "Redux Toolkit", "Authentication", "Cart & Orders"],
        points: [
          "Designed login, cart, and order tracking across 4 order states (pending, delivered, returned, cancelled).",
        ],
      },
      {
        name: "Delivery & Food-Ordering Apps",
        tech: ["React Native", "REST APIs", "Pincode Filtering"],
        points: [
          "Programmed 2 delivery and food-ordering apps with pincode-based filtering to match orders to nearby partners.",
        ],
      },
    ],
  },
  {
    company: "KMR And Friends (SayHey)",
    role: "React Native Developer Intern",
    location: "Mumbai, India",
    duration: "Mar 2023 – Jun 2023",
    current: false,
    projects: [
      {
        name: "OnlyFootball — Sports & Fantasy App",
        tech: ["React Native", "react-native-gifted-chat", "Animations"],
        points: [
          "Crafted the complete app UI in 3 months, including an animated splash screen and in-app chat.",
        ],
      },
    ],
  },
];

function Experience() {
  return (
    <Container fluid className="experience-section-wrapper">
      <Row className="justify-content-center">
        {experiences.map((exp, idx) => (
          <Col md={11} lg={10} key={idx} className="experience-card-col">
            <Card className={`experience-card ${exp.current ? "current-role-card" : ""}`}>
              <Card.Body>
                <div className="experience-header">
                  <div className="experience-title-area">
                    <h3 className="experience-role">
                      <BsBriefcaseFill className="experience-role-icon" />
                      {exp.role}
                    </h3>
                    <h4 className="experience-company">{exp.company}</h4>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-meta-item">
                      <MdDateRange className="meta-icon" />
                      {exp.duration}
                    </span>
                    <span className="experience-meta-item">
                      <MdLocationOn className="meta-icon" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {exp.highlights && (
                  <ul className="experience-points-list experience-highlights">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="experience-point-item">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="experience-projects-container">
                  {exp.projects.map((proj, pIdx) => (
                    <div key={pIdx} className="experience-project-box">
                      <div className="experience-project-header">
                        <h5 className="experience-project-title">{proj.name}</h5>
                        <div className="experience-tech-tags">
                          {proj.tech.map((t, tIdx) => (
                            <Badge key={tIdx} className="experience-tech-badge">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <ul className="experience-points-list">
                        {proj.points.map((pt, ptIdx) => (
                          <li key={ptIdx} className="experience-point-item">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Experience;
