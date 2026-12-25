export const PAGES = ["Home", "About", "Resume", "Projects", "Ventures", "Research", "Contact"];

export const PAGE_ICONS = {
  Home: "bi-house",
  About: "bi-person",
  Resume: "bi-file-text",
  Projects: "bi-grid",
  Ventures: "bi-rocket-takeoff",
  Research: "bi-journal-text",
  Contact: "bi-envelope",
};

export const TYPED_STRINGS = ["Hardware Engineer", "HCI Researcher", "FPGA Builder", "MIT M.Eng Graduate", "Maker & Inventor"];

export const SKILLS_DATA = [
  { title: "FPGAs & Digital Design", tags: ["SystemVerilog","Verilog","Bluespec","Vivado","Vitis HLS","Versal AI Engine","Zynq UltraScale+","RISC-V","JESD204B","PetaLinux"] },
  { title: "Circuit Boards & Electronics", tags: ["KiCad","Altium","High-speed layout","DDR4 routing","Power electronics","Analog design","SPICE","Design for manufacturing"] },
  { title: "Firmware & Embedded", tags: ["C/C++","RP2040","ESP32","STM32","ATtiny","PlatformIO","Marlin","Embedded Linux"] },
  { title: "Chip Design", tags: ["Cadence Virtuoso","Synopsys Design Compiler","IC Compiler II","Synthesis","Place and route","Timing and power analysis"] },
  { title: "Software", tags: ["Python","MATLAB","JavaScript","WebAssembly","Flask","HTML/CSS","SQL","Java"] },
  { title: "Shop & Fabrication", tags: ["Welding","3D printing","Laser cutting","Milling","Water-jet cutting","PCB milling and etching","Soldering and rework","SolidWorks","Fusion 360","Woodworking"] },
  { title: "Things I Build for Fun", tags: ["Drones","3D printers","Electric vehicles","LED cubes","Audio gear","Flashlights","Space hardware","Processors"] },
];

export const SKILL_BARS = [
  { label: "FPGA / SystemVerilog", pct: 85 },
  { label: "PCB Design (KiCAD / Altium)", pct: 82 },
  { label: "C/C++ & Embedded", pct: 90 },
  { label: "Python", pct: 88 },
  { label: "3D Design (SolidWorks/Fusion)", pct: 78 },
  { label: "HTML/CSS/JS", pct: 80 },
];

export const EDU = [
  { period: "Jun 2025 – Jun 2026", title: "Master of Engineering, EECS", place: "Massachusetts Institute of Technology, Cambridge, MA", desc: "Thesis: From Kernel to System: An Extensible Methodology for Versal AI Engine Designs. Supervised by Prof. Kerri Cahoy. Three end-to-end designs on the AMD Versal VE2302: a matrix-multiply kernel, a ResNet-18 image classifier and a GPS L1 C/A waveform transmitter." },
  { period: "2019 – 2023", title: "Bachelor of Science (S.B.), EECS", place: "Massachusetts Institute of Technology, Cambridge, MA", desc: "Relevant courses: Introductory Digital Systems Laboratory, Special Subject in Digital Design, Embedded Systems, Computer Systems Engineering, Software Construction, How to Make Almost Anything" },
  { period: "2019 – 2023", title: "Minor in Physics", place: "Massachusetts Institute of Technology, Cambridge, MA", desc: "Statistical Mechanics, Classical Mechanics, Advanced Classical Mechanics, Waves and Vibrations, Quantum Mechanics, Special Relativity" },
];

export const EXP = [
  { period: "Dec 2025 – Present", title: "Electronics, FPGA DSP, Firmware and Flight Software", place: "Teralink Technologies", bullets: ["Own all of the electronics, the FPGA signal processing, the firmware and the flight software for an experimental space radio capable of reaching 100 Gbps in sub-terahertz bands","Working towards hardware handover on 1 February 2027 and a launch date of 10 May 2027","A continuation of the terahertz link I demonstrated during my Master's; started while finishing the degree"] },
  { period: "Oct 2025 – May 2026", title: "Contract Engineer", place: "CesiumAstro", bullets: ["Implemented a GPS transmitter"] },
  { period: "Fall 2024 – Jun 2026", title: "Researcher and BeaverCube-2 Electronics Head", place: "MIT STAR Lab, Cambridge, MA", bullets: ["Electronics head for the BeaverCube-2 CubeSat; routed its Versal VC1902 carrier board in 2024","Wrote the HLS matrix multiplication kernel and ran hardware-in-the-loop testing for FPGA acceleration of space-telescope wavefront sensing and control on a ZCU104 (fall 2024 to spring 2025); co-author of the resulting SPIE paper","Master's thesis on a design methodology for the AMD Versal AI Engine, shown through three designs verified on hardware"] },
  { period: "Aug 2023 – Present", title: "Partner", place: "Tealstone Consulting, Cambridge, MA", bullets: ["Worked with small businesses and startups to develop products — teal-stone.com","Delivered MVPs for 10+ clients: AI Chatbot, Chocolate Tempering Oven, Portfolio Sites, Commercial Music Player","Managed a team of 2 Software Developers to deliver projects on time"] },
  { period: "Jun 2023 – Present", title: "Co-Founder", place: "The New Fitness Corporation (ApeFit), Cambridge, MA", bullets: ["Developed unique hardware sensor technology alongside a team of 2 engineers — apefit.io","Took part in MIT delta v, MIT Sandbox and the C10 Labs Winter 2023 Cohort","Conducted 130+ customer interviews; developed hypothesis validation pipeline","Garnered partnerships with multiple local gyms"] },
  { period: "Jan 2021 – Jul 2023", title: "HCI Researcher", place: "MIT CSAIL, Cambridge, MA", bullets: ["Co-authored 3 papers (1 nominated Best Demo at CHI 2022) at intersection of robotics and 3D printing","Created software for embedding 2D tags in STL files","Evaluated techniques and implemented web-based applications","Designed hardware for lab group and other projects"] },
  { period: "Dec 2021 – Jan 2022", title: "Contract PCB Designer", place: "Timeback Incorporated, New York City", bullets: ["Created custom PCBs to client specification"] },
  { period: "Jun 2019 – Aug 2021", title: "Software Engineer", place: "Chainbridge Solutions, Chantilly, VA", bullets: ["Developed web-based infographics, user-interfaces, presentations, and automations","Implemented FFT and BoofCV image processing to build an Image Processing PDF Reader","Built a data visualization dashboard in JavaScript for improved customer experience","Spearheaded Robotic Process Automation to speed up cross-platform development"] },
];

export const PROJECTS = [
  { name: "Taka Phone", status: "progress", cat: "Hardware", img: "/assets/img/projects/taka_phone/phone_open.png", desc: "In progress: a rugged Android flip phone with a real keypad, no touchscreen and a swappable battery. Parts chosen, schematics drawn, both boards placed and the whole phone modelled in CAD.", link: "/apps/phone-viewer/index.html", linkLabel: "Flip it in 3D", docs: "/page/taka-phone-project-details.html" },
  { name: "Orbit Viewer", status: "done", cat: "Web", img: "/assets/img/projects/orbit/orbit_viewer.png", desc: "A Sun, Earth and Moon viewer: C compiled to a WebAssembly module of about 15 KB, with a software ray-cast sky.", link: "/apps/orbit-viewer/index.html", linkLabel: "Open the Viewer", docs: "/page/orbit-viewer-project-details.html" },
  { name: "Apeflight Drone", status: "progress", cat: "Hardware", img: "/assets/img/projects/apeflight/apeflight_built.jpg", desc: "A quadcopter whose frame is its circuit board, with the flight controller and four motor drivers on one PCB; built with Raiphy Jerez.", link: "/page/apeflight-project-details.html" },
  { name: "Dar (Nest)", status: "progress", cat: "Web", img: "/assets/img/projects/dar/home_en.png", desc: "A rental marketplace for Kuwait in English and Arabic that connects tenants and landlords directly, made for my cousin and built entirely from an Android phone.", link: "/page/dar-project-details.html" },
  { name: "Master's Thesis: Versal AI Engine Methodology", status: "done", cat: "Hardware", img: "/assets/img/projects/thesis/gemm_runtime.jpg", desc: "My MIT Master's thesis: one build flow, set of interface contracts and verification ladder for AMD Versal AI Engine designs, shown on a matrix-multiply kernel, a ResNet-18 classifier and a GPS L1 transmitter running on a VE2302 board.", link: "/page/thesis-project-details.html" },
  { name: "Bifur-circuits Metamaterial Node Network", status: "done", cat: "Electronics", img: "/assets/img/projects/metamaterial/node_board_3d_slide.jpg", desc: "A 44 mm RP2040 board that sits on every block of MIT HCIE's Bifur-circuits metamaterial (UIST '26), sensing how the structure is folded and letting a root board map how up to 20 blocks are connected through 3D-printed conductors.", link: "/page/metamaterial-project-details.html" },
  { name: "Terahertz Link Baseband", status: "done", cat: "Hardware", img: "/assets/img/projects/thz_link/system_overview.png", desc: "FPGA baseband for a 64-QAM single-carrier THz link: a ZCU102 and an Analog Devices AD9081 converter board joined by JESD204B, with a 64-QAM receiver added in the programmable logic.", link: "/page/thz-link-project-details.html" },
  { name: "Speaker Board", status: "progress", cat: "Hardware", img: "/assets/img/projects/speaker_board/buck_power.png", desc: "Design in progress: a 6 V battery boosted to 15 V, then bucked to an adjustable 0 to 12 V speaker rail, built from gate drivers, MOSFETs and logic chips. Schematic only.", link: "/page/speaker-board-project-details.html" },
  { name: "Two-Stage Op Amp", status: "done", cat: "Electronics", img: "/assets/img/projects/opamp/two_stage_opamp_schematic.png", desc: "A two-stage CMOS op amp designed and simulated in Cadence at a 1 V supply, with 139.6 MHz unity-gain bandwidth and 63.4° phase margin.", link: "/page/opamp-project-details.html" },
  { name: "Flashlight LED Driver", status: "done", cat: "Electronics", img: "/assets/img/projects/flashlight/flashlight_running.jpg", desc: "A discrete analog constant-current boost converter that drives a Cree XHP50.3 LED at about 1 A from a 3 V input.", link: "/page/flashlight-project-details.html" },
  { name: "RISC-V SoC in Intel 16", status: "done", cat: "Hardware", img: "/assets/img/projects/riscv_soc/layout_final.png", desc: "A RISC-V processor and its memory taken from Verilog to a clean layout in the Intel 16 process; the best design in the class.", link: "/page/riscv-soc-project-details.html" },
  { name: "Music Box", status: "done", cat: "Electronics", img: "/assets/img/projects/music_box/music_box_built.jpg", desc: "A heart-shaped 4-layer RP2040 board with charger, fuel gauge and amplifier that plays random MP3s from a microSD card.", link: "/page/music-box-project-details.html" },
  { name: "FPGA Wavefront Control (HOWFSC)", status: "done", cat: "Hardware", img: "/assets/img/projects/howfsc/speedups.png", desc: "MIT STAR Lab research that built FPGA kernels for space-telescope wavefront control on a Zynq UltraScale+ board, measuring up to 507× speedup over the board's Arm processor. I wrote the HLS matrix multiplication kernel, ran the hardware-in-the-loop tests and co-authored the SPIE paper.", link: "/page/howfsc-project-details.html" },
  { name: "Steerable Endoscope", status: "done", cat: "Build", img: "/assets/img/projects/endoscope/cad_asm_front.jpg", desc: "A servo rig I made for my cousin that clamps onto an endoscope handle and turns its two steering knobs through printed gears, steered from a thumb joystick.", link: "/page/endoscope-project-details.html" },
  { name: "PCB Antenna Boards", status: "done", cat: "Hardware", img: "/assets/img/projects/antenna/antenna_family.jpg", desc: "A four-person team project to shrink a 2.4 GHz antenna: meander, patch and inverted-F antennas drawn straight into copper, modelled in MATLAB, drawn in KiCad, then made and tested.", link: "/page/antenna-project-details.html" },
  { name: "Neanderthal 2170XR", status: "done", cat: "Hardware", img: "/assets/img/projects/neanderthal2170xr/neanderthal2170xr.jpg", desc: "A two-wide, in-order superscalar RV32I processor with caches, written in Bluespec SystemVerilog with Neel Mondal.", link: "/page/neanderthal-project-details.html" },
  { name: "How to Make (Almost) Anything", status: "done", cat: "Build", img: "/assets/img/projects/htmaa/w06_final.jpg", desc: "Fourteen weekly builds from MIT's MAS.863: a living-hinge box, a milled programmer, a solver-shaped cup, a CNC plywood chest, CAN bus boards and more.", link: "/page/htmaa-project-details.html" },
  { name: "Electric ATV", status: "done", cat: "Build", img: "/assets/img/progress/final_project/project_image.jpg", desc: "A full-size electric ATV built with Raiphy for HTMAA 2022; I did the mechanical design, the welding and the dashboard audio.", link: "/page/final-project-details.html" },
  { name: "Taka Spectrum Analyzer", status: "done", cat: "Electronics", img: "/assets/img/progress/week-7/result.jpg", desc: "An audio amplifier and mixer with an ATtiny1614 that draws the sound as a live waveform on an LED matrix display.", link: "/page/week-7-details.html" },
  { name: "PCB with OLED Display", status: "done", cat: "Electronics", img: "/assets/img/progress/week-5/final-board.jpg", desc: "Custom KiCAD PCB with OLED display, fabricated from scratch.", link: "/page/week-5-details.html" },
  { name: "Thermostat", status: "done", cat: "Electronics", img: "/assets/img/projects/thermostat/system_diagram.png", desc: "An ESP32 thermostat set from its own buttons or a web page, with hysteresis, a 30-second minimum run and a Python/SQLite server that keeps both in step.", link: "/page/thermostat-project-details.html" },
  { name: "The Clapper", status: "done", cat: "Electronics", img: "/assets/img/projects/clapper/clap_detector_fsm.png", desc: "An ESP32 that hears clap-clap and clap-clap-clap through a microphone and switches a screen between off, red and blue, using a power filter and two state machines.", link: "/page/clapper-project-details.html" },
  { name: "Nikolai V1", status: "done", cat: "Build", img: "/assets/img/projects/nikolai/nikolai-photo.jpg", desc: "A 3D-printed gauntlet with a hand-wound electromagnet in the palm, built for MIT 6.08 with a team of five; I built the hardware.", link: "/page/nikolai-project-details.html" },
  { name: "Esfir", status: "done", cat: "Build", img: "/assets/img/projects/esfir/esfir_photo_1.png", desc: "An ESP32 RGB lamp whose colour is set from a web page through a server.", link: "/page/esfir-project-details.html" },
  { name: "Galina", status: "done", cat: "Hardware", img: "/assets/img/projects/galina/galina_photo.gif", desc: "A 4×4×4 RGB LED cube, first scanned one LED at a time from an FPGA, then rebuilt on a custom PCB with an Arduino Nano.", link: "/page/galina-project-details.html" },
  { name: "Digital Systems Lab", status: "done", cat: "Hardware", img: "/assets/img/projects/digital_systems/lab03_pong.gif", desc: "My six FPGA labs from MIT 6.111 in SystemVerilog: a serial transmitter, Pong on a VGA monitor, a car alarm state machine and a voice recorder with a 31-tap filter and echo.", link: "/page/digital-systems-project-details.html" },
  { name: "GameMan", status: "done", cat: "Hardware", img: "/assets/img/projects/gameman/nintendo_logo.jpg", desc: "A near-cycle-accurate FPGA implementation of the original DMG Game Boy, built as a team; I wrote the graphics unit (PPU).", link: "/page/gameman-project-details.html" },
  { name: "Rasputin", status: "done", cat: "Build", img: "/assets/img/projects/rasputin/rasputin_photo_1.jpeg", desc: "A Prusa i3 MK2 clone 3D printer with my own frame and heated-bed build, running Marlin 2.0.", link: "/page/rasputin-project-details.html" },
  { name: "Ruka", status: "done", cat: "Build", img: "/assets/img/projects/ruka/ruka_photo_1.jpg", desc: "A 3D-printed articulated stand for a Raspberry Pi camera.", link: "/page/ruka-project-details.html" },
  { name: "IR Camera Racing Game", status: "done", cat: "Web", img: "/assets/img/projects/irwebgame/irwebgame_photo_1.gif", desc: "A browser racing game controlled by IR camera input.", link: "/page/irwebgame-project-details.html" },
  { name: "Web-based IR Scanner", status: "done", cat: "Web", img: "/assets/img/projects/irscanner/irscanner_photo_1.jpg", desc: "A web app that shows the controls for a 3D-printed object when an infrared camera reads the hidden tag inside it.", link: "/page/irscanner-project-details.html" },
  { name: "Volya", status: "done", cat: "Build", img: "/assets/img/projects/volya/volya_photo_1.jpg", desc: "A custom 3D-printed brushless motor wound from bare laminations.", link: "/page/volya-project-details.html" },
];

export const VENTURES = [
  { name: "RoomSnack", url: "https://roomsnack.io/", img: "/assets/img/ventures/roomsnack.png", role: "Co-founder, with Travis Ziegler", desc: "Custom-branded smart fridges and unattended retail for apartment complexes in the greater Boston area. We create, stock and maintain the machines. Operated by Ziegler And Taka Holdings LLC." },
  { name: "Tealstone Consulting Group", url: "https://teal-stone.com/", img: "/assets/img/ventures/tealstone.png", role: "Hardware engineer, with Travis Ziegler and Ahmed Katary", desc: "Hardware and software product development for clients: PCB design, embedded systems, robotics and server infrastructure." },
  { name: "kicloud", url: "https://preview.kicloud.io/", img: "/assets/img/ventures/kicloud.png", role: "Creator", desc: "An electronics design editor based on KiCad that runs in the browser: open a project, draw the schematic, lay out the board and make the fabrication files. Invite-only free beta with a waitlist. Not affiliated with the KiCad project." },
];

export const RESEARCH = [
  { icon: "🧩", title: "Bifur-circuits", desc: "Shape-changing metamaterial building blocks from MIT's HCI Engineering group, published at UIST '26. I designed the 44 mm RP2040 node board that sits on every block, with its test firmware and tools, and am thanked in the paper's acknowledgments.", link: "https://hcie.csail.mit.edu/research/Bifur-circuit/bifur-circuits.html", linkLabel: "Project Page", docs: "/page/metamaterial-project-details.html", docsLabel: "My Board Write-up" },
  { icon: "🔴", title: "InfraredTags", desc: "2D markers and barcodes imperceptible to the naked eye that can be 3D printed as part of objects, and detected rapidly by low-cost near-infrared cameras.", link: "https://hcie.csail.mit.edu/research/infraredtags/infraredtags.html" },
  { icon: "🔵", title: "StructCodes", desc: "Unobtrusive codes embedded into the structure of laser-cut objects — invisible to the eye but machine-readable, enabling smart physical objects.", link: "https://hcie.csail.mit.edu/research/structcode/structcode.html" },
  { icon: "🟢", title: "BrightMarker", desc: "A fabrication method using fluorescent filaments to embed easily trackable markers in 3D-printed color objects — nominated for Best Demo at CHI 2022.", link: "https://hcie.csail.mit.edu/research/brightmarker/brightmarker.html" },
  { icon: "🟡", title: "FabRobotics", desc: "A digital fabrication pipeline combining traditional 3D printing with mobile robots, enabling automated assembly and fabrication workflows.", link: "https://www.axlab.cs.uchicago.edu/projects/fabrobotics" },
  { icon: "🧠", title: "InfraredTags + CNN", desc: "Extension of InfraredTags showing how embedded tags can be decoded using a convolutional neural network after capture by low-cost near-infrared cameras.", link: "https://dl.acm.org/doi/10.1145/3491101.3519905" },
];

export const BOT_R = {
  degree: ["I finished my Master of Engineering in EECS at MIT in 2026, after an S.B. in EECS (Course 6-2) with a minor in Physics in 2023. My thesis was on designing for the AMD Versal AI Engine. MIT's combined program exposed me to both software construction and solid-state circuits! ⚡", "MIT Course 6 — EECS — Class of 2023. Physics minor covering Classical Mechanics through Quantum Mechanics and Special Relativity."],
  research: ["I co-authored 3 papers at MIT CSAIL: InfraredTags, StructCodes, BrightMarker, FabRobotics, and an InfraredTags CNN extension. BrightMarker was nominated for Best Demo at CHI 2022! 🔬", "My research is at the intersection of digital fabrication and HCI — embedding invisible, machine-readable tags directly into physical objects during the fabrication process."],
  projects: ["Key projects: GameMan (FPGA GameBoy), Galina (3D LED driver), Nikolai (electromagnetic gauntlet), Rasputin (custom 3D printer), Volya (brushless motor), Electric ATV. Plus PCB work and web tools! 🛠", "I've built across hardware, fabrication, and web. The Electric ATV is probably the most ambitious. Check the Projects page for details on each one!"],
  work: ["Currently Partner at Tealstone Consulting and Co-Founder of ApeFit (MIT delta v). Previously HCI researcher at MIT CSAIL and software engineer at Chainbridge Solutions. 🚀", "Wearing many hats: researcher, PCB designer, software engineer, startup founder. Open to new opportunities — reach out!"],
  default: ["That's a great question! My background uniquely bridges FPGA hardware, physical fabrication, HCI research, and web dev. Anything specific you'd like to know? 😄", "Best to reach Ahmad directly at ahmadtak@mit.edu — he'll get back to you personally!"],
};
