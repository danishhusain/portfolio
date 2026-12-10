import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Mobile App Engineer (iOS & Android)",
          "React Native & Expo Developer",
          "MERN Stack Engineer",
          "15+ Apps Shipped, 8 Live on the Stores",
          "AI Agent Engineer",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
