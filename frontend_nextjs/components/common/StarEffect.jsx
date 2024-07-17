// components/StarEffect.js
import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const StarEffect = () => {
  const particlesInit = async (main) => {
    // You can initiate the tsParticles instance (main) here, adding custom shapes or presets
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },
        particles: {
          number: {
            value: 100,
          },
          color: {
            value: "#ffffff",
          },
          shape: {
            type: "star",
          },
          opacity: {
            value: 0.8,
          },
          size: {
            value: 3,
          },
          move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            outMode: "out",
          },
          line_linked: {
            enable: false,
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onHover: {
              enable: true,
              mode: "repulse",
            },
          },
          modes: {
            repulse: {
              distance: 100,
              duration: 0.4,
            },
          },
        },
      }}
    />
  );
};

export default StarEffect;
