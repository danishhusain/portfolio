import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "cross-platform mobile apps",
          "subscriptions & payment flows",
          "scalable Node.js APIs",
          "real-time push notifications",
          "AI agents (currently learning)",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
