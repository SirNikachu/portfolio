export const logotext = "NIKITH";

export const meta = {
  title: "Nikith Kandula",
  description:
    "Incoming Computer Engineer at MITRE | Auburn University | Autonomous Systems & Robotics",
};

export const introdata = {
  title: "I'm Nikith Kandula",
  animated: {
    first: "I build autonomous systems",
    second: "I design embedded & IoT systems",
    third: "I love motorsports & robotics",
  },
  description:
    "Computer Engineering student at Auburn University working on autonomous vehicles, embedded IoT systems, and RF signal processing — from GAVLab and MITRE to smart manufacturing research.",
  your_img_url: "https://images.unsplash.com/photo-1518770660439-4636190af475",
};

export const dataabout = {
  title: "A bit about myself",
  aboutme: [
    "I'm a Computer Engineering student at Auburn University, minoring in Finance and Business-Engineering-Technology, who loves turning hard problems into working hardware and software. My work sits where sensing, embedded systems, and autonomy meet: fusing GPS, IMU, and LiDAR for autonomous race cars, localizing drones to sub-millimeter accuracy, modeling satellite RF interference at MITRE, and now building Bluetooth Mesh sensor networks and computer-vision safety systems for smart manufacturing.",
    "I'm happiest debugging a system end to end, from firmware on a microcontroller to the dashboard that shows its data. Motorsports and autonomous vehicles are what got me into engineering, and I'm especially interested in how machine learning can make autonomy, control, and intelligent systems more reliable.",
  ],
  education: {
    school: "Auburn University",
    degree: "B.S. Computer Engineering",
    minor: "Minor in Finance & Business-Engineering-Technology",
    date: "Expected May 2027",
    location: "Auburn, Alabama",
  },
};

export const highlights = [
  { value: "96%", label: "PPE detection accuracy with YOLO" },
  { value: "92% Pd", label: "at 8% false-alarm rate for RFI detection" },
  { value: "42%", label: "lower localization error with an EKF" },
  { value: "0.3 mm", label: "mean drone tracking error" },
  { value: "2,500+", label: "users on a production notification system" },
];

export const worktimeline = [
  {
    jobtitle: "Computer Engineer (Incoming)",
    where: "MITRE Corporation",
    date: "2027",
    upcoming: true,
  },
  {
    jobtitle: "Internet of Things Researcher",
    where: "Interdisciplinary Center for Advanced Manufacturing Systems",
    location: "Auburn, AL",
    date: "Sep 2026 – Present",
    current: true,
    bullets: [
      "Built and trained a YOLO object-detection model that checks PPE compliance (hard hats, vests, gloves) from Ecobee smart-camera feeds at 96% accuracy, helping reduce workplace injuries.",
      "Developed Zephyr RTOS firmware in C for nRF52840 sensor nodes measuring CO₂, particulates, VOCs, O₂, and noise over I²C/ADC, with fault-tolerant sensor retry and LED fault reporting.",
      "Designed a custom Bluetooth Mesh vendor model and compact binary protocol, plus a containerized Python gateway (BlueZ, D-Bus, Docker) that decodes readings and publishes them over MQTT to Grafana.",
    ],
    tags: ["YOLO", "Zephyr RTOS", "C", "nRF52840", "Bluetooth Mesh", "Docker", "MQTT", "Grafana"],
  },
  {
    jobtitle: "Digital Communications Intern",
    where: "MITRE Corporation",
    location: "Bedford, MA",
    date: "May 2026 – Aug 2026",
    bullets: [
      "Developed a digital twin that predicts a satellite's radio-frequency interference (RFI) using orbital geometry, radiometer-based energy detection, and Doppler-tracked time-frequency modeling for per-pass analysis.",
      "Quantified interference severity by combining power flux density, receiver antenna gain, and spectral overlap, and benchmarked results against ITU-R RA.769 radio astronomy protection thresholds.",
      "Generated ROC curves to evaluate probability of detection vs. false alarm, and tuned detection thresholds to reach 92% Pd at 8% Pfa.",
    ],
    tags: ["DSP", "RF Analysis", "Detection Theory", "Python", "MATLAB"],
    link: { to: "/projects/crab", label: "Also built: C.R.A.B. robotic boat" },
  },
  {
    jobtitle: "Undergraduate Research Assistant – EV Battery Research",
    where: "Advanced Vehicle Technology Competitions (Prof. Mehmet Arik)",
    location: "Auburn, AL",
    date: "Oct 2025 – Dec 2025",
    bullets: [
      "Researched electric-vehicle battery and energy systems for Auburn's advanced vehicle technology competition team.",
    ],
    tags: ["EV Systems", "Battery Research"],
  },
  {
    jobtitle: "Undergraduate Student Researcher – Autonomous Drone",
    where: "Auburn University (Prof. Bosen Lian)",
    location: "Auburn, AL",
    date: "May 2025 – Aug 2025",
    bullets: [
      "Designed a real-time localization framework using 8 OptiTrack infrared motion-capture cameras with Java and Python, achieving 0.3 mm mean tracking error across a 6 m × 6 m × 3 m indoor flight space.",
      "Built Simulink and MATLAB pipelines to model drone kinematics and dynamics, cutting algorithm deployment time by 83% through pre-deployment validation of control algorithms.",
      "Built a Python GUI that shows the drone's live 3D position, heading, and flight status at 30 FPS from OptiTrack and PX4 telemetry.",
    ],
    tags: ["Python", "Java", "OptiTrack", "PX4", "MATLAB", "Simulink"],
    link: { to: "/projects/drone", label: "View project" },
  },
  {
    jobtitle: "Student Researcher – GPS & Vehicle Dynamics Lab (GAVLab)",
    where: "Indy Autonomous Racing, Auburn University",
    location: "Auburn, AL",
    date: "Jan 2025 – Feb 2026",
    bullets: [
      "Implemented and tuned an Extended Kalman Filter fusing GPS, IMU, and LiDAR, reducing localization error by 42% (1.8 m → 1.05 m RMSE) in GPS-degraded areas such as under bridges and overpasses.",
      "Tuned process and measurement noise covariances (Q/R) on 25 hours of logged drive data, cutting position drift by 35% during GPS outages of up to 15 seconds.",
      "Built Mahalanobis-distance outlier gating to reject faulty GPS measurements, removing 90% of multipath-induced errors near large structures.",
    ],
    tags: ["EKF", "Sensor Fusion", "GPS / IMU / LiDAR", "ROS", "C++"],
    link: { to: "/projects/indy", label: "View project" },
  },
  {
    jobtitle: "Project Website Developer",
    where: "GRACE Project, Auburn University",
    location: "Auburn, AL",
    date: "Sep 2024 – Jan 2026",
    bullets: [
      "Built and maintained a responsive research website for the GRACE agricultural project with HTML, JavaScript, and Bootstrap.",
    ],
    tags: ["HTML", "JavaScript", "Bootstrap"],
    link: { to: "/projects/grace", label: "View project" },
  },
  {
    jobtitle: "Full Stack SWE Intern",
    where: "Alabama Office of Information Technology",
    location: "Montgomery, AL",
    date: "May 2024 – Sep 2024",
    bullets: [
      "Developed a notification system using MVC architecture in ASP.NET Core that lets website owners keep clients updated on claim status, serving 2,500+ active users.",
      "Designed SQL Server tables and Entity Framework Core models for notification history, read receipts, and user preferences, supporting 10,000+ notifications per month.",
      "Wrote 60+ unit tests with xUnit and Moq for notification logic and controllers, reaching 85% code coverage.",
    ],
    tags: ["ASP.NET Core", "C#", "SQL Server", "EF Core", "xUnit"],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C", "C++", "C#", "Java", "JavaScript", "SQL", "HTML / CSS", "MATLAB", "Ruby"],
  },
  {
    group: "Autonomy & Navigation",
    items: ["Sensor Fusion", "Extended Kalman Filter", "PNT", "GPS / IMU / LiDAR", "ROS / ROS2", "PX4 / MAVLink", "OptiTrack"],
  },
  {
    group: "Embedded & IoT",
    items: ["Embedded Systems", "Zephyr RTOS", "nRF52840", "Bluetooth Mesh", "I²C / ADC", "MQTT", "Arduino"],
  },
  {
    group: "Signal Processing & ML",
    items: ["DSP", "RF Interference Analysis", "Detection Theory / ROC", "YOLO", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    group: "Software & Tools",
    items: ["ASP.NET Core", "Entity Framework Core", "React", "Docker", "Grafana", "Simulink", "Git", "Bash / Linux", "Agile / Scrum"],
  },
];

export const services = [
  {
    title: "Autonomy & Localization",
    description:
      "State estimation and sensor fusion with GPS, IMU, LiDAR, and motion capture: EKFs, noise tuning, and outlier rejection for robust positioning.",
  },
  {
    title: "Embedded & IoT Systems",
    description:
      "RTOS firmware, wireless sensor networks, and gateways that take data from the microcontroller all the way to the dashboard.",
  },
  {
    title: "Signal Processing & RF",
    description:
      "Detection theory, interference modeling, and digital twins for communications and radio systems.",
  },
  {
    title: "Full-Stack Software",
    description:
      "Production web apps with ASP.NET Core, SQL Server, and React, backed by solid unit testing.",
  },
];

export const dataportfolio = [
  {
    img: `${process.env.PUBLIC_URL}/media/crab_side.jpg`,
    description:
      "C.R.A.B. Robotic Boat (MITRE) – RC boat with a servo-driven forklift lift and Arduino tank-drive control for hoarding balls on a goal platform.",
    link: "/projects/crab",
  },
  {
    img: "https://oscarliang.com/wp-content/uploads/2017/11/holybro-kopis-1-racing-drone-mini-quad-fpv-with-props.jpg",
    description:
      "Autonomous Drone Localization – Real-time OptiTrack-based indoor positioning framework with sub-millimeter accuracy.",
    link: "/projects/drone",
  },
  {
    img: `${process.env.PUBLIC_URL}/media/carcover.jpeg`,
    description:
      "Indy Autonomous Challenge – LiDAR/radar/camera sensor fusion for AV localization and motion planning.",
    link: "/projects/indy",
  },
  {
    img: `${process.env.PUBLIC_URL}/media/ankicover.webp`,
    description:
      "Anki Overdrive BLE Control System – Python & C++ multi-car control with real-time track visualization.",
    link: "/projects/anki",
  },
  {
    img: "https://www.eng.auburn.edu/bsen/research/grace/img/lotsoftomatoes.jpg",
    description:
      "GRACE Project Website – Responsive agricultural research site built with HTML, JS, and Bootstrap.",
    link: "/projects/grace",
  },
  {
    img: `${process.env.PUBLIC_URL}/media/robotcover.jpg`,
    description:
      "VEX Robot – Autodesk Inventor design and technical drawing creations.",
    link: "/projects/combat-robot",
  },
];

export const contactConfig = {
  YOUR_EMAIL: "reachme.nikkandula@gmail.com",
  YOUR_FONE: "334-895-3418",
  description:
    "Feel free to reach out whether it's about a job opportunity, collaboration, or just to connect. I'm always open to talking about autonomy, robotics, and engineering.",
  YOUR_SERVICE_ID: "service_id",
  YOUR_TEMPLATE_ID: "template_id",
  YOUR_USER_ID: "user_id",
};

export const socialprofils = {
  github: "https://github.com/SirNikachu",
  linkedin: "https://linkedin.com/in/nik-kandula",
};
