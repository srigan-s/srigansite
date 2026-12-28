'use client';

import type { Application } from '@splinetool/runtime';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { experiences, profile } from '@/data/portfolio';
import { CircuitSignals } from './CircuitSignals';

const ROBOT_SCENE = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';
const currentExperience = experiences.find((experience) => experience.id === 'microalchemy');
const landingFacts = [
  {
    label: 'CURRENTLY',
    value: currentExperience?.role ?? 'Robotics Engineering Intern',
    detail: 'MicroAlchemy · Wafer-transport robotics',
    position: 'fact-one',
    image: '/microalchemy.png',
    imageAlt: 'MicroAlchemy logo',
  },
  {
    label: 'STUDYING',
    value: 'Electrical Engineering',
    detail: 'University of Waterloo',
    position: 'fact-two',
    image: '/waterloo.png',
    imageAlt: 'University of Waterloo logo',
  },
  {
    label: 'BUILDING',
    value: 'Robotics · Motion Control · Embedded Software',
    detail: 'Robot hardware and software end to end',
    position: 'fact-three',
    image: null,
    imageAlt: '',
  },
  {
    label: 'TOOLKIT',
    value: 'ROS 2 · Rust · CAD · Custom PCB',
    detail: 'Perception, navigation, and motion control',
    position: 'fact-four',
    image: null,
    imageAlt: '',
  },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const tapMessages = [
  'tap me to find out more',
  'I design wafer-transport robots at MicroAlchemy',
  'I study electrical engineering at Waterloo',
  'I build robot hardware and ROS 2 software',
  'one more tap to enter Srigan\'s Space',
  'opening Srigan\'s Space...',
];

type AsciiRobotLandingProps = {
  onComplete: () => void;
};

export function AsciiRobotLanding({ onComplete }: AsciiRobotLandingProps) {
  const shouldReduceMotion = useReducedMotion();
  const [robotLoaded, setRobotLoaded] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const started = tapCount > 0;
  const splineCanvasRef = useRef<HTMLCanvasElement>(null);
  const completionTimer = useRef<number | null>(null);
  const robotX = useMotionValue(0);
  const robotY = useMotionValue(0);
  const robotRotateX = useMotionValue(0);
  const robotRotateY = useMotionValue(0);
  const smoothX = useSpring(robotX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(robotY, { stiffness: 90, damping: 20 });
  const smoothRotateX = useSpring(robotRotateX, { stiffness: 80, damping: 22 });
  const smoothRotateY = useSpring(robotRotateY, { stiffness: 80, damping: 22 });

  useEffect(() => {
    if (!started) return;
    const canvas = splineCanvasRef.current;
    if (!canvas) return;

    let active = true;
    let spline: Application | undefined;
    const hideRobot = () => setRobotLoaded(false);

    import('@splinetool/runtime')
      .then(async ({ Application }) => {
        if (!active) return;
        spline = new Application(canvas);
        await spline.load(ROBOT_SCENE);
        if (active) setRobotLoaded(true);
      })
      .catch((error) => {
        if (active) console.warn('Could not load the 3D robot; keeping the poster.', error);
      });

    canvas.addEventListener('webglcontextlost', hideRobot);

    return () => {
      active = false;
      canvas.removeEventListener('webglcontextlost', hideRobot);
      spline?.dispose();
      if (completionTimer.current) window.clearTimeout(completionTimer.current);
    };
  }, [started]);

  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    const normalizedX = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
    const normalizedY = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);

    robotX.set(normalizedX * 30);
    robotY.set(normalizedY * 20);
    robotRotateX.set(normalizedY * -7);
    robotRotateY.set(normalizedX * 10);
  };

  const resetRobot = () => {
    robotX.set(0);
    robotY.set(0);
    robotRotateX.set(0);
    robotRotateY.set(0);
  };

  const revealNext = () => {
    if (tapCount >= 5) return;

    const nextTap = tapCount + 1;
    setTapCount(nextTap);

    if (nextTap === 5) {
      completionTimer.current = window.setTimeout(onComplete, shouldReduceMotion ? 0 : 350);
    }
  };

  return (
    <motion.section
      aria-label="Interactive portfolio introduction"
      className="ascii-landing"
      exit={{ opacity: 0 }}
      id="intro"
      onPointerLeave={resetRobot}
      onPointerMove={trackPointer}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
    >
      <div aria-hidden="true" className="ascii-landing-grid" />
      <CircuitSignals />

      <div className="ascii-landing-content">
        <div
          aria-hidden="true"
          className="landing-name-backdrop"
        >
          {profile.name}
        </div>

        <motion.aside
          aria-live="polite"
          className="landing-greeting"
          initial={{ opacity: 0, scale: 0.82, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="landing-greeting-status">
            <i /> R4X // {tapCount === 5 ? 'ACCESS GRANTED' : 'DISCOVERY MODE'}
          </span>
          <AnimatePresence mode="wait">
            {tapCount === 0 ? (
              <motion.button
                className="landing-tap-invite"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                key="tap-invite"
                onClick={revealNext}
                transition={{ duration: 0.5 }}
                type="button"
              >
                <span aria-hidden="true" className="landing-tap-radar">
                  <i />
                  <i />
                  <b>+</b>
                </span>
                <span className="landing-tap-copy">
                  <small>[ INTERACTIVE UNIT ]</small>
                  <strong>TAP TO EXPLORE</strong>
                </span>
              </motion.button>
            ) : (
              <motion.p
                className="landing-discovery-message"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                key={tapCount}
                transition={{ duration: 0.34 }}
              >
                {tapMessages[tapCount]}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.aside>

        <div role="group" aria-label="A few things about Srigan" className="landing-facts">
          <AnimatePresence>
            {landingFacts.slice(0, Math.min(tapCount, landingFacts.length)).map((fact) => (
              <motion.article
                className={`landing-fact ${fact.position}`}
                initial={{ opacity: 0, scale: 0.62, y: 24, filter: 'blur(12px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              key={fact.label}
            >
                <div className="landing-fact-surface">
                  {fact.image ? (
                    <img alt={fact.imageAlt} className="landing-fact-logo" src={fact.image} />
                  ) : (
                    <span aria-hidden="true" className="landing-fact-node" />
                  )}
                  <div className="landing-fact-copy">
                    <span className="landing-fact-label">{fact.label}</span>
                    <p>{fact.value}</p>
                    <small>{fact.detail}</small>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="landing-robot-dock">
          <motion.button
            aria-label={`Tap the robot to discover more. ${tapCount} of 5 taps complete.`}
            className="ascii-landing-robot-stage"
            disabled={tapCount >= 5}
            onClick={revealNext}
            style={{
              x: smoothX,
              y: smoothY,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1000,
            }}
            type="button"
          >
            <picture className="landing-robot-poster" aria-hidden="true" style={{ opacity: robotLoaded ? 0 : 1 }}>
              <source media="(max-width: 767px)" srcSet="/robot-intro-mobile.webp" />
              <img alt="" fetchPriority="high" src="/robot-intro.webp" />
            </picture>
            <div className={`ascii-landing-spline${robotLoaded ? ' is-loaded' : ''}`}>
              <canvas aria-hidden="true" ref={splineCanvasRef} />
            </div>
          </motion.button>
        </div>
      </div>

      <button className="landing-skip link-button" onClick={onComplete} type="button">
        Enter portfolio <span aria-hidden="true">↗</span>
      </button>

      <span aria-hidden="true" className="ascii-corner ascii-corner-tl">╔═══</span>
      <span aria-hidden="true" className="ascii-corner ascii-corner-tr">═══╗</span>
      <span aria-hidden="true" className="ascii-corner ascii-corner-bl">╚═══</span>
      <span aria-hidden="true" className="ascii-corner ascii-corner-br">═══╝</span>

      <div role="progressbar" aria-label="Discovery taps" aria-valuenow={tapCount} aria-valuemax={5} className="landing-tap-progress">
        <span>{tapCount}/5</span>
        <div aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <i className={index < tapCount ? 'is-active' : ''} key={index} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
