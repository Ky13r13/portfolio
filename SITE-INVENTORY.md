# Portfolio inventory

Local review of the current working tree. The [release checklist](PORTFOLIO-CHECKLIST.md) tracks sign-off separately.

**25 pages** including the homepage, 15 project pages, four coursework pages and five interactive demos. The curriculum contains 41 entries, with both semesters of senior design grouped together. The skills map has 60 selectable skills.

[Homepage](#homepage) · [Pages](#pages) · [Curriculum](#curriculum) · [Skills](#skills) · [Media and downloads](#media-and-downloads) · [External destinations](#external-destinations) · [Site files](#site-files)

## Homepage

The [homepage](portfolio-source/index.html) includes a skip link, KB home link, eight section links and a motion toggle. The opening banner shows the name, role, engineering focus, employers and links to experience, projects and contact. The optical background responds to pointer and keyboard input.

| Section | What visitors see |
| --- | --- |
| [About me](portfolio-source/index.html#about) | Portrait, professional background, education, outside interests, expandable running photo, current job and desk robot shortcuts |
| [Projects](portfolio-source/index.html#personal-projects) | IMU gimbal, biomimetic test chamber, Oxiranyl, maze robot, Interactive CAD with headlight ring and hose fitting STLs, fin spar, desk robot, pedal, Lint and foundry |
| [Experience](portfolio-source/index.html#work-projects) | Rate table controller, modular pallet and actuator analysis. Expandable details for two Terran Orbital roles, Tesla, Parker Aerospace and Curious Cardinals |
| [Coursework](portfolio-source/index.html#classes) | SDSU education, ME 314, MATH 543, CS 420 / 496, the full curriculum and [Physics in practice](portfolio-source/index.html#physics-in-practice) |
| [AI & Agent Development](portfolio-source/index.html#ai) | Glass dashboard screenshots, interactive file check, Claude SDK GUI, simulated permission request and repository links |
| [Demos](portfolio-source/index.html#demos) | Blackjack, Pet Simulator, Grading Calculator and Survival RPG |
| [Skills & tools](portfolio-source/index.html#skills) | Four branches, zoom and fit controls, skill ratings where supplied, evidence dialogs and links to coursework |
| [Contact](portfolio-source/index.html#contact) | Email, [résumé PDF](portfolio-source/Kyler_Bock_Resume.pdf), LinkedIn and GitHub, followed by the footer |

## Pages

Each entry links to the page source. Section names and controls describe the available content, including expandable material. Shared headers and return links are omitted from these summaries.

### Projects

- **[Local LLM desk robot](portfolio-source/projects/desk-robot.html)**  A face with four expressions · Turning in place · Motion data over Wi-Fi · Enclosure and local AI
- **[Oxiranyl, 3D Molecular Docking & Thermal Density Visualization](portfolio-source/projects/oxiranyl.html)**  Native Rust desktop app with Vulkan and CUDA · Interactive docking score heatmap · Stick models and thermal density clouds · Docking scores and spatial overlap · Color · local score · Opacity · spatial overlap · Gaussian weighting by nearest atom · GPU and JavaScript volume rendering · Binding free-energy calculator · Windows and macOS build verification
- **[Biomimetic test chamber and materials research](portfolio-source/projects/bio-mim.html)**  Flow loop and chamber assembly · Test procedure · Measuring vessel expansion · Testing the materials · Manufacturing the vessel and chamber · Hollow silicone vessel · Machining the acrylic · Making the tissue model · Pulsatile flow videos · Test results · Vessel expansion · Silicone stiffness · How closely did our gels match mouse brain tissue? · What remains open · Final procedure and report · Design Day · Design Day poster
- **[Two-axis IMU gimbal](portfolio-source/projects/imu-gimbal.html)**  Why I built it · Overview · How I built it · Wiring and ESP32 communication · Using the Arduino as a serial bridge · Power supply and first working build · ESP32 I²C scanner · PID control · Pitch and roll corrections · Solution and final test · Takeaways
- **[Maze-solving robot](portfolio-source/projects/maze-car.html)**  Why I built it · How I built and tested it · Arduino firmware · Serial command dispatch · Ultrasonic ranging · Python search and backtracking · Inside the recursive search · Solution and maze run · Takeaways and challenges
- **[Jeep headlight mount](portfolio-source/projects/jk-jeep-mt.html)**  Why I made a new mount · How I designed the mount · Frequency study · Solution and installation · Takeaways
- **[Washer hose fitting](portfolio-source/projects/washer-hose-fitting.html)**  Replacement fitting, turntable and STL download
- **[Fin spar](portfolio-source/projects/fin-spar.html)**  SolidWorks model and buckling simulation
- **[Gain & distortion pedal](portfolio-source/projects/pedal.html)**  Gain and clipping · Bench debugging · First-iteration outcome
- **[Lint · Dimension-aware language experiment](portfolio-source/projects/lint.html)**  Quantities in C · Deriving force · Fractional dimensions · Rounding and MATH 543
- **[Homemade metal foundry](portfolio-source/projects/old-metal-foundry.html)**  Foundry and cast ingots
- **[Python rate table controller](portfolio-source/projects/rate-table-controller.html)**  The operator’s workflow · Concurrent testing · Motion and temperature · Production results
- **[Modular material pallet](portfolio-source/projects/pallet.html)**  Adjustable clamps · Stacking under load · Clearance sensing
- **[Actuator failure-trend analysis](portfolio-source/projects/actuator-analysis.html)**  Original workflow · Python analysis tool · Results
- **[Claude SDK GUI](portfolio-source/projects/claude-sdk-gui.html)**  Who gets to edit a file? · Claude requests: Edit · Keeping the window responsive · Picking up where I left off · Simulated permission prompt

### Coursework

- **[Coursework and skills](portfolio-source/classes/curriculum-skills.html)**  Search, subject navigation, skill links, course evidence and catalog sources
- **[Mechanical component design](portfolio-source/classes/me314.html)**  Torsion-bar suspension · Aircraft accessory gearbox · Suspension analysis in MATLAB · How much torque does the bar carry? · Checking repeated loads · Suspension results · Gear and shaft calculations
- **[Numerical matrix analysis](portfolio-source/classes/math543.html)**  Course overview · Homework and code · HW 2 · Singular value decomposition · HW 3 · Classical Gram–Schmidt · HW 4 · Modified Gram–Schmidt · HW 5 · Spectra of random matrices · HW 6 · Least squares and conditioning · HW 6.5 · Growth during elimination · HW 7 · Eigenvalue algorithms and sensitivity · Final project · Eigenvalue recovery
- **[CS 420 / 496](portfolio-source/classes/computing.html)**  CS 420 · C++ programming · CS 496 · Python · Blackjack · Pet Simulator · Grading Calculator · Survival RPG

### Interactive demos

- **[Glass](portfolio-source/demos/glass/index.html)**  Activity and Results screenshots · What the harness does · Why the first draft failed · Interactive marker check
- **[Blackjack](portfolio-source/demos/blackjack/index.html)**  Round log · Deal · Hit · Stand
- **[Pet Simulator](portfolio-source/demos/pet-simulator/index.html)**  Pet name · Start · Listen · Feed · Play · New pet
- **[Grading Calculator](portfolio-source/demos/grading-calculator/index.html)**  Grades · Student scores · Assignment number · Student to look up · Calculate grades · Sample schedule · Start time · Class daysMonday and WednesdayTuesday and Thursday · Find classes
- **[Survival RPG](portfolio-source/demos/rpg/index.html)**  The Last Light · Above the Snow Line · Rain on Glass · Decision tree · Your choices · Replay story · Choose another story · Optional local generation with an OpenAI API key

## Curriculum

### Mechanical design

- [ME 190](portfolio-source/classes/curriculum-skills.html#me190) Computer-aided design · Modeled parts and assemblies and documented their dimensions in engineering drawings.
- [ME 200](portfolio-source/classes/curriculum-skills.html#me200) Statics · Drew free-body diagrams and balanced forces and moments to find support reactions.
- [ME 220](portfolio-source/classes/curriculum-skills.html#me220) Dynamics · Analyzed how forces, energy and momentum govern the motion of particles and rigid bodies.
- [ME 304](portfolio-source/classes/curriculum-skills.html#me304) Mechanics of materials · Stress, strain, beam bending and deflection.
- [ME 314](portfolio-source/classes/curriculum-skills.html#me314) Mechanical component design · Sized a torsion-bar suspension in MATLAB and checked gear and shaft stresses for an aircraft accessory drive.
- [ME 490 / ME 490W](portfolio-source/classes/curriculum-skills.html#me490) Senior design · Two semesters · I led a five-person team that designed, machined and tested a transparent flow chamber for silicone aneurysm models. We compared hydrogel stiffness with brain tissue data.

### Materials and manufacturing

- [CHEM 202](portfolio-source/classes/curriculum-skills.html#chem202) Chemistry for engineers · Related atomic structure, chemical bonds and reactions to the behavior of engineering materials.
- [ME 240](portfolio-source/classes/curriculum-skills.html#me240) Introduction to engineering materials · Compared how processing and microstructure influence material strength and ductility.
- [ME 241](portfolio-source/classes/curriculum-skills.html#me241) Materials laboratory · Interpreted test data to compare the mechanical properties of material samples.
- [ME 544](portfolio-source/classes/curriculum-skills.html#me544) Scalable manufacturing of emerging technology · Studied how processes such as thin-film deposition and photolithography scale up production of electronic devices.
- [ME 596](portfolio-source/classes/curriculum-skills.html#me596) Additive manufacturing · Compared additive processes and how build orientation and geometry affect printed parts.
- [ME 696](portfolio-source/classes/curriculum-skills.html#me696) Electrical, magnetic and optical properties of materials · Related material structure to conductivity, magnetic behavior and the absorption of light.

### Thermal and fluid systems

- [ME 350](portfolio-source/classes/curriculum-skills.html#me350) Thermodynamics · Used control volumes to balance energy, heat and work in open and closed systems.
- [ME 360](portfolio-source/classes/curriculum-skills.html#me360) Fluids engineering · Applied conservation of mass and momentum to flow through a control volume.
- [AE 341](portfolio-source/classes/curriculum-skills.html#ae341) Fluid mechanics laboratory · Compared measured jet forces, pressure losses and discharge rates with theoretical predictions.
- [ME 452](portfolio-source/classes/curriculum-skills.html#me452) Principles of heat transfer · Estimated heat flow through solids and across surfaces by conduction, convection and radiation.

### Bioengineering

- [BIOL 336](portfolio-source/classes/curriculum-skills.html#biol336) Principles of human physiology · Studied how human organ systems function and interact.
- [BIOL 436](portfolio-source/classes/curriculum-skills.html#biol436) Human physiology laboratory · Collected physiological measurements and interpreted how the body responds to changes in conditions.
- [ME 582](portfolio-source/classes/curriculum-skills.html#me582) Introduction to nanobiotechnology · Studied how the size and surface properties of nanoscale materials influence their interactions with biological systems.

### Mechatronics

- [ME 230](portfolio-source/classes/curriculum-skills.html#me230) Basics of mechatronics · Analyzed rectifiers, transistor switches and circuit response across a range of frequencies.
- [ME 330](portfolio-source/classes/curriculum-skills.html#me330) Mechatronics laboratory · Used analog-to-digital conversion to sample signals and programmed a microcontroller to drive a DC motor.

### Physics and astronomy

- [PHYS 195](portfolio-source/classes/curriculum-skills.html#phys195) Principles of physics · Mechanics · Applied Newton’s laws and conservation of energy and momentum to moving systems.
- [PHYS 195L](portfolio-source/classes/curriculum-skills.html#phys195l) Mechanics laboratory · Compared motion measurements with predictions from mechanics.
- [PHYS 196](portfolio-source/classes/curriculum-skills.html#phys196) Principles of physics · Electricity and magnetism · Analyzed fields, electric potential, currents and magnetic induction.
- [PHYS 196L](portfolio-source/classes/curriculum-skills.html#phys196l) Electricity and magnetism laboratory · Measured electrical quantities and compared circuit behavior with predictions.
- [PHYS 197](portfolio-source/classes/curriculum-skills.html#phys197) Principles of physics · Waves and modern physics · Studied wave motion, light propagation, thermodynamics and relativity.
- [PHYS 197L](portfolio-source/classes/curriculum-skills.html#phys197l) Waves and optics laboratory · Compared measured wave and optical behavior with physical models.
- [PHYS 350](portfolio-source/classes/curriculum-skills.html#phys350) Classical mechanics · Equations of motion, symmetry and conservation laws.
- [PHYS 354](portfolio-source/classes/curriculum-skills.html#phys354) Modern physics · Modeled how the maximum energy of emitted electrons changes with incident light frequency.
- [PHYS 360](portfolio-source/classes/curriculum-skills.html#phys360) Thermal physics · Temperature, entropy, energy and statistical mechanics.
- [PHYS 406](portfolio-source/classes/curriculum-skills.html#phys406) Optics · Analyzed light propagation through optical systems, including polarization, interference and diffraction.
- [ASTR 303](portfolio-source/classes/curriculum-skills.html#astr303) A walk through the stellar graveyard · Studied how stars evolve into white dwarfs, neutron stars and black holes, and how radiation reveals their properties.

### Mathematics

- [MATH 252](portfolio-source/classes/curriculum-skills.html#math252) Calculus III · Used partial derivatives, multiple integrals and vector fields to describe change in several dimensions.
- [MATH 254](portfolio-source/classes/curriculum-skills.html#math254) Introduction to linear algebra · Solved linear systems and studied bases, linear transformations and eigenvectors.
- [MATH 342A](portfolio-source/classes/curriculum-skills.html#math342a) Methods of applied mathematics I · Applied vector integral theorems, matrix diagonalization and ordinary differential equations to physical models.
- [MATH 342B](portfolio-source/classes/curriculum-skills.html#math342b) Methods of applied mathematics II · Used separation of variables, Fourier series and orthogonal functions to solve differential equations.
- [MATH 543](portfolio-source/classes/curriculum-skills.html#math543) Numerical matrix analysis · Implemented matrix factorizations and tested how rounding and conditioning affect computed results.

### Programming

- [ME 202](portfolio-source/classes/curriculum-skills.html#me202) Computer programming and applications · Translated engineering equations into programs using functions, loops and arrays.
- [CS 420](portfolio-source/classes/curriculum-skills.html#cs420) C++ programming · Organized game logic and grading calculations into reusable classes.
- [CS 496](portfolio-source/classes/curriculum-skills.html#cs496) Python and decision trees · Represented a branching survival story as a binary tree and followed player choices through its nodes.

### California State University, Chico

- [Elective](portfolio-source/classes/curriculum-skills.html#quantum) Quantum circuits · I received a scholarship to take this elective at Chico State. I studied quantum gates, circuit design and qubit measurement.

## Skills

These are the rendered skill dialogs, including self-assessments. The graph remains a permanent work in progress.

### Mechanical

- **SolidWorks & fixture design 5/5**  [Interactive CAD · Headlight ring and hose fitting](portfolio-source/index.html#cad) · [Terran Orbital · Reaction wheel redesign](portfolio-source/index.html#reaction-wheel) · [Terran Orbital · Vibration test fixtures](portfolio-source/index.html#intern-fixtures) · [Tesla · Crane controller housing](portfolio-source/index.html#tesla-crane) · [Jeep headlight mount](portfolio-source/projects/jk-jeep-mt.html) · [Adjustable pallet clamps](portfolio-source/projects/pallet.html#problem) · [Biomimetic test chamber and materials research](portfolio-source/projects/bio-mim.html) · [ME 190](portfolio-source/classes/curriculum-skills.html#me190) · [ME 490 / ME 490W](portfolio-source/classes/curriculum-skills.html#me490)
- **Windchill and ECOs**  [Engineering change orders](portfolio-source/index.html#engineering-changes) · [Reaction wheel drawings](portfolio-source/index.html#reaction-wheel)
- **DFM and DFA**  [Simulator assembly](portfolio-source/index.html#simulator-assembly) · [Pallet welding and assembly](portfolio-source/projects/pallet.html#analysis)
- **GD&T and tolerancing**  [Reaction wheel](portfolio-source/index.html#reaction-wheel) · [Vibration fixtures](portfolio-source/index.html#intern-fixtures) · ASME Y14.5 familiarity
- **Reverse engineering**  [Tesla · Crane controller housing](portfolio-source/index.html#tesla-crane)
- **Prototyping & fit checks 4/5**  [Jeep headlight mount](portfolio-source/projects/jk-jeep-mt.html) · [Biomimetic test chamber and materials research](portfolio-source/projects/bio-mim.html) · [ME 490 / ME 490W](portfolio-source/classes/curriculum-skills.html#me490)
- **Structural analysis & FEA 3/5**  [Loaded pallet stacking](portfolio-source/projects/pallet.html#analysis) · [Mechanical component design](portfolio-source/classes/me314.html) · [ME 304](portfolio-source/classes/curriculum-skills.html#me304)
- **Autodesk Inventor**  [Pallet model transfer to SolidWorks](portfolio-source/projects/pallet.html#analysis)
- **ANSYS structural simulation**  [Pallet stacking analysis](portfolio-source/projects/pallet.html#analysis)
- **ORBIS**  [Terran Orbital · Ongoing reaction wheel analysis](portfolio-source/index.html#reaction-wheel-analysis)
- **Statics & dynamics**  [Terran Orbital · Angular momentum storage](portfolio-source/index.html#reaction-wheel) · [ME 200](portfolio-source/classes/curriculum-skills.html#me200) · [ME 220](portfolio-source/classes/curriculum-skills.html#me220) · [PHYS 195](portfolio-source/classes/curriculum-skills.html#phys195)
- **3D printing**  [Jeep headlight mount](portfolio-source/projects/jk-jeep-mt.html) · [ME 490 / ME 490W](portfolio-source/classes/curriculum-skills.html#me490) · [ME 596](portfolio-source/classes/curriculum-skills.html#me596)
- **Load paths & fatigue analysis**  [Torsion-bar and gearbox design](portfolio-source/classes/me314.html) · [ME 200](portfolio-source/classes/curriculum-skills.html#me200) · [ME 304](portfolio-source/classes/curriculum-skills.html#me304) · [ME 314](portfolio-source/classes/curriculum-skills.html#me314)
- **Fluid mechanics experiments**  [ME 360](portfolio-source/classes/curriculum-skills.html#me360) · [AE 341](portfolio-source/classes/curriculum-skills.html#ae341)
- **Materials selection & testing**  [Terran Orbital · COTS parts for a development unit](portfolio-source/index.html#workflow-materials) · [ME 490 / ME 490W](portfolio-source/classes/curriculum-skills.html#me490) · [CHEM 202](portfolio-source/classes/curriculum-skills.html#chem202) · [ME 240](portfolio-source/classes/curriculum-skills.html#me240) · [ME 241](portfolio-source/classes/curriculum-skills.html#me241) · [ME 582](portfolio-source/classes/curriculum-skills.html#me582)
- **Manufacturing processes**  [ME 240](portfolio-source/classes/curriculum-skills.html#me240) · [ME 544](portfolio-source/classes/curriculum-skills.html#me544) · [ME 596](portfolio-source/classes/curriculum-skills.html#me596)
- **Thermodynamics & heat transfer**  [ME 350](portfolio-source/classes/curriculum-skills.html#me350) · [ME 452](portfolio-source/classes/curriculum-skills.html#me452) · [PHYS 197](portfolio-source/classes/curriculum-skills.html#phys197) · [PHYS 360](portfolio-source/classes/curriculum-skills.html#phys360)
### Electrical

- **Analog circuits & measurement 4/5**  [Gain & distortion pedal](portfolio-source/projects/pedal.html#debug) · [ME 230](portfolio-source/classes/curriculum-skills.html#me230) · [PHYS 196](portfolio-source/classes/curriculum-skills.html#phys196) · [PHYS 196L](portfolio-source/classes/curriculum-skills.html#phys196l)
- **Embedded sensors & motor control 4/5**  [Maze-solving robot](portfolio-source/projects/maze-car.html) · [Two-axis IMU gimbal](portfolio-source/projects/imu-gimbal.html) · [ME 330](portfolio-source/classes/curriculum-skills.html#me330) · [Desk robot · Joystick and servo control](portfolio-source/projects/desk-robot.html#motion)
- **Feedback control & PID tuning 3/5**  [Two-axis IMU gimbal](portfolio-source/projects/imu-gimbal.html)
- **ESP32-CAM**  [ESP32 communication](portfolio-source/projects/imu-gimbal.html#debug) · [Desk robot · OLED expressions](portfolio-source/projects/desk-robot.html#concept)
- **Arduino firmware**  [Maze rover firmware](portfolio-source/projects/maze-car.html#architecture) · [ME 330](portfolio-source/classes/curriculum-skills.html#me330)
- **I²C sensor debugging**  [ESP32 I²C scanner](portfolio-source/projects/imu-gimbal.html#scan-excerpt) · [Desk robot · ICM-20948 identity check](portfolio-source/projects/desk-robot.html#telemetry)
- **Electric & magnetic fields**  [ME 696](portfolio-source/classes/curriculum-skills.html#me696) · [PHYS 196](portfolio-source/classes/curriculum-skills.html#phys196)
- **Frequency response**  [ME 230](portfolio-source/classes/curriculum-skills.html#me230)
- **Electronic materials**  [ME 544](portfolio-source/classes/curriculum-skills.html#me544) · [ME 696](portfolio-source/classes/curriculum-skills.html#me696)
- **Quantum circuits**  [Elective](portfolio-source/classes/curriculum-skills.html#quantum)
### Software

- **Python & test automation 5/5**  [Python replacements for LabVIEW tests](portfolio-source/index.html#test-software) · Linux, NumPy, SciPy, pandas and Matplotlib · [Claude SDK GUI · Python and Tkinter](portfolio-source/projects/claude-sdk-gui.html) · [Production gyroscope and IMU testing](portfolio-source/projects/rate-table-controller.html#outcome) · [Terran Orbital · Manual test code](portfolio-source/index.html#intern-manual-tests) · [Glass · Automated file checks](portfolio-source/demos/glass/index.html#experiment) · [Actuator failure-trend analysis](portfolio-source/projects/actuator-analysis.html) · [MATH 543](portfolio-source/classes/curriculum-skills.html#math543) · [CS 496](portfolio-source/classes/curriculum-skills.html#cs496) · [Desk robot · UDP telemetry receiver](portfolio-source/projects/desk-robot.html#telemetry)
- **Jira**  [Engineering tasks and documentation](portfolio-source/index.html#engineering-workflow)
- **Multithreading**  [Concurrent testing on the rate table](portfolio-source/projects/rate-table-controller.html#threads)
- **Rust desktop development**  [Oxiranyl · Native Windows executable](portfolio-source/projects/oxiranyl.html#desktop)
- **GPU computing**  [Oxiranyl · CUDA and Vulkan](portfolio-source/projects/oxiranyl.html#gpu)
- **Scientific visualization**  [Oxiranyl · Interactive pose heatmap](portfolio-source/projects/oxiranyl.html#heatmap)
- **Shader programming**  [Oxiranyl · WGSL volume rendering](portfolio-source/projects/oxiranyl.html#shaders)
- **C programming**  [Lint · Checked multiplication](portfolio-source/projects/lint.html#prototype)
- **C++ & object-oriented design 4/5**  [CS 420 / 496](portfolio-source/classes/computing.html) · [CS 420](portfolio-source/classes/curriculum-skills.html#cs420)
- **Ignition HMI**  [Tesla · Production event logging](portfolio-source/index.html#tesla-ignition)
- **Data analysis & SQL 3/5**  Python and SQLite query experience · [Tesla · Production event logging with SQL](portfolio-source/index.html#tesla-ignition)
- **Numerical modeling 3/5**  [Numerical matrix analysis](portfolio-source/classes/math543.html) · [Oxiranyl · Gaussian weighting](portfolio-source/projects/oxiranyl.html#weighting) · [ME 314](portfolio-source/classes/curriculum-skills.html#me314) · [AE 341](portfolio-source/classes/curriculum-skills.html#ae341) · [MATH 543](portfolio-source/classes/curriculum-skills.html#math543) · [ME 202](portfolio-source/classes/curriculum-skills.html#me202) · [Lint · Floating-point cancellation](portfolio-source/projects/lint.html#research)
- **MATLAB**  [Torsion-bar analysis and source code](portfolio-source/classes/me314.html#matlab) · [Least squares and conditioning](portfolio-source/classes/math543.html#conditioning) · [ME 314](portfolio-source/classes/curriculum-skills.html#me314) · [AE 341](portfolio-source/classes/curriculum-skills.html#ae341) · [PHYS 354](portfolio-source/classes/curriculum-skills.html#phys354) · [MATH 543](portfolio-source/classes/curriculum-skills.html#math543)
- **Numerical linear algebra**  [MATH 543 · Conditioning, factorization and eigenvalues](portfolio-source/classes/math543.html) · [MATH 254](portfolio-source/classes/curriculum-skills.html#math254) · [MATH 342A](portfolio-source/classes/curriculum-skills.html#math342a) · [MATH 543](portfolio-source/classes/curriculum-skills.html#math543)
- **AI agent integration**  [Terran Orbital · OpenCode team training](portfolio-source/index.html#workflow-opencode) · [Glass · Agent roles and review](portfolio-source/demos/glass/index.html#harness) · [Claude SDK GUI · Tool approval](portfolio-source/projects/claude-sdk-gui.html#permission)
- **Graph traversal**  [Maze rover · Depth-first search](portfolio-source/projects/maze-car.html#search) · [Survival RPG · Interactive decision tree](portfolio-source/demos/rpg/index.html) · [CS 496](portfolio-source/classes/curriculum-skills.html#cs496)
- **Programming fundamentals**  [ME 202](portfolio-source/classes/curriculum-skills.html#me202) · [CS 420](portfolio-source/classes/curriculum-skills.html#cs420) · [CS 496](portfolio-source/classes/curriculum-skills.html#cs496)
- **Vector calculus**  [MATH 252](portfolio-source/classes/curriculum-skills.html#math252) · [MATH 342A](portfolio-source/classes/curriculum-skills.html#math342a)
- **Differential equations**  [PHYS 350](portfolio-source/classes/curriculum-skills.html#phys350) · [MATH 342A](portfolio-source/classes/curriculum-skills.html#math342a) · [MATH 342B](portfolio-source/classes/curriculum-skills.html#math342b)
- **Fourier analysis**  [PHYS 406](portfolio-source/classes/curriculum-skills.html#phys406) · [MATH 342B](portfolio-source/classes/curriculum-skills.html#math342b)
### Optics & test

- **Optical alignment 4/5**  [Terran Orbital · Laser focuser and star tracker qualification](portfolio-source/index.html#star-tracker-focus)
- **Zemax OpticStudio**  [Optical design and ray tracing](portfolio-source/index.html#optical-design)
- **Environmental qualification 4/5**  [Terran Orbital · IMU thermal-vacuum qualification](portfolio-source/index.html#imu-tvac)
- **Instrumentation & data acquisition 4/5**  [Motion and thermal control over TCP/IP](portfolio-source/projects/rate-table-controller.html#interface) · [Laser clearance sensing and PLC integration](portfolio-source/projects/pallet.html#integration) · [Terran Orbital · TVAC telemetry and automated backups](portfolio-source/index.html#imu-tvac) · [AE 341](portfolio-source/classes/curriculum-skills.html#ae341) · [ME 330](portfolio-source/classes/curriculum-skills.html#me330)
- **FFT vibration analysis**  [Terran Orbital · IMU production test fixture](portfolio-source/index.html#imu-fixture)
- **Shear plate interferometry**  [Terran Orbital · Laser focuser and star tracker qualification](portfolio-source/index.html#star-tracker-focus)
- **Photoelectric modeling**  [PHYS 354](portfolio-source/classes/curriculum-skills.html#phys354)
- **Classical mechanics modeling**  [ME 220](portfolio-source/classes/curriculum-skills.html#me220) · [PHYS 195](portfolio-source/classes/curriculum-skills.html#phys195) · [PHYS 195L](portfolio-source/classes/curriculum-skills.html#phys195l) · [PHYS 350](portfolio-source/classes/curriculum-skills.html#phys350)
- **Geometric & wave optics**  [PHYS 197](portfolio-source/classes/curriculum-skills.html#phys197) · [PHYS 197L](portfolio-source/classes/curriculum-skills.html#phys197l) · [PHYS 406](portfolio-source/classes/curriculum-skills.html#phys406)
- **Experimental methods**  [ME 490 / ME 490W](portfolio-source/classes/curriculum-skills.html#me490) · [ME 241](portfolio-source/classes/curriculum-skills.html#me241) · [AE 341](portfolio-source/classes/curriculum-skills.html#ae341) · [BIOL 436](portfolio-source/classes/curriculum-skills.html#biol436) · [PHYS 195L](portfolio-source/classes/curriculum-skills.html#phys195l) · [PHYS 196L](portfolio-source/classes/curriculum-skills.html#phys196l) · [PHYS 197L](portfolio-source/classes/curriculum-skills.html#phys197l)
- **Physiology & biomaterials**  [BIOL 336](portfolio-source/classes/curriculum-skills.html#biol336) · [BIOL 436](portfolio-source/classes/curriculum-skills.html#biol436) · [ME 582](portfolio-source/classes/curriculum-skills.html#me582)
- **Technical communication**  [ME 490 / ME 490W](portfolio-source/classes/curriculum-skills.html#me490)
- **Light & matter**  [ME 696](portfolio-source/classes/curriculum-skills.html#me696) · [PHYS 354](portfolio-source/classes/curriculum-skills.html#phys354) · [ASTR 303](portfolio-source/classes/curriculum-skills.html#astr303)

## Media and downloads

All local media and downloads, including posters, alternate formats, skill previews and program files. A shared file appears under every page that references it.

### Kyler Bock · Mechanical Engineer

- [portrait.webp](portfolio-source/assets/showcase/portrait.webp)
- [IMG_6881.jpg](portfolio-source/images/IMG_6881.jpg)  Portrait of Kyler Bock
- [running.webp](portfolio-source/assets/showcase/running.webp)  Kyler running
- [thermal-leaders.webp](portfolio-source/assets/oxiranyl/thermal-leaders.webp)  A pink molecular pose extends beyond the cyan cloud formed by the six run leaders.
- [finished-chamber.webp](portfolio-source/assets/bio-mim/finished-chamber.webp)  Finished acrylic test chamber connected to a peristaltic pump
- [build-final-working.webp](portfolio-source/assets/imu-gimbal/build-final-working.webp)  Gimbal video poster
- [gimbal.webp](portfolio-source/assets/showcase/gimbal.webp)
- [gimbal.mp4](portfolio-source/assets/showcase/gimbal.mp4)
- [maze.webp](portfolio-source/assets/showcase/maze.webp)  Overhead view of the maze and small rover
- [headlight-ring-r6.stl](portfolio-source/assets/showcase/headlight-ring-r6.stl)  Interactive Jeep ring, revision 6
- [washer-hose-fitting.stl](portfolio-source/assets/showcase/washer-hose-fitting.stl)  Interactive hose fitting
- [washer-fitting.webp](portfolio-source/assets/visuals/washer-fitting.webp)  Render of the washer hose fitting
- [jeep-cad.webp](portfolio-source/assets/showcase/jeep-cad.webp)  FEA stress plot of the headlight ring
- [fin-spar.webp](portfolio-source/assets/showcase/fin-spar.webp)  Finite element results for the fin spar
- [Pedal card and analog circuits skill preview](portfolio-source/assets/pedal/breadboard.jpg)
- [activity.png](portfolio-source/demos/glass/activity.png)  Glass dashboard preview
- [desk-eyes.svg](portfolio-source/assets/visuals/desk-eyes.svg)  OLED eye designs in reading order, neutral, happy, dizzy and angry
- [foundry-cover.webp](portfolio-source/assets/old-metal-foundry/foundry-cover.webp)
- [rate-table.webp](portfolio-source/assets/visuals/rate-table.webp)
- [pallet-concept.webp](portfolio-source/assets/visuals/pallet-concept.webp)
- [actuator-workflow.webp](portfolio-source/assets/visuals/actuator-workflow.webp)
- [gearbox-layout.webp](portfolio-source/assets/visuals/gearbox-layout.webp)
- [math-conditioning.webp](portfolio-source/assets/showcase/math-conditioning.webp)
- [jeep-headlight-opening.webp](portfolio-source/assets/showcase/jeep-headlight-opening.webp)
- [torsion-assembly.webp](portfolio-source/assets/visuals/torsion-assembly.webp)
- [build-ultrasonic.webp](portfolio-source/assets/maze-car/build-ultrasonic.webp)
- [build-soldering.webp](portfolio-source/assets/imu-gimbal/build-soldering.webp)

### Local LLM desk robot

- [desk-eyes.svg](portfolio-source/assets/visuals/desk-eyes.svg)  OLED eye designs in reading order, neutral, happy, dizzy and angry

### Oxiranyl, 3D Molecular Docking & Thermal Density Visualization

- [thermal-leaders.webp](portfolio-source/assets/oxiranyl/thermal-leaders.webp)  A pink ligand extends beyond a cyan cloud in a gray protein cutaway. The grid highlights run 1, rank 2.
- [thermal-sticks.webp](portfolio-source/assets/oxiranyl/thermal-sticks.webp)  Colored stick models cross one another in the ABL kinase pocket.
- [thermal-all.webp](portfolio-source/assets/oxiranyl/thermal-all.webp)  A cyan rank-one ligand sits inside the multicolored density cloud for all six runs.
- [sticks.mp4](portfolio-source/assets/oxiranyl/sticks.mp4)
- [sticks.webp](portfolio-source/assets/oxiranyl/sticks.webp)
- [cloud.mp4](portfolio-source/assets/oxiranyl/cloud.mp4)
- [cloud.webp](portfolio-source/assets/oxiranyl/cloud.webp)

### Biomimetic test chamber and materials research

- [finished-chamber.webp](portfolio-source/assets/bio-mim/finished-chamber.webp)  Finished clear acrylic chamber with a horizontal silicone vessel connected to a peristaltic pump
- [drawingidea.png](portfolio-source/assets/bio-mim/drawingidea.png)  Pump circulating fluid through a silicone aneurysm surrounded by hydrogel in a transparent chamber
- [procedure.pdf](portfolio-source/assets/bio-mim/final/procedure.pdf)
- [vessel-detail.webp](portfolio-source/assets/bio-mim/vessel-detail.webp)  Red vessel model seen through the clear chamber wall
- [gel.webp](portfolio-source/assets/bio-mim/final/gel.webp)  A translucent polygonal hydrogel sample held in a hand
- [cores.webp](portfolio-source/assets/bio-mim/final/cores.webp)  Printed PVA cores with different vessel geometries
- [coating.webp](portfolio-source/assets/bio-mim/final/coating.webp)  A vessel core suspended over a cup of silicone
- [vessel.webp](portfolio-source/assets/bio-mim/final/vessel.webp)  Translucent hollow vessel mounted between fittings in the acrylic chamber
- [panels.webp](portfolio-source/assets/bio-mim/final/panels.webp)  Cut acrylic chamber panels laid out before bonding
- [chamber-2130.webp](portfolio-source/assets/bio-mim/chamber-2130.webp)
- [chamber-2130.mp4](portfolio-source/assets/bio-mim/chamber-2130.mp4)
- [chamber-2133.webp](portfolio-source/assets/bio-mim/chamber-2133.webp)
- [chamber-2133.mp4](portfolio-source/assets/bio-mim/chamber-2133.mp4)
- [chamber-2142.webp](portfolio-source/assets/bio-mim/chamber-2142.webp)
- [chamber-2142.mp4](portfolio-source/assets/bio-mim/chamber-2142.mp4)
- [silicone-stiffness.png](portfolio-source/assets/bio-mim/final/silicone-stiffness.png)  Young’s modulus in kPa for EcoFlex (18), SortaClear 12A (189), 18A (233), 37A (515) and 40A (516), compared with artery values of 500 and 1,000.
- [hydrogel-stiffness.png](portfolio-source/assets/bio-mim/final/hydrogel-stiffness.png)  Agarose 0.4, 0.5 and 0.6 measured approximately 3.3, 6.7 and 9.3 kPa. Mouse brain reference values ranged from 4.4 to 9.2 kPa.
- [procedure-preview.png](portfolio-source/assets/bio-mim/final/procedure-preview.png)
- [report.pdf](portfolio-source/assets/bio-mim/final/report.pdf)
- [report-preview.png](portfolio-source/assets/bio-mim/final/report-preview.png)
- [design-day-setup.webp](portfolio-source/assets/bio-mim/design-day-setup.webp)  Test chamber, pump, tubing and poster on the outdoor display table
- [design-day-team.webp](portfolio-source/assets/bio-mim/design-day-team.webp)  Project team standing behind the chamber and poster
- [design-day-kyler.webp](portfolio-source/assets/bio-mim/design-day-kyler.webp)  Kyler Bock beside the project poster
- [Design Day Poster.pdf](portfolio-source/assets/bio-mim/Design%20Day%20Poster.pdf)
- [design-day-poster.webp](portfolio-source/assets/bio-mim/design-day-poster.webp)  Full SDSU Design Day poster for the Biomimetic Cerebral Aneurysm Flow System. Open the PDF to zoom in.

### Two-axis IMU gimbal

- [build-soldering.webp](portfolio-source/assets/imu-gimbal/build-soldering.webp)  Soldering iron, solder, and wire on the gimbal workbench
- [build-firmware-upload.webp](portfolio-source/assets/imu-gimbal/build-firmware-upload.webp)
- [build-firmware-upload.mp4](portfolio-source/assets/imu-gimbal/build-firmware-upload.mp4)
- [build-first-pid.webp](portfolio-source/assets/imu-gimbal/build-first-pid.webp)
- [build-first-pid.mp4](portfolio-source/assets/imu-gimbal/build-first-pid.mp4)
- [build-almost-working.webp](portfolio-source/assets/imu-gimbal/build-almost-working.webp)
- [build-almost-working.mp4](portfolio-source/assets/imu-gimbal/build-almost-working.mp4)
- [build-final-working.webp](portfolio-source/assets/imu-gimbal/build-final-working.webp)
- [build-final-working.mp4](portfolio-source/assets/imu-gimbal/build-final-working.mp4)
- [gimbal-wiring.webp](portfolio-source/assets/visuals/gimbal-wiring.webp)  Electrical diagram from the gimbal project
- [gimbal.webp](portfolio-source/assets/showcase/gimbal.webp)  Gimbal electronics and servo wiring on the bench
- [arduinotest.ino](portfolio-source/assets/imu-gimbal/arduinotest.ino)
- [PID_Controller.ino](portfolio-source/assets/imu-gimbal/PID_Controller.ino)

### Maze-solving robot

- [maze.webp](portfolio-source/assets/showcase/maze.webp)
- [Car.mp4](portfolio-source/assets/maze-car/Car.mp4)
- [build-ultrasonic.webp](portfolio-source/assets/maze-car/build-ultrasonic.webp)  Ultrasonic modules wired to an Uno-compatible controller on the workbench
- [build-assembly.webp](portfolio-source/assets/maze-car/build-assembly.webp)  Rover chassis with yellow wheels, jumper wires, a motor driver, and a front ultrasonic sensor
- [build-testing.webp](portfolio-source/assets/maze-car/build-testing.webp)  Laptop and rover beside a temporary maze made from foam and cardboard
- [car arduino](portfolio-source/assets/maze-car/car_code/car%20arduino)
- [python ctrl code](portfolio-source/assets/maze-car/car_code/python%20ctrl%20code)

### Jeep headlight mount

- [jeep-headlight-opening.webp](portfolio-source/assets/showcase/jeep-headlight-opening.webp)  Empty Jeep Wrangler JK headlight opening with the wiring connector exposed
- [headlight-ring.webp](portfolio-source/assets/visuals/headlight-ring.webp)
- [headlight-ring.mp4](portfolio-source/assets/visuals/headlight-ring.mp4)
- [jeep-solidworks.webp](portfolio-source/assets/showcase/jeep-solidworks.webp)  SolidWorks model of replacement headlight ring
- [jeep-cad.webp](portfolio-source/assets/showcase/jeep-cad.webp)  SolidWorks simulation result for the headlight ring
- [jeep-build.webp](portfolio-source/assets/showcase/jeep-build.webp)  Printed ring fitted onto the headlight
- [jeep-installed.webp](portfolio-source/assets/showcase/jeep-installed.webp)  Wrangler headlight after installation
- [jeep-front-installed.webp](portfolio-source/assets/showcase/jeep-front-installed.webp)  Front of the Jeep Wrangler JK with both headlights installed

### Washer hose fitting

- [washer-fitting.webp](portfolio-source/assets/visuals/washer-fitting.webp)
- [washer-fitting.mp4](portfolio-source/assets/visuals/washer-fitting.mp4)
- [washer-hose-fitting.stl](portfolio-source/assets/showcase/washer-hose-fitting.stl)

### Fin spar

- [fin-spar-cad.webp](portfolio-source/assets/showcase/fin-spar-cad.webp)  CAD model of the fin support
- [fin-spar.webp](portfolio-source/assets/showcase/fin-spar.webp)  Colored deformation plot on the fin support

### Gain & distortion pedal

- [Proposed LM324 schematic](portfolio-source/assets/pedal/lm324-pedal.svg)  Negative feedback from pin 1 to pin 2, pending breadboard verification.
- [pedal-clipping.webp](portfolio-source/assets/visuals/pedal-clipping.webp)  Illustrated sinusoidal input and a clipped output
- [Breadboard prototype](portfolio-source/assets/pedal/breadboard.jpg)  Full-resolution photo from bench debugging

### Homemade metal foundry

- [foundry-interior.webp](portfolio-source/assets/old-metal-foundry/foundry-interior.webp)  Overhead view of the foundry’s round, lined chamber
- [foundry-exterior.webp](portfolio-source/assets/old-metal-foundry/foundry-exterior.webp)  Black metal foundry shell with a round opening near the base
- [cast-ingots.webp](portfolio-source/assets/old-metal-foundry/cast-ingots.webp)  Two small, silver-colored pieces of cast metal held in a palm

### Python rate table controller

- [rate-table.webp](portfolio-source/assets/visuals/rate-table.webp)  Illustration of a sensor rotating on a table beside a schematic telemetry trace

### Modular material pallet

- [pallet-concept.webp](portfolio-source/assets/visuals/pallet-concept.webp)  Concept illustration of an adjustable pallet with side clamps and a clearance sensor

### Actuator failure-trend analysis

- [actuator-workflow.webp](portfolio-source/assets/visuals/actuator-workflow.webp)  Workflow from workbook sheets through a Python parser to a trend chart

### Coursework and skills

- [quantum-circuit.webp](portfolio-source/assets/showcase/quantum-circuit.webp)

### Mechanical component design

- [ME_314_SPRING_2025_INDIVIDUAL_REPORT.pdf](portfolio-source/assets/me-314/ME%20-%20314%20-%20Mechanical%20Component%20Design/ME%20314%20-%20Torsion%20Bar%20Individual%20Design/ME_314_SPRING_2025_INDIVIDUAL_REPORT.pdf)
- [suspension.webp](portfolio-source/assets/me-314/previews/suspension.webp)  Suspension assembly and lever arm travel on page 3
- [ME 314 GEARBOX FINAL DESIGN REPORT .pdf](portfolio-source/assets/me-314/ME%20-%20314%20-%20Mechanical%20Component%20Design/ME%20314%20-%20Gearbox%20Group%20Design/ME%20314%20GEARBOX%20FINAL%20DESIGN%20REPORT%20.pdf)
- [gearbox.webp](portfolio-source/assets/me-314/previews/gearbox.webp)  Gearbox design requirements on page 6
- [MAIN.m](portfolio-source/assets/me-314/ME%20-%20314%20-%20Mechanical%20Component%20Design/ME%20314%20-%20Torsion%20Bar%20Individual%20Design/matlab%20analysis/MAIN.m)
- [Material.m](portfolio-source/assets/me-314/ME%20-%20314%20-%20Mechanical%20Component%20Design/ME%20314%20-%20Torsion%20Bar%20Individual%20Design/matlab%20analysis/Material.m)
- [torsion.webp](portfolio-source/assets/me-314/previews/torsion.webp)
- [fatigue.webp](portfolio-source/assets/me-314/previews/fatigue.webp)
- [torsion-assembly.webp](portfolio-source/assets/visuals/torsion-assembly.webp)  Dimensioned torsion bar and torsion bar assembly drawing
- [gearbox-layout.webp](portfolio-source/assets/visuals/gearbox-layout.webp)  Isometric accessory gearbox and gear-center layout
- [layout.webp](portfolio-source/assets/me-314/previews/layout.webp)
- [Accessory Shaft Fatigue Calculations .pdf](portfolio-source/assets/me-314/ME%20-%20314%20-%20Mechanical%20Component%20Design/ME%20314%20-%20Gearbox%20Group%20Design/Accessory%20Shaft%20Fatigue%20Calculations%20.pdf)
- [shaft.webp](portfolio-source/assets/me-314/previews/shaft.webp)

### Numerical matrix analysis

- [Math543_HW2_Complete_KylerBock.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW2/Math543_HW2_Complete_KylerBock.pdf)
- [HW 2.py](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW2/HW%202.py)
- [svd.png](portfolio-source/assets/math-543/plots/svd.png)  Blue unit circle mapped onto a red horizontal segment between −2 and 2.
- [M543_Hw3.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW3/M543_Hw3.pdf)
- [HW3-GS-Process.py](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW3/HW3-GS-Process.py)
- [angles.svg](portfolio-source/assets/math-543/plots/angles.svg)  Column pairs 1–2, 1–3 and 2–3 start at 24.2°, 36.5° and 23.9°. All three angles in Q round to 90°.
- [M543_Hw_4.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW4/M543_Hw_4.pdf)
- [HW4.py](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW4/HW4.py)
- [Diagonal Elements of R for CGS and MGS Experiment 2.png](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW4/Diagonal%20Elements%20of%20R%20for%20CGS%20and%20MGS%20Experiment%202.png)
- [M543_Hw5.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW5/M543_Hw5.pdf)
- [hw5.m](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW5/hw5.m)
- [HW5.py](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW5/HW5.py)
- [fig2.png](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW5/fig2.png)  Box plots showing spectral radii near 1 and matrix 2-norms approaching 2 as sample matrix size grows
- [hw6complete.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW6/hw6complete.pdf)
- [hw6.m](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW6/hw6.m)
- [math-conditioning.webp](portfolio-source/assets/showcase/math-conditioning.webp)  Matrix condition number plotted versus polynomial degree
- [hw_6_5.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW6.5/hw_6_5.pdf)
- [homework6_5_FIXED.m](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW6.5/homework6_5_FIXED.m)
- [growth.png](portfolio-source/assets/math-543/plots/growth.png)  Logarithmic scatter plot of growth factor versus matrix size with a dashed square-root reference line.
- [hw_7-2.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW7/hw_7-2.pdf)
- [hw7.m](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW7/hw7.m)
- [hw7last.jpg](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/HW7/hw7last.jpg)  Complex plane with original and perturbed eigenvalues and dashed Bauer–Fike disks
- [M543_Final.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/FinalExam/M543_Final.pdf)
- [final.m](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/FinalExam/final.m)
- [Math Final Code.pdf](portfolio-source/assets/math-543/MATH%20-%20543%20-%20Numerical%20Matrix%20analysis/FinalExam/Math%20Final%20Code.pdf)

### Glass

- [activity.png](portfolio-source/demos/glass/activity.png)  Dashboard communication map
- [results.png](portfolio-source/demos/glass/results.png)  Two rounds of review

## External destinations

### Kyler Bock · Mechanical Engineer

- [Claude SDK GUI on GitHub](https://github.com/Ky13r13/claude-sdk-gui)
- [Glass on GitHub](https://github.com/Ky13r13/glass-agents)
- [Source on GitHub](https://github.com/Ky13r13/cs496-rpg)
- [LinkedIn](https://www.linkedin.com/in/kyler-b-2bb276214/)
- [GitHub profile](https://github.com/Ky13r13)

### Oxiranyl, 3D Molecular Docking & Thermal Density Visualization

- [View Merged Pull Request ↗](https://github.com/Snifim/oxiranyl/pull/2)
- [Oxiranyl](https://github.com/Snifim/oxiranyl)
- [native desktop version](https://github.com/Snifim/oxiranyl/commit/2fa6acdb83c095f49a213939e15494e35add1881)
- [Windows build](https://github.com/Snifim/oxiranyl/blob/2fa6acdb83c095f49a213939e15494e35add1881/docs/native.md)
- [pull request #2](https://github.com/Snifim/oxiranyl/pull/2)
- [my changes as Ky13r13](https://github.com/Snifim/oxiranyl/pull/2/files)
- [Windows release build](https://github.com/Ky13r13/oxiranyl/actions/runs/49712771265/job/153137050754)
- [macOS packaging job](https://github.com/Ky13r13/oxiranyl/actions/runs/49712987867/job/153137779674)
- [Apple Silicon launch check](https://github.com/Ky13r13/oxiranyl/actions/runs/49714039698/job/153141282623)
- [Snifim added numerical checks and a capture tool](https://github.com/Snifim/oxiranyl/commit/b3c5759823df596498d4f7436b57e49ec260a8be)
- [render check](https://github.com/Ky13r13/oxiranyl/actions/runs/49714414123/job/153142549186)

### Coursework and skills

- [SDSU catalog](https://catalog.sdsu.edu/search_advanced.php?catoid=12)
- [Mechanical engineering handbook](https://mechanical.sdsu.edu/programs/undergraduate/2025-2026-undergrad-handbook.docx.pdf)
- [Mathematics courses](https://math.sdsu.edu/courses/courses_math)
- [Physics programs](https://physics.sdsu.edu/bachelors-programs/)
- [Bioengineering courses](https://mechanical.sdsu.edu/programs/graduate/master-of-science-bioengineering-degree)

### CS 420 / 496

- [Source on GitHub](https://github.com/Ky13r13/cs496-rpg)

### Claude SDK GUI

- [View the project on GitHub ↗](https://github.com/Ky13r13/claude-sdk-gui)
- [Permission callback in ui.py ↗](https://github.com/Ky13r13/claude-sdk-gui/blob/main/ui.py#L317-L334)
- [Tool permissions in sdk.py ↗](https://github.com/Ky13r13/claude-sdk-gui/blob/main/sdk.py#L29-L50)

### Glass

- [View on GitHub](https://github.com/Ky13r13/glass-agents)
- [Offline Glass demo](https://github.com/Ky13r13/glass-agents/blob/main/docs/QUICKSTART.md)

### Survival RPG

- [Source on GitHub](https://github.com/Ky13r13/cs496-rpg)
- [Portfolio repository](https://github.com/Ky13r13/portfolio)
- [open the local demo](http://127.0.0.1:4173/demos/rpg/index.html)

The contact link opens a draft to kyler.bock26@gmail.com. Only optional RPG generation uses the local ready and story endpoints. The shared stylesheet requests Inter Tight and JetBrains Mono from Google Fonts. External destinations were inventoried without verifying remote availability.

## Site files

The public directory contains 192 files. In addition to 25 pages and 122 distinct media and download files, the following scripts, styles and hosting files support the site.

- [.nojekyll](portfolio-source/.nojekyll)
- [assets/coursework.js](portfolio-source/assets/coursework.js)
- [assets/curriculum.js](portfolio-source/assets/curriculum.js)
- [assets/feature.css](portfolio-source/assets/feature.css)
- [assets/liquid/motion.js](portfolio-source/assets/liquid/motion.js)
- [assets/liquid/surface.css](portfolio-source/assets/liquid/surface.css)
- [assets/permission-demo.js](portfolio-source/assets/permission-demo.js)
- [assets/portfolio.css](portfolio-source/assets/portfolio.css)
- [assets/cad.js](portfolio-source/assets/cad.js)
- [assets/cad-viewer.js](portfolio-source/assets/cad-viewer.js)  Self-hosted Three.js viewer built from tools/cad
- [assets/portfolio.js](portfolio-source/assets/portfolio.js)
- [assets/skills.css](portfolio-source/assets/skills.css)
- [assets/skills.js](portfolio-source/assets/skills.js)
- [demos/blackjack/blackjack.js](portfolio-source/demos/blackjack/blackjack.js)
- [demos/blackjack/engine.js](portfolio-source/demos/blackjack/engine.js)
- [demos/demo.css](portfolio-source/demos/demo.css)
- [demos/glass/demo.js](portfolio-source/demos/glass/demo.js)
- [demos/glass/glass.css](portfolio-source/demos/glass/glass.css)
- [demos/grading-calculator/engine.js](portfolio-source/demos/grading-calculator/engine.js)
- [demos/grading-calculator/grading-calculator.js](portfolio-source/demos/grading-calculator/grading-calculator.js)
- [demos/pet-simulator/engine.js](portfolio-source/demos/pet-simulator/engine.js)
- [demos/pet-simulator/pet-simulator.js](portfolio-source/demos/pet-simulator/pet-simulator.js)
- [demos/rpg/rpg.css](portfolio-source/demos/rpg/rpg.css)
- [demos/rpg/rpg.js](portfolio-source/demos/rpg/rpg.js)
- [demos/rpg/stories.js](portfolio-source/demos/rpg/stories.js)
- [demos/rpg/tree.js](portfolio-source/demos/rpg/tree.js)
- [glass/gpu.js](portfolio-source/glass/gpu.js)
- [glass/index.js](portfolio-source/glass/index.js)
- [glass/magnet.js](portfolio-source/glass/magnet.js)
- [glass/options.js](portfolio-source/glass/options.js)
- [glass/shaders/electric-field.js](portfolio-source/glass/shaders/electric-field.js)
- [glass/shaders/magnetic-glass.js](portfolio-source/glass/shaders/magnetic-glass.js)
- [glass/shaders/material.js](portfolio-source/glass/shaders/material.js)
- [glass/shaders/optics.js](portfolio-source/glass/shaders/optics.js)
- [glass/shaders/spectrum.js](portfolio-source/glass/shaders/spectrum.js)
- [glass/shaders/studio.js](portfolio-source/glass/shaders/studio.js)
- [glass/shaders/surface.js](portfolio-source/glass/shaders/surface.js)
- [glass/shaders/water.js](portfolio-source/glass/shaders/water.js)
- [styles/bio-mim.css](portfolio-source/styles/bio-mim.css)
- [styles/claude-sdk-gui.css](portfolio-source/styles/claude-sdk-gui.css)
- [styles/curriculum.css](portfolio-source/styles/curriculum.css)
- [styles/me314.css](portfolio-source/styles/me314.css)
- [styles/oxiranyl.css](portfolio-source/styles/oxiranyl.css)
- [styles/project-detail.css](portfolio-source/styles/project-detail.css)
- [styles/site-theme.css](portfolio-source/styles/site-theme.css)
