import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaApple, FaGooglePlay, FaAndroid } from "react-icons/fa";
import { CgWebsite } from "react-icons/cg";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

// Project images
// Banners for the live apps are composed from their public store / website screenshots
import gurbaniSangeetImg from "../../Assets/Projects/gurbaniSangeet.jpg";
import bedaHealthImg from "../../Assets/Projects/bedaHealth.jpg";
import cryptoPremiumImg from "../../Assets/Projects/cryptoPremium.jpg";
import boxxDocksImg from "../../Assets/Projects/boxxDocks.jpg";
import goHrGoImg from "../../Assets/Projects/goHrGo.jpg";
import ecommerceImg from "../../Assets/Projects/ecommerceDelivery.jpg";
import oneClickImg from "../../Assets/Projects/Quizller.jpg";
import theFounderImg from "../../Assets/Projects/codeEditor.png";
import onlyfootballImg from "../../Assets/Projects/onlyfootball.jpg";
import clothingAppImg from "../../Assets/Projects/clothingApp.jpg";

// Store and demo links, as listed on the resume
const LINKS = {
  bedaHealth: "https://bedasolutions.com/",
  cryptoPremium: "https://apps.apple.com/us/app/cryptopremium/id6755709090",
  gurbaniSangeet: "https://play.google.com/store/apps/details?id=com.gurbaninewprod",
  boxxDocks: "https://play.google.com/store/apps/details?id=com.boxxdocks",
  goHrGo: "https://play.google.com/store/apps/details?id=com.gogmgo.hive",
  onlineVegiStore: "https://play.google.com/store/apps/details?id=com.onlinevegitablewala",
  nanoOmniDelivery: "https://play.google.com/store/apps/details?id=com.nanoominideliveryapp",
  nanoOmniStore: "https://play.google.com/store/apps/details?id=com.omniretailer",
};

const liveApps = [
  { name: "BedaHealth", href: LINKS.bedaHealth, type: "web" },
  { name: "CryptoPremium", href: LINKS.cryptoPremium, type: "appstore" },
  { name: "Learn Gurbani Sangeet", href: LINKS.gurbaniSangeet, type: "play" },
  { name: "BoxxDocks", href: LINKS.boxxDocks, type: "play" },
  { name: "GoHRGo", href: LINKS.goHrGo, type: "play" },
  { name: "OnlineVegiStore", href: LINKS.onlineVegiStore, type: "play" },
  { name: "NanoOmni Delivery", href: LINKS.nanoOmniDelivery, type: "play" },
  { name: "NanoOmni Store", href: LINKS.nanoOmniStore, type: "play" },
];

const apkDemos = [
  { name: "Tickets Que", href: "https://drive.google.com/file/d/1-tLFpFt563w1lgC8RB_Xsf_1yF_MTly7/view" },
  { name: "Ottoedge", href: "https://drive.google.com/file/d/1imafQAkzBAMZvDBU3SYgkx3fkzk6dD73/view" },
  { name: "QTwopay", href: "https://drive.google.com/file/d/1T00JsIATcABWaNde6FHXzBAIApIdL5LF/view" },
  { name: "XT", href: "https://drive.google.com/file/d/17gY1WjbyxjQgzkXiZgHs6jt-AEm7cKOd/view" },
];

const pillIcons = { play: FaGooglePlay, appstore: FaApple, web: CgWebsite, apk: FaAndroid };

function Projects() {
  const projectList = [
    {
      title: "Learn Gurbani Sangeet",
      imgPath: gurbaniSangeetImg,
      tags: ["Music Education", "Next.js", "Capacitor", "Stripe"],
      description:
        "Music-learning app launched on Android and iOS from a single Next.js codebase via Capacitor, reaching 5,000+ installs with Stripe subscriptions. Features courses, a Shabad library, audio and video lessons, PDF notations, a practice tracker, and a community forum.",
      links: [{ type: "play", label: "Play Store", href: LINKS.gurbaniSangeet }],
    },
    {
      title: "BedaHealth",
      imgPath: bedaHealthImg,
      tags: ["Healthcare", "React Native", "Expo", "Push Notifications"],
      description:
        "Healthcare app built in React Native (Expo) for 2 user roles, letting patients book appointments and doctors manage OPD in one app, with OTP authentication, role-based onboarding, and push notifications.",
      links: [{ type: "web", label: "Website", href: LINKS.bedaHealth }],
    },
    {
      title: "CryptoPremium",
      imgPath: cryptoPremiumImg,
      tags: ["Fintech", "React Native", "In-App Purchases", "Price Alerts"],
      description:
        "Crypto app on the App Store with react-native-iap subscriptions, secure email OTP login, and real-time price alerts.",
      links: [{ type: "appstore", label: "App Store", href: LINKS.cryptoPremium }],
    },
    {
      title: "BoxxDocks",
      imgPath: boxxDocksImg,
      tags: ["Logistics", "React Native", "Barcode Scanning", "Parcel Tracking"],
      description:
        "Logistics app on Google Play with scan-based parcel tracking that updates each package's status at every scan.",
      links: [{ type: "play", label: "Play Store", href: LINKS.boxxDocks }],
    },
    {
      title: "GoHRGo",
      imgPath: goHrGoImg,
      tags: ["HR Management", "React Native", "Attendance", "Leave"],
      description:
        "Employee-management app on Google Play with attendance and leave modules for daily workforce operations.",
      links: [{ type: "play", label: "Play Store", href: LINKS.goHrGo }],
    },
    {
      title: "E-Commerce & Delivery Apps",
      imgPath: ecommerceImg,
      tags: ["E-Commerce", "React Native", "Redux Toolkit", "Play Store"],
      description:
        "A retailer admin app built from scratch to Play Store release (product CRUD, date-wise orders), a customer app with cart and tracking across 4 order states, and delivery apps that match orders to nearby partners by pincode.",
      links: [
        { type: "play", label: "NanoOmni Store", href: LINKS.nanoOmniStore },
        { type: "play", label: "NanoOmni Delivery", href: LINKS.nanoOmniDelivery },
        { type: "play", label: "OnlineVegiStore", href: LINKS.onlineVegiStore },
      ],
    },
    {
      title: "The Founder — Employee Management API",
      imgPath: theFounderImg,
      tags: ["Node.js", "Express.js", "MongoDB", "RBAC", "REST APIs"],
      description:
        "Employee-management backend with 5 REST API modules, including company, branch, employee, and attendance management, secured with role-based access control (RBAC).",
      ghLink: "https://github.com/danishhusain",
    },
    {
      title: "OnlyFootball",
      imgPath: onlyfootballImg,
      tags: ["Sports & Fantasy", "React Native", "Gifted Chat", "UI/UX"],
      description:
        "Fantasy sports app whose complete UI was built in 3 months, including an animated splash screen and in-app chat using react-native-gifted-chat.",
      ghLink: "https://github.com/danishhusain",
    },
    {
      title: "OneClick",
      imgPath: oneClickImg,
      tags: ["Cashback & Commerce", "React Native", "Redux Toolkit", "REST APIs"],
      description:
        "GCC-focused cashback and affiliate commerce mobile application with high-performance product discovery, advanced filtering, wishlist, cart, rewards, and real-time cashback tracking.",
      ghLink: "https://github.com/danishhusain",
    },
    {
      title: "ClothingApp",
      imgPath: clothingAppImg,
      tags: ["E-Commerce", "React Native", "Firebase Firestore", "Context API"],
      description:
        "Fashion e-commerce application with real-time Firebase Firestore catalog sync, customer order tracking, cart management, and seamless category browsing.",
      ghLink: "https://github.com/danishhusain/clothingApp",
    },
  ];

  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works & Projects</strong>
        </h1>
        <p style={{ color: "white" }}>
          15+ apps shipped, 8 of them live on Google Play and the App Store.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projectList.map((project, idx) => (
            <Col md={4} className="project-card" key={idx}>
              <ProjectCard
                imgPath={project.imgPath}
                isBlog={false}
                title={project.title}
                tags={project.tags}
                description={project.description}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
                links={project.links}
              />
            </Col>
          ))}
        </Row>

        <section className="live-apps-section">
          <h2 className="live-apps-heading">
            Live <strong className="purple">Apps</strong>
          </h2>
          <div className="live-apps-pills">
            {liveApps.map((app) => {
              const Icon = pillIcons[app.type];
              return (
                <a
                  key={app.href}
                  href={app.href}
                  target="_blank"
                  rel="noreferrer"
                  className="live-app-pill"
                >
                  <Icon className="live-app-pill-icon" />
                  {app.name}
                </a>
              );
            })}
          </div>

          <h3 className="live-apps-subheading">APK Demos</h3>
          <div className="live-apps-pills">
            {apkDemos.map((app) => (
              <a
                key={app.href}
                href={app.href}
                target="_blank"
                rel="noreferrer"
                className="live-app-pill"
              >
                <FaAndroid className="live-app-pill-icon" />
                {app.name}
              </a>
            ))}
          </div>
        </section>
      </Container>
    </Container>
  );
}

export default Projects;
