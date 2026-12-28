import {
  Bot,
  Braces,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Wrench,
  FileText,
} from 'lucide-react';

export const profile = {
  name: 'Srigan Sivagnanenthirarajah',
  title: 'Electrical Engineering @ Waterloo · Founding Robotics Engineering Intern @ MicroAlchemy',
  line: 'Building semiconductor process equipment, motion-control systems, robotics, and the embedded software that connects them.',
  email: 'srigan.siva@gmail.com',
  githubUsername: 'srigan-s',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/srigan-s',
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/srigan-sivagnanenthirarajah-418601206/',
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Resume',
      href: 'https://drive.google.com/drive/u/0/folders/1Krbx7DbU7BJvlMt0zsL7BW4rIW90jJy-',
      icon: FileText,
      external: true,
    },
    {
      label: 'Email',
      href: 'mailto:srigan.siva@gmail.com',
      icon: Mail,
      external: false,
    },
  ],
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  date: string;
  impact: string;
  image: string;
  tags: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: 'microalchemy',
    role: 'Founding Robotics Engineering Intern',
    company: 'MicroAlchemy',
    date: 'September 2026 – December 2026',
    impact:
      'Designed the 150 mm wafer-transport robot end to end, including its power schematics, sensor board, and compute architecture. Implemented its ROS2/Rust software for perception, sensor fusion, navigation, and motion control.',
    image: '/microalchemy.png',
    tags: ['Rust', 'Gazebo', 'NVIDIA Jetson', 'Raspberry Pi', 'LiDAR / IR / ToF', 'Dijkstra Path Planning', 'PID Control', 'Power Schematics', 'Custom PCB'],
  },
  {
    id: 'wiz-robotics',
    role: 'Robotics Engineering Intern',
    company: 'Wiz Robotics',
    // TODO: Replace with the exact internship date range from your resume.
    date: 'January 2026 - April 2026',
    impact: 'Lead Engineer of client robotics team, built robotics integrations across IoT software, perception, and hardware validation.',
    image: '/wizrobotics.webp',
    tags: ['Robotics', 'Java', 'C++', 'OpenCV', 'Python', 'PID Control', 'Power Schematics', 'Embedded'],
  },
  {
    id: 'watonomous',
    role: 'Robotics Engineer',
    company: 'WATonomous',
    date: 'September 2025 – December 2025',
    impact: 'Contributed to a MuJoCo bimanual robot using PPO, EKF estimation, and 50 Hz control, reaching a 97.9% hit rate across 8,192 serves. Validated motor firmware and debugged actuator signals, improving accuracy by 30% and reducing faults by 25%.',
    image: '/wato.jpeg',
    tags: ['MuJoCo', 'PPO', 'EKF', 'Motor Control', 'Oscilloscope', 'Logic Analyzer'],
  },
  {
    id: 'baycrest',
    role: 'Software Engineer Intern',
    company: 'Baycrest',
    // TODO: Replace with the exact internship date range from your resume.
    date: 'May 2025 - August 2025',
    impact: 'Used a brain-computer interface (BCI) to bring brain-signal input into PyTorch-based research simulations.',
    image: '/bay.png',
    tags: ['BCI', 'PyTorch', 'Python', 'Research Simulations'],
  },
  {
    id: 'first-robotics',
    role: 'Firmware Engineering Lead',
    company: 'FIRST Robotics',
    date: 'September 2023 – June 2025',
    impact: 'Led firmware for Northview Robotics Team 6632, integrating cameras, sensors, motor drivers, and networking on a competition robot. Implemented PID control for motor speed and positioning and helped lead the team to the Provincial Championship.',
    image: '/firstcube.jpg',
    tags: ['Firmware', 'Java', 'PID Control', 'Sensors', 'Motor Drivers', 'Networking'],
  },
  {
    id: 'uwaterloo-research',
    role: 'Student Researcher',
    company: 'University of Waterloo',
    // TODO: Replace with the exact research date range from your resume.
    date: 'July 2025',
    impact: 'Researched quantum algorithms and software with graduate researchers.',
    image: '/waterloo.png',
    tags: ['Python', 'Qiskit', 'Research'],
  },
];

export type ProjectItem = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  github?: string;
  article?: string;
  demo?: string;
  demoLabel?: string;
  award?: {
    shortLabel: string;
    label: string;
  };
  media?: {
    type: 'image' | 'video';
    src: string;
    alt: string;
    fit?: 'cover' | 'contain';
    unoptimized?: boolean;
    poster?: string;
    previewSrc?: string;
  };
};

const hiddenProjectIds = new Set([
  'ferroclimb-magnetic-hexapod',
  'autonomous-mobile-manipulator-factory-simulation',
  'ai-robot-umpire',
  'martinrea-factorysight-qa',
  'trackqa',
  'lightlink',
  'colourmash-ai',
  'recruitercall-ai',
  'miniai-web-app',
  'arduino-beatsync',
  'ros2-gnss-nav-demo',
  'fabflow-twin',
]);

const visibleProjectOrder = [
  'robobatter',
  'hcp-schematic-to-fetch',
  'wafer-transport-navigation',
  'fabflow-plc-cell',
  'turret-auto-align',
  'silicon-wafer-robot-power-distribution',
  'cad-turret-build',
  'pillsense',
  'kiwidock-ros2-ev-charging-dock',
];

const allProjects: ProjectItem[] = [
  {
    id: 'fabflow-plc-cell',
    name: 'FabFlow: PLC Inspection and Sorting Cell',
    description:
      'Compiled Structured Text runs a simulated cell that photographs each part, rejects crooked ones and sorts the rest.',
    stack: ['Structured Text', 'Ladder', 'C++', 'Python', 'FreeCAD', 'KiCad'],
    github: 'https://github.com/srigan-s/fabflow-plc-cell',
    media: {
      type: 'video',
      src: '/fabflow-plc-cell/film.mp4',
      alt: 'FreeCAD model of the FabFlow cell with sorted parts in three bins and a red waste bin',
      poster: '/project-posters/fabflow-plc-cell.jpg',
      previewSrc: '/project-previews/fabflow-plc-cell.mp4',
    },
  },
  {
    id: 'robobatter',
    name: 'RoboBatter: MPC and PPO for Humanoid Batting in MuJoCo',
    description:
      'A Unitree G1 hits a 60-foot practice pitch. I tested learned aim separately on 512 unseen slow lobs.',
    stack: ['MuJoCo', 'Python', 'C++', 'MPC', 'PPO'],
    github: 'https://github.com/srigan-s/baseball-humanoid-29DOF',
    article: 'https://medium.com/@srigan.siva/robobatter-mpc-and-ppo-for-humanoid-batting-in-mujoco-791b7f77839b',
    media: {
      type: 'video',
      src: '/robobatter/swing.mp4',
      alt: 'A simulated Unitree G1 swings a bat, seen from the field and overhead',
      poster: '/project-posters/robobatter.jpg',
      previewSrc: '/project-previews/robobatter.mp4',
    },
  },
  {
    id: 'pillsense',
    name: 'PillSense',
    description: 'Recognized by Apple engineers at Cal Hacks for product creativity.',
    stack: ['CAD', '3D Printing', 'Arduino', 'BLE', 'Stepper Motor', 'AI Agents'],
    github: 'https://github.com/praveenachen/PillSense',
    demo: 'https://devpost.com/software/pillsense',
    demoLabel: 'Devpost',
    award: {
      shortLabel: 'Apple Engineering Recognition',
      label: 'Apple Engineering Recognition',
    },
    media: {
      type: 'video',
      src: '/pillsense-teaser-v3.mp4',
      alt: 'PillSense medication dispenser teaser video',
      poster: '/pillsense-thumb.png',
      previewSrc: '/pillsense-teaser-v3.mp4',
      unoptimized: true,
    },
  },
  {
    id: 'ferroclimb-magnetic-hexapod',
    name: 'FerroClimb',
    description:
      'ROS 2 autonomy and safety testbed for an 18-DOF magnetic hexapod, with guarded gait transitions, finite-capacity adhesion, fault injection, and independent safety supervision.',
    stack: ['ROS 2 Jazzy', 'Gazebo Harmonic', 'ros2_control', 'Xacro', 'Kinematics', 'Fault Injection'],
    github: 'https://github.com/srigan-s/FerroClimb---Gram',
    media: {
      type: 'video',
      src: '/ferroclimb-demo.mp4',
      alt: 'FerroClimb magnetic hexapod autonomy testbed running in Gazebo Harmonic',
    },
  },
  {
    id: 'hcp-schematic-to-fetch',
    name: 'HCP Schematic-to-Fetch',
    description:
      'Multimodal AI and hardware pipeline that turns circuit schematics into a structured BOM, then visually identifies and stages components with a robot arm.',
    stack: ['Python', 'Vision Language Model', 'Raspberry Pi', 'Baseten', 'OpenCV', 'Flask'],
    github: 'https://github.com/Kashan030704/SchematicParserHTN2026',
    demo: 'https://devpost.com/software/hcp-schematic-to-fetch-robot-arm',
    demoLabel: 'Devpost',
    award: {
      shortLabel: 'HTN Finalist',
      label: 'Hack the North · Huawei OMNI Multimodal AI Track Finalist',
    },
    media: {
      type: 'video',
      src: '/hcp-schematic-to-fetch-demo.mp4',
      alt: 'HCP Schematic-to-Fetch multimodal AI and robot-arm demonstration',
      poster: '/project-posters/hcp-schematic-to-fetch.jpg',
      previewSrc: '/project-previews/hcp-schematic-to-fetch.mp4',
    },
  },
  {
    id: 'kiwidock-ros2-ev-charging-dock',
    name: 'KiwiDock',
    description:
      'ROS 2 Jazzy autonomous mobile EV charging dock with RViz simulation, Rust safety supervision, live telemetry, and a React dashboard.',
    stack: ['ROS 2 Jazzy', 'Rust', 'rclpy', 'RViz2', 'React', 'SSE'],
    github: 'https://github.com/srigan-s/KiwiDock',
    media: {
      type: 'video',
      src: '/kiwidock-web.mp4',
      alt: 'KiwiDock ROS 2 autonomous mobile EV charging dock simulation preview',
      poster: '/project-posters/kiwidock-ros2-ev-charging-dock.jpg',
      previewSrc: '/project-previews/kiwidock-ros2-ev-charging-dock.mp4',
    },
  },
  {
    id: 'autonomous-mobile-manipulator-factory-simulation',
    name: 'Autonomous Mobile Manipulator Factory Simulation',
    description:
      'ROS 2 Jazzy and Gazebo factory simulation where a mobile manipulator follows a marked path, raises its arm, handles payloads, and completes two station drop-offs.',
    stack: ['ROS 2 Jazzy', 'Gazebo', 'rclpy', 'URDF', 'SDF', 'Docker'],
    github: 'https://github.com/srigan-s/rockwell-demo',
    media: {
      type: 'video',
      src: '/rockwell-mobile-manipulator.mp4',
      alt: 'Autonomous mobile manipulator completing a Gazebo factory material handling workflow',
    },
  },
  {
    id: 'fabflow-twin',
    name: 'FabFlow Twin',
    description:
      'Interactive 3D semiconductor fab digital twin for wafer transport, scheduling strategy comparison, fault scenarios, and live throughput analytics.',
    stack: ['React', 'TypeScript', 'React Three Fiber', 'Zustand', 'Recharts', 'Tailwind CSS', 'Vitest'],
    github: 'https://github.com/srigan-s/microalchemy-demo',
    media: {
      type: 'video',
      src: '/fabflow.mp4',
      alt: 'FabFlow Twin 3D wafer transport and scheduling digital twin preview',
      poster: '/project-posters/fabflow-twin.jpg',
      previewSrc: '/project-previews/fabflow-twin.mp4',
    },
  },
  {
    id: 'ros2-gnss-nav-demo',
    name: 'ROS2 GNSS RC Car Navigation',
    description: 'Autonomous waypoint navigation simulation with noisy GNSS, IMU telemetry, RViz2, and validation plots.',
    stack: ['ROS2 Jazzy', 'Python', 'GNSS/PNT', 'RViz2'],
    github: 'https://github.com/srigan-s/rc-car-calian',
    media: {
      type: 'video',
      src: '/ros2-gnss-nav-demo-web.mp4',
      alt: 'ROS2 GNSS navigation simulation preview',
      poster: '/project-posters/ros2-gnss-nav-demo.jpg',
      previewSrc: '/project-previews/ros2-gnss-nav-demo.mp4',
    },
  },
  {
    id: 'wafer-transport-navigation',
    name: 'Wafer Transport Navigation',
    description: 'Tape-route planning with Dijkstra, IR line control, QR checkpoints, and MQTT messaging.',
    stack: ['Python', 'Dijkstra', 'PID Control', 'IR Sensors', 'QR Codes', 'MQTT'],
    media: {
      type: 'video',
      src: '/wafer-navigation-demo.mp4',
      alt: 'Wafer transport robot and branching black-tape navigation track',
      poster: '/project-posters/wafer-navigation.jpg',
      previewSrc: '/project-previews/wafer-navigation.mp4',
    },
  },
  {
    id: 'turret-auto-align',
    name: 'Turret Auto Align',
    description: 'FRC vision and controls project for keeping a turret centered using Limelight, AprilTags, and ML tuning.',
    stack: ['Java', 'Limelight', 'AprilTag', 'Python'],
    github: 'https://github.com/srigan-s/ML-PID-Tuner',
    media: {
      type: 'video',
      src: '/turret-auto-align-field.mov',
      alt: 'Turret auto align field preview',
      poster: '/project-posters/turret-auto-align.jpg',
      previewSrc: '/project-previews/turret-auto-align.mp4',
    },
  },
  {
    id: 'ai-robot-umpire',
    name: 'AI Robot Umpire',
    description:
      "Computer-vision baseball umpire prototype that tracks a batter's pose, estimates a dynamic strike zone, simulates incoming pitches, and calls balls or strikes in real time.",
    stack: ['FastAPI', 'OpenCV', 'MediaPipe', 'React', 'Computer Vision'],
    github: 'https://github.com/srigan-s/AIRoboUmpire',
    media: {
      type: 'video',
      src: '/ai-robot-umpire.mov',
      alt: 'AI Robot Umpire webcam strike-zone prototype preview',
    },
  },
  {
    id: 'martinrea-factorysight-qa',
    name: 'Martinrea FactorySight QA',
    description:
      'Full-stack computer vision inspection station that captures webcam frames, runs an explainable OpenCV QA pipeline, stores results in SQLite, and displays live factory KPIs.',
    stack: ['Python', 'OpenCV', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'TailwindCSS'],
    media: {
      type: 'video',
      src: '/martinrea-factorysight.mp4',
      alt: 'Martinrea FactorySight QA computer vision inspection dashboard preview',
    },
  },
  {
    id: 'miniai-web-app',
    name: 'MiniAI Web App',
    description: 'Gamified AI education platform for younger students, built as a live product experience.',
    stack: ['Next.js', 'React', 'PostgreSQL', 'Education'],
    github: 'https://github.com/srigan-s/MiniAIWebApp',
    demo: 'https://miniai.ca/',
    media: {
      type: 'video',
      src: '/miniai-preview.mov',
      alt: 'MiniAI web app preview',
      poster: '/project-posters/miniai-web-app.jpg',
      previewSrc: '/project-previews/miniai-web-app.mp4',
    },
  },
  {
    id: 'cad-turret-build',
    name: 'Custom Turret CAD Build',
    description: 'Designed and built a turret in Onshape with physics-based iteration, goBILDA motor tuning, CNC plates, and 3D printed mounts.',
    stack: ['Onshape', 'CAD', 'goBILDA', 'CNC', '3D Printing', 'Mechanics'],
    demo: 'https://cad.onshape.com/documents/a19be521f238979b5c8bcd0f/w/52bc6631464a58f3948e8ccc/e/cc89d384c3c5cbe2717bc0b5?renderMode=0&uiState=6a0a5eaa6b77a2ef443cba0e',
    media: {
      type: 'image',
      src: '/onshape.png',
      alt: 'Onshape turret CAD preview',
    },
  },
  {
    id: 'trackqa',
    name: 'TrackQA',
    description:
      'Full-stack engineering dashboard for debugging optical and electromagnetic 3D tracking integrations with live 6D pose visualization.',
    stack: ['Java', 'WebSocket', 'React', 'TypeScript', 'Three.js', 'Gemini API'],
    media: {
      type: 'video',
      src: '/trackqa-demo.mov',
      alt: 'TrackQA 3D tracking dashboard preview',
    },
  },
  {
    id: 'colourmash-ai',
    name: 'ColourMashAI',
    description: "Cognitive support app for Alzheimer's and dementia users through pattern-recognition games.",
    stack: ['Next.js', 'React', 'OpenAI API', 'TensorFlow.js'],
    github: 'https://github.com/srigan-s/ColourMash',
    demo: 'https://colourmash.netlify.app/',
    media: {
      type: 'image',
      src: '/colourmash.png',
      alt: 'ColourMashAI interface preview',
    },
  },
  {
    id: 'lightlink',
    name: 'LightLink',
    description:
      'Browser-based optical modem firmware demo with BPSK modulation, noisy channel simulation, C++ DSP telemetry, and validation dashboards.',
    stack: ['C++', 'FastAPI', 'React', 'DSP', 'BPSK', 'ASIC telemetry'],
    media: {
      type: 'video',
      src: '/lightlink-dsp-firmware-simulator.mov',
      alt: 'LightLink optical modem firmware simulator dashboard preview',
    },
  },
  {
    id: 'silicon-wafer-robot-power-distribution',
    name: 'Power Distribution for Silicon Wafer Transport Robot',
    description:
      'KiCad power architecture, GPIO IR sensing, and Motor HAT control for an autonomous wafer transport robot.',
    stack: ['KiCad', 'Raspberry Pi 5', 'GPIO', 'I²C', 'Motor HAT', 'IR Line Tracking'],
    media: {
      type: 'image',
      src: '/wafer-power-schematic.png',
      alt: 'KiCad power distribution schematic for the silicon wafer transport robot',
      fit: 'contain',
    },
  },
  {
    id: 'arduino-beatsync',
    name: 'Arduino BeatSync',
    description: 'Physical audiovisual system that syncs LED behavior to music timing with Arduino control.',
    stack: ['Arduino', 'C++', 'PWM Timing', 'LED Control'],
    github: 'https://github.com/srigan-s/ArduinoBeatSync',
    demo: 'https://github.com/srigan-s/ArduinoBeatSync',
    media: {
      type: 'image',
      src: '/arduino.jpg',
      alt: 'Arduino BeatSync hardware preview',
    },
  },
  {
    id: 'recruitercall-ai',
    name: 'RecruiterCallAI',
    description: 'Interview simulator that generates recruiter-style prompts and feedback with AI-assisted flows.',
    stack: ['TypeScript', 'OpenAI API', 'React', 'PostgreSQL'],
    github: 'https://github.com/srigan-s/RecruiterCallAI',
    demo: 'https://recruitercallgan.netlify.app/',
    media: {
      type: 'image',
      src: '/recruitercall.png',
      alt: 'RecruiterCallAI preview',
    },
  },
];

export const projects = allProjects
  .filter((project) => !hiddenProjectIds.has(project.id))
  .sort(
    (firstProject, secondProject) =>
      visibleProjectOrder.indexOf(firstProject.id) - visibleProjectOrder.indexOf(secondProject.id),
  );

const turretTrainingSnippet = `import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error

FEATURE_COLUMNS = [
    "rise_time",
    "settling_time",
    "overshoot_pct",
    "steady_state_error",
    "oscillation_score",
]

LABEL_COLUMNS = ["p_multiplier", "i_multiplier", "d_multiplier"]

df = pd.read_csv("datasets/step_features.csv").dropna(subset=LABEL_COLUMNS)
X = df[FEATURE_COLUMNS].fillna(0.0)

for label in LABEL_COLUMNS:
    X_train, X_test, y_train, y_test = train_test_split(
        X,
        df[label],
        test_size=0.2,
        random_state=42,
    )
    model = RandomForestRegressor(n_estimators=200, max_depth=8)
    model.fit(X_train, y_train)
    print(label, mean_absolute_error(y_test, model.predict(X_test)))`;

const factorySightInspectionSnippet = `if area_ratio < MIN_OBJECT_AREA_RATIO:
    defects.append("undersized_or_too_far")
    status = "FAIL"
elif area_ratio > MAX_OBJECT_AREA_RATIO:
    defects.append("oversized_or_too_close")
    status = "FAIL"
elif _object_touches_border(frame, detection):
    defects.append("partial_part")
    status = "REVIEW"
else:
    status = "PASS"`;

const projectById = (id: string) => allProjects.find((project) => project.id === id)!;

export type ProjectDetail = ProjectItem & {
  eyebrow: string;
  summary: string;
  year: string;
  role: string;
  heroCaption?: string;
  bullets: string[];
  videoUrl?: string;
  videoEmbedUrl?: string;
  heroVideo?: string;
  heroPoster?: string;
  heroPortrait?: boolean;
  highlights: Array<{
    title: string;
    copy: string;
  }>;
  sections: Array<{
    title: string;
    copy: string;
  }>;
  videos?: Array<{
    title: string;
    src: string;
    poster?: string;
    orientation?: 'portrait';
  }>;
  images?: Array<{
    title: string;
    src: string;
    alt: string;
  }>;
  architectureImages?: Array<{
    title: string;
    src: string;
    mobileSrc?: string;
    alt: string;
  }>;
  architectureSummary?: string;
  architecturePlacement?: 'after-overview' | 'after-notes';
  code?: {
    label: string;
    snippet: string;
  };
};

const allProjectDetails: ProjectDetail[] = [
  {
    ...projectById('fabflow-plc-cell'),
    bullets: [
      'Wrote the inspection and sorting sequence in IEC 61131-3 Structured Text and Ladder.',
      'Built the simulated plant, C++ vision, operator screens, CAD and electrical schematic around it.',
      'Ran 10,000 simulated parts through the compiled PLC code with none lost or aborted.',
    ],
    eyebrow: 'PLC controls / Machine vision / Virtual commissioning',
    year: '2026',
    role: 'PLC logic, simulation, vision, CAD, electrical design and testing',
    summary:
      'An automated cell that checks each part with a camera, bins the bad ones and sorts the good ones. Real PLC code makes every decision. The machine around it is simulated.',
    heroVideo: '/fabflow-plc-cell/film.mp4',
    heroPoster: '/project-posters/fabflow-plc-cell.jpg',
    heroCaption:
      'The FreeCAD model replays traces from compiled PLC code, then the film covers the engineering. Playback is sped up in places. Music: “Voltaic” by Kevin MacLeod (incompetech.com), edited, CC BY 4.0.',
    highlights: [
      {
        title: 'The PLC decides',
        copy: '21 states control clamping, inspection, routing and sorting. Each move waits for sensor feedback before the next one starts.',
      },
      {
        title: 'It fails predictably',
        copy: 'If the camera drops out, the belt stops and the red light comes on. An operator must clear the part, reset and press Start again.',
      },
      {
        title: '10,000 parts, none lost',
        copy: '5,000 good parts passed and 5,000 bad parts were rejected in an offline run of the compiled PLC code.',
      },
    ],
    architectureImages: [{
      title: 'KiCad schematic: 12 inputs and 11 outputs, each labelled with its cable, terminal and PLC tag',
      src: '/fabflow-plc-cell/schematic.webp',
      alt: 'FabFlow electrical schematic with power domains, remote inputs and outputs, and PLC register addresses',
    }],
    images: [
      {
        title: 'Camera fault: belt off, red light on',
        src: '/fabflow-plc-cell/fault.webp',
        alt: 'FreeCAD view of the cell stopped by a camera fault, with live PLC tag values on the camera, belt and red light',
      },
      {
        title: 'Photo results must match the current part',
        src: '/fabflow-plc-cell/code.webp',
        alt: 'Structured Text inspection handshake beside the session, request, carrier and reply time checks',
      },
      {
        title: 'The 21-state sequence',
        src: '/fabflow-plc-cell/sequence.webp',
        alt: 'Grid of the 21 PLC states with the active path highlighted',
      },
    ],
    sections: [
      {
        title: 'PLC and communications',
        copy: '895 lines of Structured Text plus a Ladder start permissive. The code runs offline through the MATIEC compiler for tests, and on OpenPLC Runtime v4 over Modbus TCP for the live cell. OPC UA and MQTT publish the data, and PostgreSQL stores the history.',
      },
      {
        title: 'Inspection',
        copy: 'C++20 with OpenCV and ZXing reads the part code and measures its angle from generated images. A tilt over 5° is a reject. The PLC also refuses late results and any that belong to another session, request or part.',
      },
      {
        title: 'Robot and drives',
        copy: 'An optional six-axis arm in MuJoCo replaces the pushers and placed 9 of 9 parts in simulation. Separate drive studies cover a 10 kHz motor current loop in C++ and CAN encoder firmware in C, both run on a computer rather than a board.',
      },
      {
        title: 'Testing',
        copy: '97 commissioning cases cover normal runs, faults, recovery and restarts. Every push to GitHub also runs more than 200 automated tests, plus a build and smoke test of the ARM64 image.',
      },
      {
        title: 'What is still open',
        copy: 'Nothing here has run on physical hardware. The long live-controller run has not passed yet because of watchdog trips on my laptop, and the CODESYS import is untested. The interlocks are simulated and are not a certified safety system.',
      },
    ],
    code: {
      label: 'Matching a photo to the part in front of the camera',
      snippet: `Matched := Tx.CurrentState = WaitForResult AND Tx.Pending AND Rx.DI_InspectionDone
    AND Rx.ResultSessionID = Tx.ControllerSessionID
    AND Rx.ResultRequestID = Tx.InspectionRequestID
    AND Rx.ResultCarrierID = Tx.ActiveCarrierID
    AND Rx.NowMs - SentAt < Rx.TimeoutMs;`,
    },
  },
  {
    ...projectById('robobatter'),
    eyebrow: 'Humanoid control / Reinforcement learning',
    year: '2026',
    role: 'Simulation, whole-body control and policy training',
    summary: 'MPC kept a Unitree G1 balanced through a 60-foot practice pitch. I tested PPO’s aim separately on 512 unseen slow lobs.',
    heroPoster: '/robobatter/swing.jpg',
    heroCaption: '60 ft · 90.9 mph · 20 g practice ball. Three views of one model-based swing, with slow motion at impact. No neural network drives this demo.',
    bullets: [
      'Built a 100 Hz torque controller for a floating-base humanoid with two friction grippers.',
      'Compared learned and rule-based aiming on 512 held-out slow lobs.',
    ],
    highlights: [],
    sections: [
      {
        title: 'What the robot knows',
        copy: 'A ballistic Kalman filter predicts the crossing from noisy 3D samples every 10 ms. An error-state extended Kalman filter combines IMU, encoder and foot contact data for the original residual policy. The later aim policy uses only the ball forecast. The torque controller reads simulated robot state.',
      },
      {
        title: 'What the policy can change',
        copy: 'The first network adjusted five swing parameters but matched MPC on exactly 107 of 128 lobs. I shortened the windup to 260 ms and the stroke to 500 ms, then gave the new actor one choice at commitment: −8, 0 or +8 mm. It cannot override a declined swing or bypass the feasibility check.',
      },
      {
        title: 'How I trained and scored it',
        copy: 'I simulated each feasible choice on a bank of 1,024 training lobs. Each of three PPO runs sampled 32,768 decisions, receiving only the chosen reward. Training speeds were 1.18–1.32 m/s horizontally. The 512 test lobs were outside that range. Each policy faced the same camera noise, missing frames, grip friction and bat mass for each pitch.',
      },
    ],
  },
  {
    ...projectById('wafer-transport-navigation'),
    eyebrow: 'Robot Navigation / Route Planning / Line Control',
    year: '2026',
    role: 'Navigation planning, control, and system integration',
    summary: 'Built a graph-based route planner and line-tracking control for a wafer transport robot, with QR checkpoints and MQTT messaging.',
    heroVideo: '/wafer-navigation-demo.mp4',
    heroPortrait: true,
    heroCaption: 'Wafer transport robot on a branching black-tape test track',
    bullets: [
      'Mapped the tape network into nodes and weighted edges, then used Dijkstra to select routes.',
      'Integrated QR-code checkpoints and MQTT messages with the navigation workflow.',
      'Tuned IR-guided line control; Kalman sensor fusion is a planned extension.',
    ],
    highlights: [
      {
        title: 'Dijkstra path planning',
        copy: 'Represented tape segments, intersections, and lane changes as a graph to plan between checkpoints.',
      },
      {
        title: 'QR + MQTT integration',
        copy: 'Used QR markers for checkpoint identification and MQTT to communicate navigation state.',
      },
      {
        title: 'Later addition: Kalman filtering',
        copy: 'Designed a future fusion stage for IR and camera tape-edge measurements before PID steering.',
      },
    ],
    sections: [
      {
        title: 'Navigation workflow',
        copy: 'The route graph captures branches and intersection choices. Dijkstra selects a path; line control follows the tape while QR checkpoints provide discrete location cues and MQTT carries state updates.',
      },
      {
        title: 'Planned filtering extension',
        copy: 'The Kalman diagram proposes fusing IR and camera tape-edge measurements into lateral and heading error estimates. Its stated rates are design targets, not measured performance.',
      },
    ],
    architectureSummary: 'Route-map construction, current control, and a planned sensor-fusion extension.',
    architectureImages: [
      {
        title: 'Tape map generation and graph pruning',
        src: '/wafer-navigation-map.png',
        alt: 'Map-generation diagram showing tape-path nodes and edges, discretization, pruning, and lane-switch connections',
      },
      {
        title: 'IR line tracking and PID control diagram',
        src: '/wafer-navigation-control.png',
        alt: 'Control loop connecting four IR sensors, edge estimation, PID steering, motor mixing, and the robot',
      },
      {
        title: 'Planned Kalman fusion for tape tracking',
        src: '/wafer-navigation-kalman.png',
        alt: 'Proposed Kalman filter combining IR and camera tape-edge measurements for lateral and heading error',
      },
    ],
  },
  {
    ...projectById('pillsense'),
    eyebrow: 'Cal Hacks 13.0 / Embedded Hardware / Agentic AI',
    year: '2026',
    role: 'CAD, hardware selection, firmware, and agent workflow integration',
    summary: 'A CAD-built medication dispenser with Bluetooth firmware and caregiver workflows, recognized by Apple engineers at Cal Hacks.',
    videoUrl: 'https://www.youtube.com/watch?v=yeYd--OyaCk',
    heroVideo: '/pillsense-teaser-v3.mp4',
    bullets: [
      'Fully designed and customized the rotating dispenser CAD and 3D-printed the carousel and enclosure.',
      'Selected the Arduino UNO R4 WiFi, 28BYJ-48 stepper, ULN2003 driver, and status LEDs for the physical prototype.',
      'Built and debugged firmware for motor positioning, LED feedback, and Bluetooth Low Energy control from the web app.',
      'Connected BLE firmware events to Claude and Fetch.ai missed-dose workflows that review schedules and patient reports before suggesting caregiver follow-up.',
      'Prototyped computer-vision gesture checks and a voice companion while keeping observed activity separate from confirmed ingestion.',
      'Recognized by Apple engineers at Cal Hacks for the product’s creativity.',
    ],
    highlights: [
      {
        title: 'Physical dispenser',
        copy: 'Designed and 3D-printed the rotating carousel and enclosure, then integrated the stepper motor and status LEDs.',
      },
      {
        title: 'Connected firmware',
        copy: 'Built Arduino firmware for motor positioning and LED feedback, with Bluetooth control from the web app.',
      },
      {
        title: 'Caregiver workflow',
        copy: 'Connected device events to missed-dose investigations while keeping observed activity separate from confirmed ingestion.',
      },
    ],
    sections: [
      {
        title: 'From CAD to a working device',
        copy: 'I designed the rotating dispenser in CAD, printed the carousel and enclosure, selected the Arduino UNO R4 WiFi, stepper motor, driver, and LEDs, and assembled the physical prototype.',
      },
      {
        title: 'Firmware and app connection',
        copy: 'The firmware positions the carousel and reports device state through LED feedback. Bluetooth Low Energy connects those device actions to the web app.',
      },
      {
        title: 'What the prototype can say',
        copy: 'Device movement, camera observations, and patient reports are separate signals. The workflow can surface a missed-dose concern for caregiver follow-up without treating an observation as proof that a dose was taken.',
      },
    ],
    images: [
      {
        title: 'Breadboard prototype and status LED',
        src: '/pillsense-prototype.png',
        alt: 'PillSense Arduino UNO R4 WiFi breadboard prototype with wiring, a status LED, and a motor driver board',
      },
    ],
  },
  {
    ...projectById('ferroclimb-magnetic-hexapod'),
    bullets: [
      'Built an 18-DOF magnetic hexapod autonomy testbed in ROS 2 and Gazebo.',
      'Implemented guarded gaits, per-foot adhesion limits, and stability checks.',
      'Added independent fault monitoring and recovery; magnetic forces are not yet coupled into Gazebo physics.',
    ],
    eyebrow: 'ROS 2 Jazzy / Gazebo Harmonic / Safety-Critical Autonomy',
    year: '2026',
    role: 'Autonomy, control, fault management, safety architecture, and simulation',
    summary:
      'FerroClimb is a ROS 2 Jazzy autonomy and fault-management testbed for an 18-degree-of-freedom magnetic hexapod designed to operate on ferromagnetic structures. It combines guarded gait control, finite-capacity adhesion modeling, stability validation, and independent safety supervision in Gazebo Harmonic.',
    heroVideo: '/ferroclimb-demo.mp4',
    architecturePlacement: 'after-overview',
    architectureSummary:
      'FerroClimb separates simulation, autonomy, and safety into independently testable ROS 2 components. Solid paths show the primary control loop; dashed paths show monitoring, fault injection, and telemetry.',
    architectureImages: [
      {
        title:
          'FerroClimb’s closed-loop ROS 2 architecture. Estimation and adhesion state feed the stability validator, while an independent safety supervisor can slow, hold, recover, or stop the robot.',
        src: '/ferroclimb-architecture.svg',
        mobileSrc: '/ferroclimb-architecture-mobile.svg',
        alt: 'Architecture diagram showing the Gazebo steel environment and hexapod feeding sensor data into estimation, stability validation, gait control, ros2_control, and the robot, with independent adhesion, mission, safety, fault injection, and telemetry systems',
      },
    ],
    highlights: [
      {
        title: 'Guarded Locomotion',
        copy:
          'Analytical leg kinematics, quintic foot trajectories, tripod and ripple gaits, and a floor-to-wall transition state machine are gated by support-region and stability checks.',
      },
      {
        title: 'Finite-Capacity Adhesion',
        copy:
          'Each magnetic foot tracks attachment, normal and shear load, utilization, slip, and reliability instead of being modeled as an unlimited fixed constraint.',
      },
      {
        title: 'Fault-Aware Safety',
        copy:
          'An independent supervisor monitors stability, attitude, contacts, adhesion load, joint limits, data freshness, and heartbeat before slowing, holding, recovering, or stopping motion.',
      },
    ],
    sections: [
      {
        title: '18-DOF robot and simulation',
        copy:
          'A modular Xacro model describes the six-legged robot and its 18 actuated joints. Gazebo Harmonic provides the steel floor-and-wall environment, ros2_control joint interfaces, IMU measurements, joint feedback, and foot-contact sensing used by the autonomy stack.',
      },
      {
        title: 'Kinematics and gait control',
        copy:
          'The control package implements analytical inverse and forward kinematics for each leg, smooth quintic foot trajectories, tripod and ripple gait logic, and a guarded floor-to-wall transition state machine. A foot release is permitted only when the remaining contacts preserve a valid support region and sufficient stability margin.',
      },
      {
        title: 'Stability and adhesion model',
        copy:
          'The adhesion manager reports attachment state, normal and shear loading, load utilization, slip detection, and reliability for every foot. Overloaded, slipping, or failed contacts are removed from the support calculation so stability decisions reflect the contacts that can still carry load.',
      },
      {
        title: 'Independent safety supervision',
        copy:
          'A separate safety supervisor watches contact count, stability margin, robot attitude, adhesion utilization, joint limits, data freshness, and system heartbeat. Depending on severity, it can reduce speed, hold motion, initiate recovery, or latch an emergency stop.',
      },
      {
        title: 'Fault injection and recovery',
        copy:
          'The mission manager coordinates the demonstration and deliberately disables one magnetic foot. The robot detects the failure, prevents additional foot releases, maintains support on the remaining contacts, and resumes only after recovery conditions are satisfied.',
      },
      {
        title: 'Current validation boundary',
        copy:
          'The Gazebo demo uses a bounded model-level force for deterministic movement toward the wall. The autonomy, stability, safety, and fault-management components are executable and testable, but per-foot magnetic forces are not yet coupled into Gazebo physics; FerroClimb is therefore presented as an autonomy testbed, not a physically validated climbing simulation.',
      },
    ],
  },
  {
    ...projectById('hcp-schematic-to-fetch'),
    bullets: [
      'Converted circuit schematics into a structured bill of materials.',
      'Exposed BOM and robot capabilities through bounded AI tools.',
      'Used camera localization to guide a robot arm in picking and staging components.',
      'Selected as a Hack the North Huawei OMNI Multimodal AI track finalist.',
    ],
    eyebrow: 'Hack the North 2026 / Multimodal AI / Hardware Automation',
    year: '2026',
    role: 'Multimodal AI, perception, hardware integration, and end-to-end system design',
    summary:
      'Turns a circuit schematic into a bill of materials, then uses vision and a robot arm to find and stage the components.',
    heroVideo: '/hcp-schematic-to-fetch-demo.mp4',
    highlights: [
      {
        title: 'Schematic to structured BOM',
        copy:
          'The ingestion layer converts an uploaded circuit schematic into validated component data that downstream reasoning and hardware services can consume predictably.',
      },
      {
        title: 'Context-aware orchestration',
        copy:
          'HCP exposes the BOM, robot capabilities, and workspace state as bounded tools, keeping high-level LLM reasoning separate from deterministic motion execution.',
      },
      {
        title: 'Vision-guided retrieval',
        copy:
          'Camera-based visual grounding connects detected component locations to the work area so the arm can find, pick, and stage parts for assembly.',
      },
    ],
    sections: [
      {
        title: 'End-to-end architecture',
        copy:
          'The finalist prototype links six distinct stages: PDF schematic ingestion, component extraction, structured BOM generation, HCP tool exposure, multimodal reasoning, and physical manipulation. Keeping those stages modular made it possible to debug document understanding, perception, and robot behavior independently before integrating the full workflow.',
      },
      {
        title: 'Schematic ingestion and BOM contract',
        copy:
          'The front end accepts a circuit schematic and passes it through a document-intelligence pipeline that identifies required parts. Results are normalized into a structured bill of materials rather than left as free-form model text, giving later stages stable component names and quantities to reason over.',
      },
      {
        title: 'Hardware Context Protocol boundary',
        copy:
          'HCP acts as the interface between AI reasoning and the physical system. It presents the model with the approved BOM, available hardware actions, and workspace context as explicit tools. The model decides which high-level action is appropriate; deterministic motion-control code remains responsible for coordinates, actuator commands, and execution constraints.',
      },
      {
        title: 'Camera perception and localization',
        copy:
          'The camera observes the workbench and grounds component detections in a consistent workspace reference frame. Those detections are translated into arm-relative targets, closing the gap between a symbolic component request and a physical location the manipulator can approach.',
      },
      {
        title: 'Manipulation and system integration',
        copy:
          'Once a target component is selected and localized, the 3D-printed SO-100 arm executes the pick-and-stage sequence shown in the hackathon demo. The largest integration challenge was maintaining clean boundaries across PDF processing, model outputs, vision coordinates, and hardware control while still delivering one responsive workflow.',
      },
      {
        title: 'Finalist result and next direction',
        copy:
          'The project was selected as a Hack the North finalist in the Huawei OMNI Multimodal AI track. The next step is moving from schematic-to-fetch toward schematic-to-build: richer symbol and value extraction, recognition beyond fiducial tags, and manipulation workflows that can assist with component placement as well as retrieval.',
      },
      {
        title: 'Repository evolution',
        copy:
          'The linked repository continues beyond the original SO-100 hackathon demo with a DJI RoboMaster EP execution path, explicit human approval gates, bounded image-based approach control, and fail-stop behavior. This page documents the finalist system shown in the video while the source link reflects the project’s continuing technical development.',
      },
    ],
  },
  {
    ...projectById('kiwidock-ros2-ev-charging-dock'),
    bullets: [
      'Simulated autonomous EV charging dock navigation and alignment in ROS 2.',
      'Built a Rust safety supervisor with human-zone hold and charging interlocks.',
      'Streamed robot state and safety events to a live React dashboard.',
    ],
    eyebrow: 'ROS 2 Jazzy / Rust Safety Core / EV Charging Robotics',
    year: '2026',
    role: 'Robotics stack, safety supervisor, simulation, and dashboard',
    summary:
      'A ROS 2 EV charging robot simulation with dock alignment, safety interlocks, and a live dashboard.',
    heroVideo: '/kiwidock-web.mp4',
    architectureImages: [{
      title: 'KiwiDock system architecture',
      src: '/kiwidock-system-architecture.png',
      alt: 'KiwiDock ROS 2 simulation, Rust safety core, and dashboard system architecture',
    }],
    highlights: [
      {
        title: 'Full Robotics Stack',
        copy:
          'Built as a ROS 2 system with Python rclpy nodes, URDF/Xacro robot description, standard ROS messages, RViz2 world visualization, and live browser telemetry.',
      },
      {
        title: 'Rust Safety Supervisor',
        copy:
          'Safety-critical docking logic lives in Rust with a typed state machine, unicycle control, sensor freshness checks, battery reserve checks, and ROS-free unit tests.',
      },
      {
        title: 'Human-zone SAFE_HOLD',
        copy:
          'A moving human actor crosses the docking area. When the zone is occupied, the robot publishes zero velocity, disables charging, enters SAFE_HOLD, and resumes automatically when clear.',
      },
    ],
    sections: [
      {
        title: 'Project overview',
        copy:
          'The demo starts the robot at a depot, routes it through a parking-lot scene, approaches a parked Tesla Model 3-style vehicle, aligns the end effector with the charging dock, verifies clearance, and enables charging only after the safety supervisor reaches a safe charging state.',
      },
      {
        title: 'ROS 2 simulation nodes',
        copy:
          'robot_sim.py applies a unicycle motion model from /cmd_vel and publishes /odom, /tf, and /robot_path. sensor_sim.py publishes LaserScan and BatteryState data with obstacle, stale-sensor, human-zone, and low-battery fault behavior. human_sim.py publishes the moving actor pose, path, presence, and safety-zone state.',
      },
      {
        title: 'World and supervisor bridge',
        copy:
          'world_visualizer.py renders the parking lot, vehicle, dock target, safety zone, robot path, human actor, faults, and status labels in RViz. docking_supervisor_adapter.py bridges ROS telemetry into the Rust core, then publishes /cmd_vel, /dock_state, /safety_events, /charging_enabled, and /status_markers.',
      },
      {
        title: 'Safety-critical Rust core',
        copy:
          'The Rust supervisor owns the docking state flow from IDLE through APPROACHING, FINE_ALIGNING, VERIFYING_CLEARANCE, DOCKED, CHARGING, and COMPLETE. Any obstacle, human-zone, stale sensor, low battery, pose tolerance, or yaw tolerance issue moves the system into SAFE_HOLD with charging disabled.',
      },
      {
        title: 'Live dashboard telemetry',
        copy:
          'dashboard_bridge.py converts ROS telemetry into JSON snapshots and Server-Sent Events for the React 19 dashboard. The browser view shows robot telemetry, battery state, obstacle range, human-zone status, docking state, connector gap, yaw error, and an SVG close-up of the end effector aligning with the charge port.',
      },
      {
        title: 'Build and validation stack',
        copy:
          'The system targets Ubuntu 24.04 on WSL2, ROS 2 Jazzy, Python rclpy nodes, Cargo for Rust builds and tests, colcon for workspace builds, RViz2 visualization, Vite frontend tooling, HTML/CSS/SVG visualization, and a 60 Hz simulation and telemetry update target.',
      },
    ],
    videos: [
      {
        title: 'KiwiDock autonomous docking and safety-hold walkthrough',
        src: '/kiwidock-web.mp4',
      },
    ],
  },
  {
    ...projectById('autonomous-mobile-manipulator-factory-simulation'),
    bullets: [
      'Built a ROS 2 and Gazebo factory material-handling simulation.',
      'Modeled a mobile manipulator that follows a route and completes two station drop-offs.',
      'Integrated robot control, environment, and repeatable mission launch.',
    ],
    eyebrow: 'ROS 2 Jazzy / Gazebo / Factory Automation Robotics',
    year: '2026',
    role: 'ROS 2 simulation, robot modeling, Gazebo world design, and mission orchestration',
    summary:
      'A full ROS 2 and Gazebo robotics simulation that demonstrates an autonomous mobile manipulator completing a factory-style material handling workflow in real time. The robot starts with a payload in its gripper, performs an initial drop-off, follows a marked yellow route through an industrial workcell, and completes a second raised-bin delivery.',
    heroVideo: '/rockwell-mobile-manipulator.mp4',
    architectureImages: [
      {
        title: 'Technical system breakdown',
        src: '/rockwell-technical-breakdown.svg',
        alt: 'Technical breakdown of the autonomous mobile manipulator factory simulation, including ROS 2 components, factory mission sequence, workspace layout, interfaces, demo modes, and fault recovery logic',
      },
      {
        title: 'ROS 2 node graph',
        src: '/rockwell-system-architecture.svg',
        alt: 'Rockwell mobile manipulator ROS 2 system architecture showing navigation, docking, manipulation, health, telemetry, Gazebo, and RViz components',
      },
    ],
    highlights: [
      {
        title: 'Factory Mission Sequence',
        copy:
          'Scripted a complete material-handling demo from initial arm lift and payload release through path following, workcell navigation, final alignment, and second drop-off.',
      },
      {
        title: 'Custom Mobile Manipulator',
        copy:
          'Modeled the robot in URDF with a differential-drive base, mounted arm links, simulated joints, gripper fingers, and a visible carried payload.',
      },
      {
        title: 'ROS-Gazebo Integration',
        copy:
          'Used ros_gz_sim and ros_gz_bridge to connect Gazebo transport topics with ROS 2 velocity, odometry, joint command, camera, lidar, and state publication flows.',
      },
    ],
    sections: [
      {
        title: 'Project overview',
        copy:
          'The simulation is built around a factory material-handling workflow rather than an isolated robot animation. The mobile manipulator begins with a payload in its gripper, raises the arm, drops into a receiving station, then drives through a marked factory route toward a second raised receiving box for another release cycle.',
      },
      {
        title: 'Gazebo factory workcell',
        copy:
          'The SDF world includes an industrial floor layout, safety rails, workcell objects, raised bins, receiving stations, visual yellow path markings, Gazebo-modeled props, and Rockwell Automation branded signage integrated into the 3D scene.',
      },
      {
        title: 'Robot model',
        copy:
          'The custom URDF captures the base, wheels, arm links, joints, gripper fingers, and carried payload so the robot reads as a single mobile manipulator system. robot_state_publisher and JointState messages keep the transforms and arm state visible throughout the demo.',
      },
      {
        title: 'Mission control',
        copy:
          'A Python rclpy mission controller sequences the demo end to end, publishing geometry_msgs/Twist commands for the base while coordinating std_msgs/Float64 arm joint targets and gripper release timing for each payload handoff.',
      },
      {
        title: 'Path following',
        copy:
          'Waypoint following logic was tuned for consistent movement along the marked factory path using nav_msgs/Odometry feedback, avoiding the complexity of a full Nav2 stack while still producing predictable autonomous motion through the scene.',
      },
      {
        title: 'Packaging and repeatability',
        copy:
          'The project is organized as a ROS 2 Jazzy workspace with launch files, ament_python packaging, colcon builds, ROS-Gazebo topic bridges, and Docker/Compose support so the full factory demo can be started as a repeatable single-command simulation.',
      },
    ],
    videos: [
      {
        title: 'Mobile manipulator factory material handling demo',
        src: '/rockwell-mobile-manipulator.mp4',
      },
    ],
  },
  {
    ...projectById('fabflow-twin'),
    bullets: [
      'Built an interactive 3D digital twin for semiconductor wafer transport.',
      'Compared routing and dispatch strategies with throughput analytics.',
      'Simulated equipment faults to reveal bottlenecks and recovery behavior.',
    ],
    eyebrow: 'Digital Twin / Semiconductor Manufacturing / Scheduling',
    year: '2026',
    role: 'Simulation engine, 3D digital twin, dispatch logic, and analytics dashboard',
    summary:
      'A 3D semiconductor fab simulation for comparing wafer routing, equipment faults, and throughput.',
    heroVideo: '/fabflow.mp4',
    highlights: [
      {
        title: 'Discrete-event Fab Model',
        copy:
          'Combines deterministic wafer-lot flow with seven process stations, automated vehicle movement, station queues, processing windows, and repeatable experiment runs.',
      },
      {
        title: 'Routing and Dispatch Strategies',
        copy:
          'Compares FIFO, nearest-vehicle, priority-aware, and bottleneck-aware dispatch behavior while vehicles respond to queue congestion, blocked rail segments, and station availability.',
      },
      {
        title: 'Live Production Analytics',
        copy:
          'Tracks throughput, cycle time, queue length, station utilization, vehicle performance, congestion events, lot traceability, and transparent bottleneck recommendations.',
      },
    ],
    sections: [
      {
        title: 'What it simulates',
        copy:
          'The application models a compact semiconductor production line where automated vehicles move wafer carriers between seven simplified process stations. The equipment geometry and timing model are intentionally educational, but the workflow is structured around real material-flow questions: what is waiting, what is blocked, which station is saturated, and how dispatch decisions affect output.',
      },
      {
        title: 'Simulation engine',
        copy:
          'A deterministic discrete-event simulation drives station processing, vehicle assignment, rail movement, queue changes, and production metrics. Because runs are repeatable, scheduling strategies and fault scenarios can be compared without random noise hiding the cause of a performance change.',
      },
      {
        title: 'Graph routing and vehicle control',
        copy:
          'The transport network is represented as a graph so vehicles can route between stations while respecting blocked segments and active congestion. Collision-aware vehicle control keeps carriers moving through the rail layout without treating the 3D scene as a purely decorative animation.',
      },
      {
        title: 'Fault scenarios',
        copy:
          'FabFlow Twin can introduce station breakdowns, blocked rail segments, queue congestion, and changing lot priorities. These scenarios make the dashboard useful for asking how resilient each scheduling strategy is when the factory stops behaving ideally.',
      },
      {
        title: 'Dashboard and recommendations',
        copy:
          'The React dashboard pairs the 3D digital twin with Recharts-based production metrics, wafer-lot traceability, vehicle performance panels, and readable bottleneck recommendations so the user can connect visible factory behavior to measured throughput and cycle-time changes.',
      },
      {
        title: 'Prototype boundary',
        copy:
          'FabFlow Twin is an original educational prototype focused on digital-twin and material-flow software concepts. It is not connected to physical semiconductor equipment, and its equipment geometry, process timings, and transport behavior are intentionally simplified.',
      },
    ],
    videos: [
      {
        title: 'FabFlow Twin wafer transport and scheduling walkthrough',
        src: '/fabflow.mp4',
      },
    ],
  },
  {
    ...projectById('silicon-wafer-robot-power-distribution'),
    bullets: [
      'Designed the system-level KiCad schematic for battery, processing, motor, and sensor power.',
      'Wrote low-level GPIO firmware to read the seven-channel IR line-tracking array.',
      'Integrated the Adafruit Motor HAT over I²C to drive four DC motors.',
    ],
    eyebrow: 'Power Electronics / Embedded Robotics / KiCad',
    year: '2026',
    role: 'Electrical architecture, GPIO sensor firmware, and motor integration',
    summary:
      'Designed the robot’s KiCad power schematic and integrated GPIO line sensing with four-motor control.',
    videoUrl: '/wafer-transport-demo.mp4',
    heroCaption: 'KiCad system-level schematic · separate regulated processing and motor rails',
    highlights: [
      {
        title: 'Power architecture',
        copy:
          'Distributed a 7.4 V Li-ion battery across separate regulated supplies for the Raspberry Pi 5 and motors, with common grounding and a fuse provision.',
      },
      {
        title: 'IR sensor firmware',
        copy:
          'Mapped the seven-channel Pololu IR array to Pi GPIO headers and wrote low-level sensor reading for real-time line tracking.',
      },
      {
        title: 'Four-motor drive',
        copy:
          'Integrated an Adafruit Motor HAT over I²C to control four DC motors while keeping motor power separate from the Pi supply.',
      },
    ],
    sections: [
      {
        title: 'Why separate rails',
        copy:
          'The schematic isolates processing from motor supply fluctuations. It also documents the Pi 5 GPIO and I²C connections, motor outputs, IR array wiring, shared ground, and overcurrent protection provision.',
      },
    ],
    images: [
      {
        title: 'Battery enclosure and power wiring',
        src: '/wafer-battery.webp',
        alt: 'Wired battery enclosure and power distribution hardware on the workbench',
      },
      {
        title: '5 V buck regulator module',
        src: '/wafer-regulator.webp',
        alt: 'Compact buck regulator module used for a regulated supply rail',
      },
      {
        title: 'Adafruit Motor HAT on Raspberry Pi 5',
        src: '/wafer-motor-hat.webp',
        alt: 'Adafruit four-motor HAT mounted on a Raspberry Pi with GPIO wiring',
      },
      {
        title: 'Integrating the robot electronics',
        src: '/wafer-lab.webp',
        alt: 'Srigan wiring the wafer transport robot electronics at a lab bench',
      },
    ],
    videos: [
      {
        title: 'Wafer transport robot bench test',
        src: '/wafer-transport-demo.mp4',
        poster: '/wafer-transport-poster.webp',
        orientation: 'portrait',
      },
    ],
  },
  {
    ...projectById('trackqa'),
    bullets: [
      'Streamed simulated 6D tracking poses from Java over WebSocket.',
      'Built a 3D dashboard for pose, signal, and calibration debugging.',
      'Organized issue detection and diagnostic reporting for OEM integration.',
    ],
    eyebrow: '3D Tracking / Java / Three.js',
    year: '2026',
    role: 'Full-stack engineering dashboard',
    summary:
      'TrackQA is a full-stack debugging workflow for OEM engineers integrating optical or electromagnetic 3D tracking systems. A Java backend simulates real-time 6D pose behavior, streams frames over WebSocket, and feeds a React + TypeScript dashboard that visualizes tracking state, detects integration issues, and generates engineering reports.',
    heroVideo: '/trackqa-demo.mov',
    highlights: [
      {
        title: '6D Pose Streaming',
        copy:
          'Built around a custom Java HTTP/WebSocket server that streams live position, orientation, RMS error, latency, dropped-frame, and tracking-state data into the dashboard.',
      },
      {
        title: '3D Debug View',
        copy:
          'Uses Three.js and React Three Fiber to render the tracked tool, measurement volume, target point, coordinate axes, and live path trail so integration failures are visible in context.',
      },
      {
        title: 'Diagnosis Workflow',
        copy:
          'Combines deterministic issue detection, Gemini-powered diagnosis, CSV export, and Markdown report generation for Jira, GitHub, or Confluence handoff.',
      },
    ],
    sections: [
      {
        title: 'What it simulates',
        copy:
          'The backend models both optical and electromagnetic tracking behavior, including line-of-sight obstruction, dropped frames, EM distortion drift, RMS error changes, latency spikes, and measurement-volume warnings. Simulator state is configurable so each scenario can be reproduced instead of treated as a random demo artifact.',
      },
      {
        title: 'Frontend engineering dashboard',
        copy:
          'The React, TypeScript, Vite, and TailwindCSS frontend is styled as a dark-mode engineering console with live metrics, configuration controls, issue detection, calibration results, AI diagnosis, and report generation. The 3D view makes the tracked tool, target, axes, and trail easy to inspect while the numeric panels expose the system health signals.',
      },
      {
        title: 'Issue detection',
        copy:
          'TrackQA uses deterministic rules to classify integration problems such as LINE_OF_SIGHT_OBSTRUCTION, EM_DISTORTION, LATENCY_SPIKE, OUT_OF_VOLUME, and CALIBRATION_FAILED. This gives the dashboard predictable engineering behavior even when the AI diagnosis layer is disabled.',
      },
      {
        title: 'Calibration and logging',
        copy:
          'The Java backend includes calibration logic, in-memory session logging, and CSV export endpoints for raw tracking frames. That lets an engineer move from live observation to reproducible evidence without leaving the tool.',
      },
      {
        title: 'AI diagnosis and reports',
        copy:
          'Gemini API integration turns tracking metrics and detected issues into a root-cause diagnosis, suggested next steps, and a Jira-style issue summary. When no Gemini API key is configured, TrackQA falls back to a local mock diagnosis so the demo stays fully functional.',
      },
    ],
    videos: [
      {
        title: 'TrackQA dashboard walkthrough',
        src: '/trackqa-demo.mov',
      },
    ],
  },
  {
    ...projectById('ros2-gnss-nav-demo'),
    bullets: [
      'Planned waypoint missions for an RC-car-style robot in ROS 2 Jazzy.',
      'Fused noisy GNSS and IMU inputs in the navigation demo.',
      'Visualized runs in RViz2 and checked post-run telemetry.',
    ],
    eyebrow: 'ROS2 / GNSS / Linux Robotics',
    year: '2026',
    role: 'Robotics systems demo',
    summary:
      'An RC car waypoint navigation simulation using noisy GNSS and IMU data, with RViz2 and run telemetry.',
    heroVideo: '/ros2-gnss-nav-demo-web.mp4',
    highlights: [
      {
        title: 'GNSS / PNT',
        copy: 'Injects realistic GNSS noise into the navigation stack, then compares the estimated trajectory against ground truth so localization error is visible instead of hidden.',
      },
      {
        title: 'Mission Planning',
        copy: 'Executes waypoint progression, active-target selection, heading updates, and mission-state transitions in one loop rather than treating motion and visualization as separate demos.',
      },
      {
        title: 'Observability',
        copy: 'Surfaces transforms, obstacle overlays, estimated versus true paths, sensor frames, and run summaries so the system can be debugged like a real robotics stack.',
      },
    ],
    sections: [
      {
        title: 'RViz2 system view',
        copy:
          'The main scene shows the vehicle body, numbered waypoints, current goal, estimated and true trajectories, frame transforms, and obstacle boundaries. It is designed so a reviewer can understand what the robot thinks is happening at every moment.',
      },
      {
        title: 'Telemetry-first workflow',
        copy:
          'Each run exports structured CSV and JSON telemetry, making it easy to inspect path error, mission progress, and state transitions after the demo ends. That turns the project into both a visual showcase and a validation tool.',
      },
      {
        title: 'Stack',
        copy:
          'The stack uses Ubuntu 24.04, ROS2 Jazzy, Python with rclpy, tf2_ros, standard ROS messages, RViz2, Matplotlib, and a lightweight dashboard layer for run outputs.',
      },
    ],
    videos: [
      {
        title: 'Autonomous waypoint mission',
        src: '/ros2-gnss-nav-demo-web.mp4',
      },
    ],
  },
  {
    ...projectById('turret-auto-align'),
    bullets: [
      'Used vision-assisted alignment to aim the turret and shoot game balls during on-robot field tests.',
      'Built the FRC turret alignment loop in Java.',
      'Used Limelight and AprilTag measurements to track targets while moving.',
      'Developed a Python pipeline to tune control response from test data.',
    ],
    eyebrow: 'FRC / Vision / Controls',
    year: '2026',
    role: 'Controls and ML tuning',
    summary:
      'A vision-guided FRC turret that tracks targets and shoots game balls while the robot moves.',
    heroVideo: '/turret-auto-align-field.mov',
    highlights: [
      {
        title: 'Ball shooting on the robot',
        copy: 'The field-test footage shows the physical turret tracking the target and shooting game balls after alignment.',
      },
      {
        title: 'Vision Pipeline',
        copy: 'Combined Limelight values with AprilTag-based measurements to estimate target offset and maintain a stable lock under changing field conditions.',
      },
      {
        title: 'Java Control Loop',
        copy: 'Structured the robot loop around sensor refresh, PID correction, and fallback handling so the turret behaved predictably when targets dropped out.',
      },
      {
        title: 'ML-assisted Tuning',
        copy: 'Turned robot log data into response features and trained regressors that suggested improved PID multipliers from observed motion quality.',
      },
    ],
    sections: [
      {
        title: 'From target lock to shot',
        copy: 'The turret uses vision measurements to hold aim while the chassis moves, then fires game balls at the field target. This on-robot shooting sequence is the central demonstration, with the tuning dashboard supporting the control work behind it.',
      },
      {
        title: 'What it did',
        copy:
          'The turret continuously selected a target, computed angular error, and corrected aim while the rest of the robot was in motion. The goal was not just static accuracy, but stable tracking under realistic match movement.',
      },
      {
        title: 'How tuning worked',
        copy:
          'I exported drivetrain and turret logs, extracted rise time, settling time, overshoot, steady-state error, and oscillation metrics, then trained separate regressors for P, I, and D multipliers. That gave the controls workflow a repeatable data loop instead of pure manual tuning.',
      },
    ],
    videos: [
      {
        title: 'Turret view and target lock',
        src: '/turret-auto-align-screen-recording.mov',
      },
      {
        title: 'On-robot field test',
        src: '/turret-auto-align-field.mov',
      },
      {
        title: 'Alignment behavior pass',
        src: '/turret-auto-align-copy.mov',
      },
    ],
    code: {
      label: 'Python training backend',
      snippet: turretTrainingSnippet,
    },
  },
  {
    ...projectById('ai-robot-umpire'),
    bullets: [
      'Estimated a batter-specific strike zone from live webcam pose data.',
      'Simulated pitches and called balls or strikes in real time.',
      'Combined a computer-vision backend with visual and audio feedback.',
    ],
    eyebrow: 'Computer Vision / Baseball / FastAPI',
    year: '2026',
    role: 'Perception prototype and full-stack demo',
    summary:
      "AI Robot Umpire is a computer-vision prototype that uses a live webcam feed to estimate a batter's strike zone in real time, simulate incoming pitches, and deliver ball or strike calls with visual and audio umpire feedback.",
    heroVideo: '/ai-robot-umpire.mov',
    highlights: [
      {
        title: 'Pose-tracked Strike Zone',
        copy:
          "Uses MediaPipe pose landmarks to identify body reference points and generate a dynamic nipple-to-waist strike-zone overlay that follows the batter's stance.",
      },
      {
        title: 'Vision Backend',
        copy:
          'A FastAPI, OpenCV, and MediaPipe backend processes webcam frames, detects body landmarks, and streams the annotated video feed back to the browser.',
      },
      {
        title: 'Real-time Umpire Feedback',
        copy:
          'The React frontend simulates pitches entering from the left side of the frame, evaluates each crossing against the tracked zone, and calls balls or strikes instantly.',
      },
    ],
    sections: [
      {
        title: 'What it does',
        copy:
          'The prototype turns a webcam into a lightweight umpire assistant. As a batter steps into frame, the system estimates the strike zone from tracked body landmarks, overlays the zone on the video, and keeps updating it as the stance changes.',
      },
      {
        title: 'Backend perception loop',
        copy:
          'FastAPI serves the computer-vision pipeline while OpenCV handles frame capture and image processing. MediaPipe pose tracking provides the landmark data used to anchor the top and bottom of the zone, making the overlay responsive without requiring manual calibration.',
      },
      {
        title: 'Frontend game loop',
        copy:
          'The React interface streams the processed feed, animates incoming pitches from the left side of the frame, compares the pitch path against the live zone, and presents the result with on-screen and audio umpire feedback.',
      },
    ],
    videos: [
      {
        title: 'AI Robot Umpire webcam demo',
        src: '/ai-robot-umpire.mov',
      },
    ],
  },
  {
    ...projectById('martinrea-factorysight-qa'),
    bullets: [
      'Built an OpenCV inspection pipeline with explainable pass, fail, and review rules.',
      'Captured webcam frames and stored inspection results in SQLite.',
      'Displayed live quality metrics in a full-stack dashboard.',
    ],
    eyebrow: 'Manufacturing QA / Computer Vision / FastAPI',
    year: '2026',
    role: 'Full-stack computer vision inspection system',
    summary:
      'Martinrea FactorySight QA is a full-stack computer vision inspection system that simulates a factory quality-control station. It captures webcam frames, processes them through a Python and OpenCV pipeline, classifies each workpiece as PASS, FAIL, or REVIEW, stores inspection results in SQLite, and displays live KPIs in a React dashboard.',
    heroVideo: '/martinrea-factorysight.mp4',
    highlights: [
      {
        title: 'Explainable Vision Rules',
        copy:
          'Uses a deterministic OpenCV pipeline that segments the part, finds contours, measures size and position, detects shape and material-color cues, and applies readable QA rules.',
      },
      {
        title: 'Factory-style Workflow',
        copy:
          'Models a controlled inspection station with webcam capture, pass/fail/review classification, defect labeling, inspection persistence, and live production metrics.',
      },
      {
        title: 'Full-stack Dashboard',
        copy:
          'FastAPI and SQLite back the inspection loop while a React, TypeScript, and TailwindCSS dashboard exposes recent results, status distribution, and QA KPIs.',
      },
    ],
    sections: [
      {
        title: 'Why I built it',
        copy:
          'I built FactorySight QA to show how edge computer vision can support automotive manufacturing quality control without needing a black-box model for every fixture. In a constrained station, rule-based inspection can be fast, explainable, and practical.',
      },
      {
        title: 'Inspection pipeline',
        copy:
          'Each frame is processed through a Python and OpenCV pipeline that isolates the workpiece, extracts contours, computes the bounding box and center point, checks object scale, flags partial parts, and uses shape plus material-color cues to classify the inspection result.',
      },
      {
        title: 'Pass, fail, or review',
        copy:
          'The system separates hard failures from review cases. Parts that are too small, too large, or incorrectly positioned can fail immediately, while ambiguous cases such as a part touching the frame border are marked for review instead of hidden behind a single confidence score.',
      },
      {
        title: 'Data and KPI layer',
        copy:
          'Inspection results are stored in SQLite so the dashboard can show live factory-style KPIs, recent inspections, defect trends, and the operational state of the station. That makes the project feel like a production support tool rather than just a webcam demo.',
      },
      {
        title: 'How it can extend',
        copy:
          'The architecture leaves room for YOLO or PyTorch defect models, PLC triggers, multi-camera inspection, fixture-specific calibration, and additional stations while keeping the first implementation transparent and easy to debug.',
      },
    ],
    videos: [
      {
        title: 'FactorySight QA inspection walkthrough',
        src: '/martinrea-factorysight.mp4',
      },
    ],
    code: {
      label: 'OpenCV inspection rule snippet',
      snippet: factorySightInspectionSnippet,
    },
  },
  {
    ...projectById('miniai-web-app'),
    bullets: [
      'Built a live AI learning platform for younger students.',
      'Created guided lessons, mini-games, and prompt-based activities.',
      'Focused on approachable onboarding and an easy-to-follow learning flow.',
    ],
    eyebrow: 'Live Product / AI Education',
    year: '2026',
    role: 'Founding AI software engineer',
    summary:
      'A live AI learning platform for younger students, built around guided lessons, mini-games, and prompt-based interactions that make abstract AI ideas feel concrete and approachable.',
    heroVideo: '/miniai-preview.mov',
    highlights: [
      {
        title: 'Live Users',
        copy: 'Shaped as a live product with real learners in mind, so the engineering work had to support clarity, usability, and iteration instead of just a one-off demo.',
      },
      {
        title: 'Gamified Onboarding',
        copy: 'Introduced prompting, logic, and AI concepts through short guided flows that felt playful without losing educational structure.',
      },
      {
        title: 'Learning-first UX',
        copy: 'Balanced bright, game-like interactions with enough scaffolding to help students build durable mental models instead of clicking through content.',
      },
    ],
    sections: [
      {
        title: 'Product story',
        copy:
          'MiniAI was built so students could explore AI through structured experiences rather than being dropped into a blank prompt box. The product needed to feel safe, fast, and understandable from the first screen.',
      },
      {
        title: 'Engineering focus',
        copy:
          'Because it was live, the engineering focus extended beyond feature delivery. I had to think about onboarding friction, content pacing, responsiveness, and whether the interface actually made AI easier to understand for younger users.',
      },
    ],
    videos: [
      {
        title: 'MiniAI in action',
        src: '/miniai-preview.mov',
      },
    ],
  },
  {
    ...projectById('cad-turret-build'),
    bullets: [
      'Designed the complete turret assembly in Onshape and iterated from physics calculations.',
      'Tuned the goBILDA motor and flywheel through hardware testing.',
      'Fabricated CNC plates and 3D-printed mounts for the final mechanism.',
    ],
    eyebrow: 'CAD / Fabrication / Mechanisms',
    year: '2026',
    role: 'Mechanical and systems builder',
    summary:
      'An Onshape-designed turret built with CNC plates, 3D-printed mounts, and a tuned goBILDA flywheel.',
    heroVideo: '/turret-auto-align-field.mov',
    highlights: [
      {
        title: 'CAD-first design',
        copy: 'Modeled the full turret in Onshape, using CAD to reason about plate geometry, bearing spacing, mounting locations, and assembly constraints before cutting material.',
      },
      {
        title: 'Motor and flywheel tuning',
        copy: 'Matched the goBILDA motor behavior to the flywheel material and overall mechanism response, tuning the system through repeated testing instead of assuming the first design would behave correctly.',
      },
      {
        title: 'Fabrication workflow',
        copy: 'Moved from digital design to physical build by CNC machining the main plates and 3D printing custom mounts, then iterating on fit, rigidity, and alignment after assembly.',
      },
    ],
    sections: [
      {
        title: 'How the design came together',
        copy:
          'The turret started as a CAD problem, not just a parts problem. I used Onshape to lay out the rotating structure, plate interfaces, and mounting geometry so the final assembly would be manufacturable and mechanically consistent before fabrication began.',
      },
      {
        title: 'Physics and mechanism iteration',
        copy:
          'To make the turret perform properly, I worked through the relationship between motor output, inertia, wheel behavior, and structural stiffness. That meant using calculations to guide the design, then validating those assumptions against real testing and adjusting the mechanism when the hardware disagreed.',
      },
      {
        title: 'Fabrication and assembly',
        copy:
          'The main structural plates were CNC machined for repeatability and rigidity, while custom 3D printed mounts handled geometry that was easier to iterate quickly in printed form. That split let me keep the critical structure strong while still moving quickly on the interfaces and supporting parts.',
      },
      {
        title: 'Why the tuning mattered',
        copy:
          'The goBILDA motor and the selected flywheel material had to be tuned together as one system. Small changes in wheel behavior, spin-up feel, and overall response affected how consistently the turret operated, so the final build came from repeated test cycles rather than a single pass design.',
      },
      {
        title: 'CAD link',
        copy:
          'The Onshape model documents the assembly decisions directly, from plate layout to mount placement, and served as the reference point for fabrication and iteration throughout the build.',
      },
    ],
    videos: [
      {
        title: 'Turret working on hardware',
        src: '/turret-auto-align-field.mov',
      },
      {
        title: 'Mechanism behavior pass',
        src: '/turret-auto-align-copy.mov',
      },
      {
        title: 'Targeting and actuation view',
        src: '/turret-auto-align-screen-recording.mov',
      },
    ],
    images: [
      {
        title: 'Main Onshape assembly',
        src: '/onshape.png',
        alt: 'Main Onshape assembly view of the custom turret',
      },
      {
        title: 'Top assembly view',
        src: '/onshapetop.png',
        alt: 'Top Onshape view of the custom turret assembly',
      },
      {
        title: 'Bottom assembly view',
        src: '/onshapebottom.png',
        alt: 'Bottom Onshape view of the custom turret assembly',
      },
      {
        title: 'Plate layout',
        src: '/onshapeplate.png',
        alt: 'Onshape plate layout for the custom turret build',
      },
      {
        title: 'Side plate geometry',
        src: '/onshapesideplates.png',
        alt: 'Onshape side plate geometry for the custom turret build',
      },
    ],
  },
  {
    ...projectById('colourmash-ai'),
    bullets: [
      'Built a cognitive-support web app around pattern-recognition activities.',
      'Designed sparse, visual interactions for low-friction use.',
      'Explored browser-based ML and AI-assisted support.',
    ],
    eyebrow: 'Health / AI / Web',
    year: '2026',
    role: 'Full-stack builder',
    summary:
      "A cognitive support web application for Alzheimer's and dementia users, centered on lightweight pattern-recognition activities and low-friction interactions.",
    highlights: [
      {
        title: 'Accessible Flow',
        copy: 'Kept the interface visual, sparse, and easy to follow so the app could be approached with minimal explanation.',
      },
      {
        title: 'AI-assisted Support',
        copy: 'Explored where AI and browser-based ML could assist with interaction design while keeping the primary experience understandable and calm.',
      },
      {
        title: 'Fast Web Prototype',
        copy: 'Shipped as a focused web product with low setup friction, making it easier to test and iterate on the core support experience.',
      },
    ],
    sections: [
      {
        title: 'What it explored',
        copy:
          'ColourMashAI explored how clear visual patterns, simple feedback, and lightweight interaction loops could support cognitive engagement without overwhelming the user.',
      },
      {
        title: 'Implementation focus',
        copy:
          'The build emphasized accessible navigation, fast browser performance, and simple game-like loops that could be used repeatedly without a complicated learning curve.',
      },
    ],
  },
  {
    ...projectById('lightlink'),
    bullets: [
      'Simulated a BPSK optical link and C++ firmware-style DSP loop.',
      'Exposed sweeps, auto-tuning, and telemetry through FastAPI.',
      'Visualized BER, SNR, lock state, and register data in a React dashboard.',
    ],
    eyebrow: 'Optical DSP / C++ / FastAPI',
    year: '2026',
    role: 'Firmware simulation and full-stack dashboard',
    summary:
      'LightLink is a browser-based optical modem firmware demo that turns random bits into BPSK symbols, sends them through a noisy optical channel, and runs a C++ firmware-style DSP loop for gain control, FIR filtering, demodulation, SNR, BER, MSE, and ASIC-style lock detection.',
    heroVideo: '/lightlink-dsp-firmware-simulator.mov',
    highlights: [
      {
        title: 'Firmware DSP Loop',
        copy:
          'The C++ simulator generates transmit bits, applies BPSK modulation, injects optical channel impairments, then runs gain control, FIR filtering, demodulation, and validation metrics.',
      },
      {
        title: 'Lab Automation API',
        copy:
          'FastAPI wraps the simulator with endpoints for simulation, sweeps, heatmaps, auto-tuning, telemetry, and generated firmware configuration output.',
      },
      {
        title: 'Validation Dashboard',
        copy:
          'The React dashboard visualizes waveforms, constellation plots, ASIC registers, channel stress presets, BER/SNR heatmaps, and a final PASS/FAIL report.',
      },
    ],
    sections: [
      {
        title: 'What it simulates',
        copy:
          'LightLink works like a small optical modem validation bench. It generates random transmit bits, maps them into BPSK symbols, and pushes the signal through optical impairments such as Gaussian noise, attenuation, phase drift, and burst noise before recovery.',
      },
      {
        title: 'C++ firmware engine',
        copy:
          'The core simulator reads simulated ASIC registers, applies RX gain or AGC, optionally uses fixed-point DSP, filters the received signal, demodulates recovered symbols, and computes SNR, BER, MSE, lock status, and error counters.',
      },
      {
        title: 'Backend automation layer',
        copy:
          'A FastAPI backend builds or runs the C++ simulator and serves structured JSON results for single simulations, parameter sweeps, heatmaps, auto-tuning runs, and telemetry inspection.',
      },
      {
        title: 'Frontend engineering display',
        copy:
          'The browser dashboard turns the telemetry into an interview-friendly lab view with pipeline animation, live signal charts, constellation diagrams, ASIC register monitoring, channel presets, BER/SNR heatmaps, and generated firmware configuration headers.',
      },
      {
        title: 'Validation workflow',
        copy:
          'The final report combines measured SNR, BER, MSE, register state, lock detection, and error counters into a PASS/FAIL validation result so each run feels like a firmware bring-up check instead of a static visualization.',
      },
    ],
    videos: [
      {
        title: 'LightLink firmware simulator walkthrough',
        src: '/lightlink-dsp-firmware-simulator.mov',
      },
    ],
  },
  {
    ...projectById('arduino-beatsync'),
    bullets: [
      'Built a physical LED system synchronized to music timing.',
      'Implemented responsive light control in Arduino C++.',
      'Iterated on wiring, power, and output behavior in hardware.',
    ],
    eyebrow: 'Arduino / Embedded / Audio',
    year: '2026',
    role: 'Embedded systems builder',
    summary:
      'A physical audiovisual build that uses Arduino-based timing and control logic to synchronize LED behavior with music and rhythm changes.',
    highlights: [
      {
        title: 'Timing Logic',
        copy: 'Used microcontroller timing patterns and event handling to coordinate light behavior with changes in audio rhythm.',
      },
      {
        title: 'Physical Build',
        copy: 'Connected software decisions to real hardware output, including LED behavior, wiring limitations, and power constraints.',
      },
      {
        title: 'Embedded C++',
        copy: 'Implemented the logic in Arduino C++ so the interaction felt responsive and stable in a physical build, not just in simulation.',
      },
    ],
    sections: [
      {
        title: 'What it explored',
        copy:
          'Arduino BeatSync explored how code can translate sound into a physical lighting response, turning rhythm into a visible, synchronized output.',
      },
      {
        title: 'System design',
        copy:
          'The project centered on the interaction between timing logic, LED control behavior, and embedded reliability so the final effect stayed in sync and visually readable.',
      },
    ],
  },
  {
    ...projectById('recruitercall-ai'),
    bullets: [
      'Built an AI-assisted technical interview practice flow.',
      'Generated recruiter-style prompts and structured feedback.',
      'Optimized the answer, review, and retry loop for quick practice.',
    ],
    eyebrow: 'AI / Interview Practice',
    year: '2026',
    role: 'Full-stack builder',
    summary:
      'A technical interview simulator that generates recruiter-style prompts, structures practice sessions, and returns feedback through AI-assisted flows.',
    highlights: [
      {
        title: 'Prompt Flow',
        copy: 'Generated recruiter-style questions and follow-up loops so each practice run felt closer to a guided interview than a blank chatbot exchange.',
      },
      {
        title: 'Product Shell',
        copy: 'Wrapped the AI behavior in a usable product shell with a clear session flow, making the tool feel like an application rather than a script.',
      },
      {
        title: 'Practice Feedback',
        copy: 'Focused on fast iteration so users could answer, review, adjust, and retry without losing momentum between attempts.',
      },
    ],
    sections: [
      {
        title: 'What it does',
        copy:
          'RecruiterCallAI packages interview preparation into a guided flow where users receive prompts, respond, and get structured feedback instead of ad hoc AI output.',
      },
      {
        title: 'Engineering focus',
        copy:
          'The engineering work centered on keeping the feedback loop quick, the prompt generation coherent, and the overall experience close to real interview practice.',
      },
    ],
  },
];

export const projectDetails = allProjectDetails.filter(
  (project) => !hiddenProjectIds.has(project.id),
);

export const skillGroups = [
  {
    title: 'Programming',
    icon: Braces,
    skills: ['C/C++', 'Rust', 'Python', 'Embedded C', 'MATLAB', 'Bash', 'SQL', 'Java'],
  },
  {
    title: 'Robotics & Simulation',
    icon: Bot,
    skills: ['ROS2', 'Nav2', 'Gazebo', 'MuJoCo', 'RViz', 'PID', 'OpenCV', 'Sensor Fusion'],
  },
  {
    title: 'Embedded Systems',
    icon: Cpu,
    skills: ['ESP32', 'Raspberry Pi', 'NVIDIA Jetson', 'I2C', 'SPI', 'CAN'],
  },
  {
    title: 'Hardware & Validation',
    icon: Wrench,
    skills: ['Linux', 'Altium', 'KiCad', 'PCB Bring-Up', 'Oscilloscopes', 'Logic Analyzer', 'DMMs', 'HIL Testing'],
  },
];
