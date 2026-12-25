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
  { title: "Programming Languages", tags: ["C/C++","Python","Java","SystemVerilog","Verilog","Bluespec","8080 Assembly","SQL"] },
  { title: "Web Design & Development", tags: ["HTML","CSS","JavaScript","Flask","NodeJS","JQuery","D3"] },
  { title: "Electronic & Mechanical Design", tags: ["MATLAB","SolidWorks","Fusion 360","SPICE","KiCAD","Altium","Cadence Virtuoso","Rhino/Grasshopper"] },
  { title: "Development Ecosystems", tags: ["Visual Studio","Vivado","Vitis HLS","Versal AI Engine","PetaLinux","Synopsys Design Compiler / ICC2","Eclipse","Oracle SQL","PyCharm/IntelliJ"] },
  { title: "Machining & Manufacturing", tags: ["3D Printing","Laser Cutting","PCB Fabrication","Arduino","Milling","Welding","Woodworking"] },
];

export const SKILL_BARS = [
  { label: "C/C++ & Embedded", pct: 90 },
  { label: "Python", pct: 88 },
  { label: "HTML/CSS/JS", pct: 80 },
  { label: "FPGA / SystemVerilog", pct: 85 },
  { label: "PCB Design (KiCAD / Altium)", pct: 82 },
  { label: "3D Design (SolidWorks/Fusion)", pct: 78 },
];

export const EDU = [
  { period: "Jun 2025 – Jun 2026", title: "Master of Engineering, EECS", place: "Massachusetts Institute of Technology, Cambridge, MA", desc: "Thesis: From Kernel to System: An Extensible Methodology for Versal AI Engine Designs. Supervised by Prof. Kerri Cahoy. Three end-to-end designs on the AMD Versal VE2302: a matrix-multiply kernel, a ResNet-18 image classifier and a GPS L1 C/A waveform transmitter." },
  { period: "2019 – 2023", title: "Bachelor of Science (S.B.), EECS", place: "Massachusetts Institute of Technology, Cambridge, MA", desc: "Relevant courses: Introductory Digital Systems Laboratory, Special Subject in Digital Design, Embedded Systems, Computer Systems Engineering, Software Construction, How to Make Almost Anything" },
  { period: "2019 – 2023", title: "Minor in Physics", place: "Massachusetts Institute of Technology, Cambridge, MA", desc: "Statistical Mechanics, Classical Mechanics, Advanced Classical Mechanics, Waves and Vibrations, Quantum Mechanics, Special Relativity" },
];

export const EXP = [
  { period: "Oct 2025 – May 2026", title: "Contract Engineer", place: "CesiumAstro", bullets: ["Implemented a GPS transmitter"] },
  { period: "Fall 2024 – Jun 2026", title: "Researcher and BeaverCube-2 Electronics Head", place: "MIT STAR Lab, Cambridge, MA", bullets: ["Electronics head for the BeaverCube-2 CubeSat; routed its Versal VC1902 carrier board in 2024","Wrote the HLS matrix multiplication kernel and ran hardware-in-the-loop testing for FPGA acceleration of space-telescope wavefront sensing and control on a ZCU104 (fall 2024 to spring 2025); co-author of the resulting SPIE paper","Master's thesis on a design methodology for the AMD Versal AI Engine, shown through three designs verified on hardware"] },
  { period: "Aug 2023 – Present", title: "Partner", place: "Spock Consulting, Cambridge, MA", bullets: ["Worked with small businesses and startups to develop products — spock-consulting.com","Delivered MVPs for 10+ clients: AI Chatbot, Chocolate Tempering Oven, Portfolio Sites, Commercial Music Player","Managed a team of 2 Software Developers to deliver projects on time"] },
  { period: "Jun 2023 – Present", title: "Co-Founder", place: "The New Fitness Corporation (ApeFit), Cambridge, MA", bullets: ["Developed unique hardware sensor technology alongside a team of 2 engineers — apefit.io","Took part in MIT delta v, MIT Sandbox and the C10 Labs Winter 2023 Cohort","Conducted 130+ customer interviews; developed hypothesis validation pipeline","Garnered partnerships with multiple local gyms"] },
  { period: "Jan 2021 – Jul 2023", title: "HCI Researcher", place: "MIT CSAIL, Cambridge, MA", bullets: ["Co-authored 3 papers (1 nominated Best Demo at CHI 2022) at intersection of robotics and 3D printing","Created software for embedding 2D tags in STL files","Evaluated techniques and implemented web-based applications","Designed hardware for lab group and other projects"] },
  { period: "Dec 2021 – Jan 2022", title: "Contract PCB Designer", place: "Timeback Incorporated, New York City", bullets: ["Created custom PCBs to client specification"] },
  { period: "Jun 2019 – Aug 2021", title: "Software Engineer", place: "Chainbridge Solutions, Chantilly, VA", bullets: ["Developed web-based infographics, user-interfaces, presentations, and automations","Implemented FFT and BoofCV image processing to build an Image Processing PDF Reader","Built a data visualization dashboard in JavaScript for improved customer experience","Spearheaded Robotic Process Automation to speed up cross-platform development"] },
];

export const PROJECTS = [
  { name: "GameMan", cat: "Hardware", img: "/assets/img/projects/gameman/nintendo_logo.jpg", desc: "A near-cycle-accurate FPGA implementation of the original DMG Game Boy, built as a team; I wrote the graphics unit (PPU).", link: "/page/gameman-project-details.html" },
  { name: "Neanderthal 2170XR", cat: "Hardware", img: "/assets/img/projects/neanderthal2170xr/neanderthal2170xr.jpg", desc: "A two-wide, in-order superscalar RV32I processor with caches, written in Bluespec SystemVerilog with Neel Mondal.", link: "/page/neanderthal-project-details.html" },
  { name: "Flashlight LED Driver", cat: "Electronics", img: "/assets/img/projects/flashlight/flashlight_running.jpg", desc: "A discrete analog constant-current boost converter that drives a Cree XHP50.3 LED at about 1 A from a 3 V input.", link: "/page/flashlight-project-details.html" },
  { name: "RISC-V SoC in Intel 16", cat: "Hardware", img: "/assets/img/projects/riscv_soc/layout_final.png", desc: "A RISC-V processor and its memory taken from Verilog to a clean layout in the Intel 16 process; the best design in the class.", link: "/page/riscv-soc-project-details.html" },
  { name: "Master's Thesis: Versal AI Engine Methodology", cat: "Hardware", img: "/assets/img/projects/thesis/gemm_runtime.jpg", desc: "My MIT Master's thesis: one build flow, set of interface contracts and verification ladder for AMD Versal AI Engine designs, shown on a matrix-multiply kernel, a ResNet-18 classifier and a GPS L1 transmitter running on a VE2302 board.", link: "/page/thesis-project-details.html" },
  { name: "Terahertz Link Baseband", cat: "Hardware", img: "/assets/img/projects/thz_link/system_overview.png", desc: "FPGA baseband for a terahertz communications link that carried 1 Gbit/s: a ZCU102 and an Analog Devices AD9081 converter board joined by JESD204B, with a 64-QAM receiver added in the programmable logic.", link: "/page/thz-link-project-details.html" },
  { name: "FPGA Wavefront Control (HOWFSC)", cat: "Hardware", img: "/assets/img/projects/howfsc/speedups.png", desc: "MIT STAR Lab research that built FPGA kernels for space-telescope wavefront control on a Zynq UltraScale+ board, measuring up to 507× speedup over the board's Arm processor. I wrote the HLS matrix multiplication kernel, ran the hardware-in-the-loop tests and co-authored the SPIE paper.", link: "/page/howfsc-project-details.html" },
  { name: "Two-Stage Op Amp", cat: "Electronics", img: "/assets/img/projects/opamp/two_stage_opamp_schematic.png", desc: "A two-stage CMOS op amp designed and simulated in Cadence at a 1 V supply, with 139.6 MHz unity-gain bandwidth and 63.4° phase margin.", link: "/page/opamp-project-details.html" },
  { name: "Music Box", cat: "Electronics", img: "/assets/img/projects/music_box/music_box_built.jpg", desc: "A heart-shaped 4-layer RP2040 board with charger, fuel gauge and amplifier that plays random MP3s from a microSD card.", link: "/page/music-box-project-details.html" },
  { name: "Apeflight Drone", cat: "Hardware", img: "/assets/img/projects/apeflight/apeflight_built.jpg", desc: "A quadcopter whose frame is its circuit board, with the flight controller and four motor drivers on one PCB; built with Raiphy Jerez.", link: "/page/apeflight-project-details.html" },
  { name: "Metamaterial Node Network", cat: "Electronics", img: "/assets/img/projects/metamaterial/node_board_3d_slide.jpg", desc: "A 44 mm RP2040 board that sits on every block of MIT HCIE's Bifur-circuits metamaterial (UIST '26), sensing how the structure is folded and letting a root board map how up to 20 blocks are connected through 3D-printed conductors.", link: "/page/metamaterial-project-details.html" },
  { name: "Orbit Viewer", cat: "Web", img: "/assets/img/projects/orbit/orbit_viewer.png", desc: "A Sun, Earth and Moon viewer: C compiled to a WebAssembly module of about 15 KB, with a software ray-cast sky.", link: "/apps/orbit-viewer/index.html", linkLabel: "Open the Viewer", docs: "/page/orbit-viewer-project-details.html" },
  { name: "Nikolai V1", cat: "Build", img: "/assets/img/projects/nikolai/nikolai-photo.jpg", desc: "A 3D-printed gauntlet with a hand-wound electromagnet in the palm, built for MIT 6.08 with a team of five; I built the hardware.", link: "/page/nikolai-project-details.html" },
  { name: "Galina", cat: "Hardware", img: "/assets/img/projects/galina/galina_photo.gif", desc: "A 4×4×4 RGB LED cube, first scanned one LED at a time from an FPGA, then rebuilt on a custom PCB with an Arduino Nano.", link: "/page/galina-project-details.html" },
  { name: "Electric ATV", cat: "Build", img: "/assets/img/progress/final_project/project_image.jpg", desc: "A full-size electric ATV built with Raiphy for HTMAA 2022; I did the mechanical design, the welding and the dashboard audio.", link: "/page/final-project-details.html" },
  { name: "Rasputin", cat: "Build", img: "/assets/img/projects/rasputin/rasputin_photo_1.jpeg", desc: "A Prusa i3 MK2 clone 3D printer with my own frame and heated-bed build, running Marlin 2.0.", link: "/page/rasputin-project-details.html" },
  { name: "Web-based IR Scanner", cat: "Web", img: "/assets/img/projects/irscanner/irscanner_photo_1.jpg", desc: "A web app that shows the controls for a 3D-printed object when an infrared camera reads the hidden tag inside it.", link: "/page/irscanner-project-details.html" },
  { name: "Volya", cat: "Build", img: "/assets/img/projects/volya/volya_photo_1.jpg", desc: "A custom 3D-printed brushless motor wound from bare laminations.", link: "/page/volya-project-details.html" },
  { name: "Ruka", cat: "Build", img: "/assets/img/projects/ruka/ruka_photo_1.jpg", desc: "A 3D-printed articulated stand for a Raspberry Pi camera.", link: "/page/ruka-project-details.html" },
  { name: "Esfir", cat: "Build", img: "/assets/img/projects/esfir/esfir_photo_1.png", desc: "An ESP32 RGB lamp whose colour is set from a web page through a server.", link: "/page/esfir-project-details.html" },
  { name: "IR Camera Racing Game", cat: "Web", img: "/assets/img/projects/irwebgame/irwebgame_photo_1.gif", desc: "A browser racing game controlled by IR camera input.", link: "/page/irwebgame-project-details.html" },
  { name: "Taka Spectrum Analyzer", cat: "Electronics", img: "/assets/img/progress/week-7/result.jpg", desc: "An audio amplifier and mixer with an ATtiny1614 that draws the sound as a live waveform on an LED matrix display.", link: "/page/week-7-details.html" },
  { name: "PCB with OLED Display", cat: "Electronics", img: "/assets/img/progress/week-5/final-board.jpg", desc: "Custom KiCAD PCB with OLED display, fabricated from scratch.", link: "/page/week-5-details.html" },
  { name: "Handheld NMR Quantum Computer", cat: "Client Work", img: "/assets/img/projects/tealstone/katmai_nmr.png", desc: "Tealstone client project for Katmai Computing: the electronics for version 1 of a handheld educational NMR quantum computer, a multi-board design joining high-speed analog circuits to a single-board computer.", link: "https://teal-stone.com/katmai-computing/", linkLabel: "Case Study" },
  { name: "Hair-Braiding Robot", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project for a Cambridge robotics company: mechanics, embedded control system and firmware for an automatic braiding robot, across three engagements on its prototype and pilot devices.", link: "https://teal-stone.com/crc/", linkLabel: "Case Study" },
  { name: "AI Fitness Sensor", cat: "Client Work", img: "/assets/img/projects/tealstone/fitness_sensor_pcb.png", desc: "A barbell-mounted tracker that counts reps, sets and weight. The board streams sensor data over BLE, fuses an accelerometer, gyroscope, magnetometer and barometer, reads RFID tags and idles at 5 microamps.", link: "https://teal-stone.com/replink/", linkLabel: "Case Study" },
  { name: "PID Tempering Oven", cat: "Client Work", img: "/assets/img/projects/tealstone/tempering_oven.jpg", desc: "Tealstone client project: a kitchen appliance that tempers home-made chocolate, using infrared temperature sensing and PID control to hold the chocolate at the right temperature to crystallize.", link: "https://teal-stone.com/actionable-insights-for-your-business/", linkLabel: "Case Study" },
  { name: "Power Delivery PCB", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: a custom high-current circuit board for a consumer robotics startup, delivering power for robot locomotion.", link: "https://teal-stone.com/transform-your-online-presence-with-our-seo-solutions/", linkLabel: "Case Study" },
  { name: "Music AI System", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: a sound management system for storefronts that schedules AI-sorted Spotify playlists by song qualities, deployed in 50 stores across the United States.", link: "https://teal-stone.com/aria/", linkLabel: "Case Study" },
  { name: "AI Game Plugin", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: a Minecraft server with AI built into player chat and driven by in-game events, plus a web portal for customizing the AI and its prompts.", link: "https://teal-stone.com/20168-2/", linkLabel: "Case Study" },
  { name: "Viba Chat", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: a messaging app with peer-to-peer payments for African countries, with encryption, offline chat, calls, a GraphQL backend, Firebase authentication and Stripe.", link: "https://teal-stone.com/viba/", linkLabel: "Case Study" },
  { name: "Evolve Coaching Portal", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: an educational portal where coaches build programs of modules for students, with custom interface elements, backend services and email tools.", link: "https://teal-stone.com/evolve/", linkLabel: "Case Study" },
  { name: "Automated Outreach", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: software that automates outreach for startups and businesses with a custom AI system; the client quadrupled his outreach numbers.", link: "https://teal-stone.com/drive-more-traffic-your-website-with-our-seo-services/", linkLabel: "Case Study" },
  { name: "Financial Statement Parser", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: a pipeline that extracts the numbers of interest from financial statement tables in documents of over 100 pages, using a fine-tuned language model.", link: "https://teal-stone.com/does-my-website-need-any-blog/", linkLabel: "Case Study" },
  { name: "Shipping Service Website", cat: "Client Work", img: "/assets/img/ventures/tealstone.png", desc: "Tealstone client project: the website for a local business owner's shipping service to Africa.", link: "https://teal-stone.com/how-to-create-an-awesome-software-design/", linkLabel: "Case Study" },
];

export const VENTURES = [
  { name: "RoomSnack", url: "https://roomsnack.io/", img: "/assets/img/ventures/roomsnack.png", role: "Co-founder, with Travis Ziegler", desc: "Custom-branded smart fridges and unattended retail for apartment complexes in the greater Boston area. We create, stock and maintain the machines. Operated by Ziegler And Taka Holdings LLC." },
  { name: "Tealstone Consulting Group", url: "https://teal-stone.com/", img: "/assets/img/ventures/tealstone.png", role: "Hardware engineer, with Travis Ziegler and Ahmed Katary", desc: "Hardware and software product development for clients: PCB design, embedded systems, robotics and server infrastructure." },
  { name: "kicloud", url: "https://preview.kicloud.io/", img: "/assets/img/ventures/kicloud.png", role: "Creator", desc: "An electronics design editor based on KiCad that runs in the browser: open a project, draw the schematic, lay out the board and make the fabrication files. Invite-only free beta with a waitlist. Not affiliated with the KiCad project." },
];

export const RESEARCH = [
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
  work: ["Currently Partner at Spock Consulting and Co-Founder of ApeFit (MIT delta v). Previously HCI researcher at MIT CSAIL and software engineer at Chainbridge Solutions. 🚀", "Wearing many hats: researcher, PCB designer, software engineer, startup founder. Open to new opportunities — reach out!"],
  default: ["That's a great question! My background uniquely bridges FPGA hardware, physical fabrication, HCI research, and web dev. Anything specific you'd like to know? 😄", "Best to reach Ahmad directly at ahmadtak@mit.edu — he'll get back to you personally!"],
};
