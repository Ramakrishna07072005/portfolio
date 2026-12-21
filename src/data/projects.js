/**
 * =============================================================================
 * PROJECTS DATA REPOSITORY
 * =============================================================================
 * Grounded in Notion engineering logs (IRIS robot, AtomQUEST BLDC fan controller)
 * and resume records. Explicitly separates demonstrated/validated results from
 * planned or pending validation items.
 * =============================================================================
 */

export const projects = [
  {
    id: "atomquest-2026-bldc-controller",
    featured: true,
    title: "AtomQUEST 2026 – Adaptive BLDC Fan Controller",
    subtitle: "Two-Board ESP32-WROOM-32 & 3-Phase IR2104 / IRFZ44N Motor Drive",
    category: "Motor Control",
    year: "2026",
    status: "Round 3 Demonstrated",
    team: "Team Bug Breaker (Track 1) — with Jayamprakash (PTU) & Gopinath (ACET)",
    image: "./projects/atomquest-bldc/driver-pcb.jpg",
    gallery: [
      "./projects/atomquest-bldc/driver-pcb.jpg",
      "./projects/atomquest-bldc/controller-pcb.jpg",
      "./projects/atomquest-bldc/dashboard.png",
      "./projects/atomquest-bldc/architecture.png"
    ],
    shortDescription:
      "Custom two-PCB ESP32-WROOM-32 and three-phase IR2104/IRFZ44N BLDC fan controller combining HLK-LD2420 mmWave presence radar, SHT30 temperature sensing, and a real-time Wi-Fi dashboard.",
    description:
      "Developed for the AtomQUEST 2026 BLDC fan efficiency challenge (Track 1, Round 3 submitted November 26, 2026) with teammates Jayamprakash (PTU) and Gopinath (ACET). The architecture splits low-voltage control and sensor interfaces onto a custom ESP32-WROOM-32 controller PCB and high-current switching onto a dedicated three-phase inverter PCB linked via JST connectors. Tested at 12 V DC up to 2 A (~24 W electrical input estimate) with stable open-loop six-step V/f motor rotation and adaptive room-condition speed control.",
    hardware: [
      "ESP32-WROOM-32 Microcontroller (Custom Single-Sided Controller PCB)",
      "3x IR2104 Half-Bridge Gate Driver ICs with Bootstrap Circuits",
      "6x IRFZ44N N-Channel Power MOSFETs (3-Phase Inverter Stage)",
      "LM339 Comparator Stage (Passive BEMF Logic Monitoring on GPIO 34/35/14)",
      "HLK-LD2420 24 GHz Human-Presence Radar Sensor (UART2)",
      "SHT30 Temperature & Relative Humidity Sensor (I2C)",
      "16-LED WS2812B ARGB Ring & Transistor-Driven Active Buzzer",
      "7805 / 3.3V Logic Power Rails & JST Inter-Board Bus",
      "Provisioned Headers (Unpopulated in R3): ACS712 Current & ZMPT101B Voltage"
    ],
    software: [
      "ESP32 Arduino Core 3.x Dual-Core Non-Blocking Firmware",
      "20 kHz, 10-bit Six-Step Open-Loop V/f Commutation (Precharge, Alignment & Slew)",
      "Adaptive Mapping (26–36 °C to 20–100% Speed, EMA Filter, Presence Hold)",
      "Embedded HTTP Web Dashboard (Manual, Adaptive & Reserved Adaptive+ UI)",
      "NVS Flash Settings Persistence & Serial Diagnostic Console"
    ],
    technologies: [
      "3-Phase BLDC Inverter",
      "ESP32-WROOM-32",
      "IR2104 / IRFZ44N",
      "EasyEDA Custom PCB",
      "LD2420 + SHT30",
      "20 kHz V/f Drive"
    ],
    features: [
      "Two-PCB hardware split isolating three-phase motor switching from ESP32 control and sensor buses.",
      "Manual mode and Adaptive mode combining filtered SHT30 room temperature with LD2420 human-presence state.",
      "Startup sensor-health diagnostics and mode indication via 16-LED WS2812B ring (red fault alert) and buzzer.",
      "Browser-based Wi-Fi dashboard displaying live six-step phase state, temperature, humidity, and radar range cutoff."
    ],
    validated: [
      "Both custom single-sided controller and driver PCBs designed in EasyEDA, etched, assembled, and bench-tested.",
      "Continuous, stable open-loop six-step V/f motor rotation and variable-speed control demonstrated (12 V DC, up to 2 A).",
      "Adaptive mode verified driving the BLDC motor from live SHT30 temperature and LD2420 presence readings.",
      "LM339 BEMF comparator outputs tested passively; WS2812B mode and startup fault LED alerts verified."
    ],
    pendingValidation: [
      "Closed-loop BEMF zero-crossing handover and rotor synchronization remain disabled/pending full hardware validation.",
      "Tachometer RPM measurement and controlled fixed-vs-adaptive energy-consumption benchmarks are pending.",
      "Adaptive+ mode is reserved in firmware/UI; ACS712 and ZMPT101B sensing headers are unpopulated in Round 3."
    ],
    contribution:
      "Designed both custom single-sided controller and three-phase driver schematics and PCB layouts in EasyEDA, fabricated and assembled the boards, wired the gate-drive and sensor hardware, and collaborated on ESP32 firmware bring-up and Round 3 bench testing.",
    github: "https://github.com/Ramakrishna07072005/atomquest-2026-bldc-controller",
    demo: "",
    documentation: "",
    schematicUrl: ""
  },
  {
    id: "iris-robot",
    featured: true,
    title: "IRIS – Intelligent Robot with Integrated Sensors",
    subtitle: "Indoor Corridor Document-Delivery & Greeting Mobile Robot Prototype",
    category: "Robotics",
    year: "2024 – Present",
    status: "Prototype Showcased • Validation Ongoing",
    image: "./projects/iris/iris-main.jpg",
    gallery: [
      "./projects/iris/iris-main.jpg",
      "./projects/iris/iris-robot-front.jpg",
      "./projects/iris/iris-controller-pcb.jpg",
      "./projects/iris/iris-motor-drivers.jpg",
      "./projects/iris/iris-hardware-bay.jpg",
      "./projects/iris/iris-battery-chain.jpg",
      "./projects/iris/iris-servo-pcb.jpg",
      "./projects/iris/iris-architecture.svg",
      "./projects/iris/iris-power-driver.svg"
    ],
    shortDescription:
      "Indoor mobile robot designed for lightweight document delivery and greeting, integrating an Intel Core i3 host, Arduino Mega real-time control, custom IRF3205/IR2104 motor driver, and 12.6V 36Ah Li-ion battery pack.",
    description:
      "IRIS (Intelligent Robot with Integrated Sensors) is an indoor single-floor robotic platform engineered to receive predefined destinations through a web pinned-map UI, carry lightweight documents through corridors, stop for nearby obstacles, and greet recipients via LCD and speaker. It employs a custom non-ROS dual-tier compute architecture pairing an Intel Core i3 motherboard with an Arduino Mega 2560, driving rubber wheels through a chain-transmission differential drive and powered by a custom 12.6V 36Ah lithium-ion pack built from recovered laptop 18650 cells.",
    hardware: [
      "Intel Core i3 Motherboard (Onboard High-Level Host)",
      "Arduino Mega 2560 (Low-Level Actuation & Sensor Control)",
      "Custom IRF3205 MOSFET & IR2104 Gate-Driver H-Bridge (~10A Resume Spec)",
      "12.6V 36Ah Custom Li-Ion Pack (Repurposed Recovered Laptop 18650 Cells)",
      "4x Ultrasonic Sensors (Front-Left, Front-Right, Rear-Left, Rear-Right)",
      "MPU6050 IMU (Accelerometer & Gyroscope)",
      "USB Webcam, Character LCD, Speaker & RGB Eye Indicators",
      "Servo-Actuated Head/Arms & Chain-Driven Differential Drive Motors"
    ],
    software: [
      "Embedded C / Arduino IDE (Motor Drive & Sensor Interfacing)",
      "Custom Non-ROS Control Architecture & Web Pinned-Map UI",
      "~15 cm Ultrasonic Emergency Obstacle Braking Layer",
      "OpenCV Camera Processing & Voice Greeting Integration (Under Validation)"
    ],
    technologies: [
      "Chain Differential Drive",
      "Intel Core i3 + Mega",
      "IRF3205 / IR2104 Driver",
      "12.6V 36Ah Li-Ion Pack",
      "Non-ROS Control"
    ],
    features: [
      "Dual-tier compute architecture separating web UI, camera, and audio tasks (Intel Core i3) from Arduino Mega hardware control.",
      "Differential drive with rubber wheels and chain transmission tailored for single-floor indoor corridors (day and night use).",
      "Four-corner ultrasonic monitoring layer designed to trigger emergency braking at approximately 15 cm obstacle distance.",
      "Human-facing interaction combining destination LCD display, voice speaker greetings, RGB eye lighting, and servo head/arms."
    ],
    validated: [
      "Physical IRIS mobile robot platform built and demonstrated at university technical exhibitions and academic showcases.",
      "Custom discrete IRF3205/IR2104 differential motor driver fabricated (stated ~10A continuous in resume; formal test log pending).",
      "Custom 12.6V 36Ah Li-ion battery pack assembled from sorted, repurposed laptop cells with manual plug-in charging."
    ],
    pendingValidation: [
      "Full autonomous corridor navigation and reliable arrival from web-selected destinations remain under validation.",
      "Four-corner ~15 cm ultrasonic braking repeatability, OpenCV lighting stability, LCD/speaker arrival cues, and battery runtime require verification.",
      "Safety note: current design lacks a physical emergency-stop (E-stop) button and requires low-speed controlled indoor trials."
    ],
    contribution:
      "Engineered the electrical architecture, designed and soldered the custom IRF3205/IR2104 motor driver board, tested and assembled the 12.6V 36Ah repurposed Li-ion battery pack, integrated the sensor/actuator subsystems, and wrote Arduino Mega control firmware.",
    github: "https://github.com/Ramakrishna07072005/iris-robot",
    demo: "",
    documentation: "",
    schematicUrl: ""
  },
  {
    id: "human-following-robot",
    featured: false,
    title: "Autonomous Human-Following Robot",
    subtitle: "Arduino Uno 4WD Target Follower with Ultrasonic & Dual IR Sensors",
    category: "Robotics",
    year: "2024",
    status: "Completed",
    image: "./projects/human-follower/human-follower-main.jpg",
    gallery: [
      "./projects/human-follower/human-follower-main.jpg",
      "./projects/human-follower/human-follower-front.jpg",
      "./projects/human-follower/human-follower-chassis.jpg",
      "./projects/human-follower/human-follower-tracking.jpg",
      "./projects/human-follower/human-follower.svg"
    ],
    shortDescription:
      "4-wheel Arduino Uno robot that tracks and follows a person or hand using a front ultrasonic distance sensor paired with left and right IR proximity sensors and four BO motors.",
    description:
      "Built a compact 4WD human-following mobile robot controlled by an Arduino Uno. A front-mounted ultrasonic sensor measures forward target distance to maintain a safe following range, while left and right infrared (IR) sensors detect lateral movement to steer the four BO geared motors toward the person.",
    hardware: [
      "1x Arduino Uno Microcontroller",
      "1x Ultrasonic Distance Sensor",
      "2x Infrared (IR) Proximity Sensors (Left & Right)",
      "4x BO Geared DC Motors with Wheels",
      "Motor Driver Board & 2-Cell 18650 Li-Ion Battery Holder"
    ],
    software: [
      "Embedded C (Arduino IDE)",
      "Ultrasonic Distance Band Following & Stop Logic",
      "Left/Right IR Differential Steering Control"
    ],
    technologies: [
      "Arduino Uno",
      "Ultrasonic + Dual IR",
      "4x BO Motors",
      "Target Following"
    ],
    features: [
      "Front ultrasonic sensing maintains forward following distance and halts when the target stops.",
      "Dual side-mounted IR sensors detect left and right shifts for responsive differential turning.",
      "Compact 4-wheel BO-motor chassis powered by dual rechargeable 18650 Li-ion cells."
    ],
    validated: [
      "Demonstrated live hand/target tracking, forward following, and left/right turning across indoor floor tests."
    ],
    contribution:
      "Assembled the 4WD BO-motor chassis, mounted and wired the Arduino Uno, ultrasonic sensor, dual IR sensors, motor driver, and 18650 power stage, and wrote the tracking control firmware.",
    github: "https://github.com/Ramakrishna07072005/human-following-robot",
    demo: "",
    documentation: "",
    schematicUrl: ""
  },
  {
    id: "smart-home-automation",
    featured: false,
    title: "Smart Home Automation using ESP32",
    subtitle: "Wi-Fi Appliance Switching with Manual & Automated Control",
    category: "IoT & Embedded",
    year: "2024",
    status: "Completed",
    image: "./projects/home-automation/home-automation.svg",
    gallery: [
      "./projects/home-automation/home-automation.svg"
    ],
    shortDescription:
      "Wi-Fi-based domestic appliance control system built on ESP32 supporting mobile-based manual and automated switching.",
    description:
      "Developed a Wi-Fi-enabled home appliance control system powered by the ESP32 microcontroller. The controller interfaces domestic lighting and fan loads through isolated relay channels, enabling both manual mobile control and automated switching routines over the local network.",
    hardware: [
      "ESP32 Wi-Fi Microcontroller",
      "Multi-Channel Optoisolated Relay Module",
      "AC-to-DC Logic Power Supply",
      "Physical Switch Interface & Load Terminals"
    ],
    software: [
      "Embedded C / Arduino Framework",
      "ESP32 Wi-Fi Connectivity & Web/Mobile Control Server",
      "Manual Override & Automated Switching Logic"
    ],
    technologies: [
      "ESP32 Wi-Fi",
      "Relay Interfacing",
      "Mobile Web Control",
      "IoT Automation"
    ],
    features: [
      "Dual-mode control combining physical manual switches with Wi-Fi mobile remote toggling.",
      "Optoisolated relay actuation separating low-voltage ESP32 GPIOs from AC appliance loads.",
      "Configurable automated switching support for routine domestic loads."
    ],
    contribution:
      "Assembled the relay switching hardware, integrated the ESP32 control stage, and built the Wi-Fi manual and automated switching firmware.",
    github: "https://github.com/Ramakrishna07072005/esp32-home-automation",
    demo: "",
    documentation: "",
    schematicUrl: ""
  },
  {
    id: "automatic-headlight-controller",
    featured: false,
    title: "Automatic Headlight Controller (Auto Dipper)",
    subtitle: "Arduino Uno Anti-Glare High-to-Low Beam Switching System",
    category: "IoT & Embedded",
    year: "2026",
    status: "Bench Prototype Tested",
    image: "./projects/headlight-controller/headlight-main.jpg",
    gallery: [
      "./projects/headlight-controller/headlight-main.jpg",
      "./projects/headlight-controller/headlight-hardware.jpg",
      "./projects/headlight-controller/headlight-high-beam.jpg",
      "./projects/headlight-controller/headlight-low-beam.jpg",
      "./projects/headlight-controller/headlight-serial-low.jpg",
      "./projects/headlight-controller/headlight-serial-high.jpg",
      "./projects/headlight-controller/headlight-architecture.svg"
    ],
    shortDescription:
      "Arduino Uno anti-glare headlight controller that monitors oncoming light via a 4-channel LDR array and automatically dips from high beam to low beam to avoid dazzling opposite drivers.",
    description:
      "Built a benchtop automatic headlight dipper prototype designed to reduce nighttime glare for oncoming drivers. Four front-facing LDR (Light Dependent Resistor) sensors continuously sample ambient and oncoming headlight intensity through the Arduino Uno ADC. When High Mode is enabled via the physical toggle switch and oncoming glare exceeds the detection threshold, the controller automatically switches the output driver stage from high beam to low beam and logs live state transitions over USB Serial.",
    hardware: [
      "1x Arduino Uno Microcontroller",
      "4x LDR (Light Dependent Resistor) Sensors (LDR1–LDR4 Array)",
      "4-Channel Discrete Perfboard Driver Stage (Switching Transistors)",
      "1x Manual Mode Toggle Switch",
      "4x Status Indicator LEDs (2x Red, 2x Blue) for High/Low Beam Simulation"
    ],
    software: [
      "Embedded C / Arduino IDE (AUTOMATIC_HEADLIGHT_DIPPER.ino)",
      "4-Channel Analog LDR Sampling & Vehicle-Glare Thresholding",
      "High-Beam / Low-Beam Automatic Dipping State Logic",
      "USB Serial Telemetry (LDR Readings, Mode & Beam State)"
    ],
    technologies: [
      "Arduino Uno",
      "4x LDR Array",
      "Auto High/Low Beam",
      "Glare Mitigation",
      "Perfboard Prototyping"
    ],
    features: [
      "Multi-sensor 4-channel LDR array monitors oncoming light across a wider front zone than a single sensor.",
      "Automatically dips from high beam to low beam when oncoming vehicle glare is detected.",
      "Manual toggle switch controls High Mode enable, with discrete 4-channel output driver leads provisioned on the perfboard.",
      "Live Serial Monitor telemetry reporting raw LDR1–LDR4 ADC counts, operating mode, vehicle detection, and beam state."
    ],
    validated: [
      "Demonstrated on bench with LED beam indicators: High Beam active under baseline light (LDR1–LDR4 ~455–544 -> NO VEHICLE -> HIGH BEAM).",
      "Demonstrated automatic Low Beam dip when illuminated by an oncoming light source (LDR1–LDR4 ~720–901 -> VEHICLE DETECTED -> LOW BEAM)."
    ],
    pendingValidation: [
      "Tested on bench with indicator LEDs and USB power; integration with full automotive 12 V headlamp loads, relay/MOSFET thermal sizing, hysteresis tuning, and weatherproof housing remains pending."
    ],
    contribution:
      "Built the 4-LDR sensing array, soldered the 4-channel discrete perfboard driver and LED indicator board, wired the mode toggle switch to the Arduino Uno, wrote the auto-dipper firmware, and verified both beam states over Serial Monitor.",
    github: "https://github.com/Ramakrishna07072005/automatic-headlight-controller",
    demo: "",
    documentation: "",
    schematicUrl: ""
  },
  {
    id: "diy-digital-multimeter",
    featured: false,
    title: "DIY Digital Multimeter",
    subtitle: "Arduino Uno Bench Instrument with Graphic LCD (GLCD)",
    category: "IoT & Embedded",
    year: "2023",
    status: "Completed",
    image: "./projects/multimeter/multimeter-main.jpg",
    gallery: [
      "./projects/multimeter/multimeter-main.jpg",
      "./projects/multimeter/multimeter-rig.jpg",
      "./projects/multimeter/multimeter-voltage.jpg",
      "./projects/multimeter/multimeter-resistance.jpg",
      "./projects/multimeter/multimeter-diode.jpg",
      "./projects/multimeter/multimeter.svg"
    ],
    shortDescription:
      "Arduino Uno-based digital multimeter with a Graphic LCD (GLCD) interface for measuring DC voltage, resistance, diode forward voltage, and circuit continuity.",
    description:
      "Designed and built a standalone Arduino Uno-based digital multimeter utilizing the microcontroller's analog-to-digital converter (ADC) alongside calibrated resistor-divider input conditioning networks. Real-time measurements for DC voltage, resistance, diode forward-voltage drop (Vf), and continuity are rendered on a Graphic LCD (GLCD).",
    hardware: [
      "Arduino Uno (ATmega328P Microcontroller)",
      "128x64 Graphic LCD (GLCD)",
      "Resistor Divider & Input Protection Network",
      "Test Probe & Alligator Clip Leads + Continuity Buzzer"
    ],
    software: [
      "Embedded C (Arduino IDE)",
      "ADC Sampling & Voltage/Resistance/Diode Vf Conversion Math",
      "GLCD Readout Rendering & Continuity Alert Logic"
    ],
    technologies: [
      "Arduino Uno ADC",
      "Signal Conditioning",
      "Graphic LCD (GLCD)",
      "Test Instrumentation"
    ],
    features: [
      "DC voltage measurement using resistor-divider scaling and ADC conversion (demonstrated at 8.39 V on a 9V cell).",
      "Unknown resistance and diode forward-voltage (Vf) measurement via calibrated reference divider networks.",
      "Continuity test mode with real-time GLCD display output."
    ],
    validated: [
      "Demonstrated live GLCD measurement modes on Arduino Uno test bench: DC Voltage (8.39 V), Resistance (950.5 Ohm), Diode Vf (0.49 V), and Continuity."
    ],
    contribution:
      "Designed the resistor-divider measurement stages, wired the Arduino Uno, GLCD, and probe hardware, and wrote the measurement and display firmware.",
    github: "https://github.com/Ramakrishna07072005/diy-digital-multimeter",
    demo: "",
    documentation: "",
    schematicUrl: ""
  },
  {
    id: "dc-home-backup",
    featured: false,
    title: "DC Home – 12V Backup Power System",
    subtitle: "Direct 12V DC Distribution with Automatic / Manual Switching",
    category: "Power Electronics",
    year: "2023 – Present",
    status: "In Daily Operation",
    image: "./projects/dc-home/dc-home.svg",
    gallery: [
      "./projects/dc-home/dc-home.svg"
    ],
    shortDescription:
      "12V rechargeable DC backup power system for essential home LED lighting and DC fans featuring automatic/manual changeover switching.",
    description:
      "Designed and maintained a 12V DC rechargeable domestic backup power system serving essential household LED lights and DC fans directly from battery storage. Bypassing conventional AC inverter conversion stages eliminates DC-to-AC-to-DC losses while supporting both automatic and manual power changeover.",
    hardware: [
      "12V Rechargeable Storage Battery",
      "Regulated Battery Charging & Cutoff Stage",
      "Automatic / Manual Changeover Switching Circuit",
      "12V DC LED Lighting & DC Fan Loads",
      "Branch DC Fuses & Distribution Wiring"
    ],
    software: [
      "Hardware Voltage Sensing & Switching Logic"
    ],
    technologies: [
      "12V DC Distribution",
      "Power Switching",
      "Battery Backup",
      "Loss Reduction"
    ],
    features: [
      "Direct 12V DC load distribution avoiding double-conversion inverter losses on lighting and fans.",
      "Supports both automatic grid-loss changeover and manual override switching.",
      "Continuously maintained in practical daily domestic operation for essential backup loads."
    ],
    contribution:
      "Planned the load distribution, built the automatic/manual changeover switching setup, wired the 12V domestic lighting/fan circuits, and maintains the system.",
    github: "https://github.com/Ramakrishna07072005/dc-home-power-system",
    demo: "",
    documentation: "",
    schematicUrl: ""
  }
];

export const projectCategories = [
  "All",
  "Motor Control",
  "Robotics",
  "IoT & Embedded",
  "Power Electronics"
];
