import type { ExperienceEntry } from "@/types/experience";

export const experience: ExperienceEntry[] = [
  // ── Education ──────────────────────────────────────────────
  {
    id: "ubc-education",
    type: "education",
    organization: "University of British Columbia",
    role: "B.A.Sc. Electrical Engineering",
    location: "Vancouver, BC",
    startDate: "Sept 2023",
    endDate: "May 2027",
    overview:
      "For my capstone, I’m designing the electronics for Anyload’s wireless scales. The challenge is getting an accurate reading from a load cell while keeping the battery going for a month.",
    projects: [{ slug: "anyload", title: "Anyload capstone" }],
    highlights: [
      "Dean's List.",
      "Novarc Technologies Award in Engineering.",
      "Martin Sikes Memorial Service Award (ECE).",
      "Faculty of Applied Science International Student Scholarship.",
      "Kenneth George VanSacker Memorial Scholarship.",
    ],
    tags: [
      "STM32",
      "FreeRTOS",
      "Control Systems",
      "Power Electronics",
      "Verilog",
    ],
    logo: "/assets/ubc-logo.png",
    logoUrl: "https://ece.ubc.ca/",
    scholarship: {
      amount: "CAD $400,000+",
      description:
        "The Indonesia Maju Scholarship from Indonesia’s Ministry of Education covers my tuition, housing and living expenses for the full degree.",
    },
  },

  // ── Work & Design Teams ────────────────────────────────────
  {
    id: "open-robotics",
    type: "design-team",
    organization: "UBC Open Robotics",
    role: "Haptic Rendering Exoskeleton Lead & Lab Manager",
    location: "Vancouver, BC",
    startDate: "Sept 2023",
    endDate: "Present",
    overview:
      "My first robot at UBC followed a line and dodged obstacles. These days I lead the electrical and mechanical work on a 12-person team building a wearable that lets you feel how hard a remote robot is gripping something.",
    projects: [
      { slug: "hetra", title: "HETRA" },
      { slug: "haptic-knob", title: "Haptic Knob" },
    ],
    highlightGroups: [
      {
        title: "HETRA · Haptic Rendering Exoskeleton Lead",
        badge: "Apr 2026 – Present",
        items: [
          "We’re starting with one finger joint. I’m designing the linkage and motor drive so your finger can move freely until the gripper touches an object.",
          "I work with the firmware co-lead on how the magnetic encoder, current sensor and BLDC motor work together. We need the resistance to reach your finger while you’re still deciding how hard to squeeze.",
          "I recruit and onboard new members, lead design reviews and teach hands-on workshops in Onshape and Altium Designer.",
        ],
      },
      {
        title: "Haptic Knob · Firmware Lead",
        badge: "Sept 2025 – Apr 2026",
        items: [
          "I led a four-person firmware team working on an ESP32-S3. We ran the motor control loop at 1 kHz under FreeRTOS and updated the haptic model every fifth cycle.",
          "I used SimpleFOC, encoder feedback and phase current measurements to give one knob five distinct behaviours. Turn it in capacitor mode and it springs back. Switch to diode mode and it resists in one direction.",
        ],
      },
      {
        title: "RoboCup@Home · Power Subteam Member",
        badge: "Sept 2024 – Aug 2025",
        items: [
          "I designed a two-layer PCB in Altium for a household robot’s emergency stop. I checked the relay circuit in LTspice and on a test bench. Power disconnected in under 50 ms after pressing the button.",
          "I also prototyped a compact wireless charging power bank, from the switching and cutoff circuits to the mechanical design and functional tests.",
        ],
      },
      {
        title: "Robotraining",
        badge: "Sept 2023 – Aug 2024",
        items: [
          "I built a line-following robot that could avoid obstacles. It was my introduction to fitting sensors, H-bridge motor drivers and DC motors into a chassis I could model in CAD.",
        ],
      },
    ],
    tags: ["Altium Designer", "Onshape", "ESP32", "FreeRTOS", "SimpleFOC", "C++", "LTspice"],
    logo: "/assets/ubc_open_robotics_logo.jpeg",
    logoUrl: "https://openrobotics.ca/",
  },
  {
    id: "ubc-elec201-ta",
    type: "work",
    organization: "UBC Electrical & Computer Engineering",
    role: "ELEC 201 Teaching Assistant",
    location: "Vancouver, BC",
    startDate: "Sept 2025",
    endDate: "Present",
    overview:
      "A circuit can look perfectly reasonable on paper and give you a flat line on the scope. Over four terms, I’ve helped 100+ students work through moments like that in UBC’s introductory circuit labs.",
    highlights: [
      "I guide students through open- and short-circuit tests, Thévenin equivalents and power calculations, then help them check their predictions on a breadboard.",
      "We use oscilloscopes and signal generators to see how diodes, transistors, op-amps and 555 timers behave. When a trace looks off, I help students work out whether the problem is in the circuit or the measurement setup.",
      "I supervise lab equipment use, invigilate midterms and help with WeBWorK assessments.",
    ],
    tags: ["Circuit analysis", "Oscilloscopes", "Troubleshooting", "Teaching"],
    logo: "/assets/ubc-logo.png",
    logoUrl: "https://ece.ubc.ca/",
  },
  {
    id: "steamoji",
    type: "work",
    organization: "Steamoji Kerrisdale",
    role: "Assistant Manager & Technician",
    location: "Vancouver, BC",
    startDate: "May 2025",
    endDate: "Present",
    overview:
      "At Steamoji, I get to teach kids how to make things and fix the machines they use to make them. Repairing our 3D printers, 3D pens and Glowforge laser cutter has saved over $3,000 in replacement costs.",
    highlights: [
      "I’ve taught 50+ students aged 5–14 in summer camps and regular sessions, helping them program Arduino robots, solder circuits and turn CAD models into physical parts.",
      "I coordinate instructors and student projects, keep the fabrication tools ready for class and manage our stock of components and supplies.",
    ],
    tags: ["Arduino", "Robotics", "3D printing", "Laser cutting", "Workshop management"],
    logo: "/assets/steamoji.png",
    logoUrl: "https://steamoji.com/",
  },
  {
    id: "biot",
    type: "design-team",
    organization: "UBC Biological Internet of Things (BIoT)",
    role: "Instrumentation Team Member",
    location: "Vancouver, BC",
    startDate: "Sept 2025",
    endDate: "May 2026",
    overview:
      "For BrewBox, I designed the board that connects a set of probes in a brewing vessel to an ESP32. When we wanted to try a different sensor, we could swap its module in under two minutes and leave the motherboard alone.",
    projects: [{ slug: "brew-box", title: "BrewBox" }],
    highlights: [
      "I designed the two-layer motherboard in Altium and coordinated fabrication through JLCPCB. Plug-in modules let us test temperature, pH and dissolved oxygen sensors independently.",
      "I used an ADM3260 to isolate both the I²C bus and the 3.3 V sensor supply. Keeping the two grounds separate across both PCB layers protected the ESP32 from faults on the probe side.",
      "I worked with the team to calibrate the probes and check readings against reference instruments across multiple batches.",
    ],
    tags: ["Altium Designer", "ESP32", "I²C", "Galvanic isolation", "Instrumentation"],
    logo: "/assets/biot_logo1.jpeg",
    logoUrl: "https://ubcbiot.com/",
  },
  {
    id: "tjahya-elektronik",
    type: "work",
    organization: "Tjahya Elektronik",
    role: "Electrical Technician Apprentice & Customer Service Representative",
    location: "Kintamani, Bali",
    startDate: "Jan 2016",
    endDate: "Sept 2023",
    overview:
      "My first classroom was our family’s electronics shop in Bali, and my first teachers were my parents. Working alongside them, I learned to trace a fault from a customer’s description all the way down to a cracked solder joint. I repaired 100+ TVs, speakers and household appliances there.",
    projects: [{ slug: "cashier-system", title: "Spreadsheet Cashier System" }],
    highlightGroups: [
      {
        title: "At the repair bench",
        items: [
          "I completed 50+ component-level repairs, tracking down faulty ICs, voltage regulators and flyback transformers. I kept service notes on the symptoms, measurements and parts I replaced.",
          "I gave 20+ older speaker systems Bluetooth by modifying their control boards and making room for the new modules inside the original cases.",
          "I installed satellite TV receivers and built a USB tool that automated firmware installation and channel setup, cutting configuration time by 80%.",
        ],
      },
      {
        title: "Behind the counter",
        items: [
          "I helped customers choose parts, coordinated with suppliers and tracked stock across 200+ electronic components and 100+ appliances.",
          "I replaced our paper cashbook with a shared Google Sheets checkout system. We used it for years to calculate change and reconcile daily sales.",
          "Since moving to Vancouver, I’ve continued helping with troubleshooting and component recommendations remotely.",
        ],
      },
    ],
    tags: ["Electronics repair", "Soldering", "Fault diagnosis", "PCB rework", "Customer service"],
    logo: "/assets/tjahya.jpeg",
    logoUrl: "https://maps.app.goo.gl/TETcxMwJH3gHsx8H8",
  },
];
