// Shared by the curriculum and the homepage. Each course lists its skills once.
const coursework = (() => {
  const disciplines = {
    mechanical: {
      cad: 'SolidWorks & fixture design',
      prototyping: 'Prototyping & fit checks',
      structures: 'Structural analysis & FEA',
      printing: '3D printing',
      loads: 'Load paths & fatigue analysis',
      fluids: 'Fluid mechanics experiments',
      materials: 'Materials selection & testing',
      manufacturing: 'Manufacturing processes',
      thermal: 'Thermodynamics & heat transfer',
      dynamics: 'Statics & dynamics'
    },
    electrical: {
      circuits: 'Analog circuits & measurement',
      embedded: 'Embedded sensors & motor control',
      firmware: 'Arduino firmware',
      fields: 'Electric & magnetic fields',
      response: 'Frequency response',
      electronic: 'Electronic materials',
      quantum: 'Quantum circuits'
    },
    software: {
      python: 'Python & test automation',
      cpp: 'C++ & object-oriented design',
      programming: 'Programming fundamentals',
      modeling: 'Numerical modeling',
      matlab: 'MATLAB',
      algebra: 'Numerical linear algebra',
      traversal: 'Graph traversal',
      calculus: 'Vector calculus',
      equations: 'Differential equations',
      fourier: 'Fourier analysis'
    },
    optics: {
      instruments: 'Instrumentation & data acquisition',
      mechanics: 'Classical mechanics modeling',
      photoelectric: 'Photoelectric modeling',
      optics: 'Geometric & wave optics',
      measurement: 'Experimental methods',
      bio: 'Physiology & biomaterials',
      communication: 'Technical communication',
      radiation: 'Light & matter'
    }
  };

  const groups = [
    ['mechanical', 'Mechanical design', [
      ['ME 190', 'Computer-aided design', 'Modeled parts and assemblies and documented their dimensions in engineering drawings.', 'cad'],
      ['ME 200', 'Statics', 'Drew free-body diagrams and balanced forces and moments to find support reactions.', 'dynamics loads'],
      ['ME 220', 'Dynamics', 'Analyzed how forces, energy and momentum govern the motion of particles and rigid bodies.', 'dynamics mechanics'],
      ['ME 304', 'Mechanics of materials', 'Stress, strain, beam bending and deflection.', 'structures loads'],
      ['ME 314', 'Mechanical component design', 'Sized a torsion-bar suspension in MATLAB and checked gear and shaft stresses for an aircraft accessory drive.', 'loads matlab modeling', 'me314.html', 'Design reports and MATLAB'],
      ['ME 490 / ME 490W', 'Senior design · Two semesters', 'I led a five-person team that designed, machined and tested a transparent flow chamber for silicone aneurysm models. We compared hydrogel stiffness with brain tissue data.', 'cad prototyping printing materials measurement communication', '../projects/bio-mim.html', 'Chamber, test data and report']
    ]],
    ['materials', 'Materials and manufacturing', [
      ['CHEM 202', 'Chemistry for engineers', 'Related atomic structure, chemical bonds and reactions to the behavior of engineering materials.', 'materials'],
      ['ME 240', 'Introduction to engineering materials', 'Compared how processing and microstructure influence material strength and ductility.', 'materials manufacturing'],
      ['ME 241', 'Materials laboratory', 'Interpreted test data to compare the mechanical properties of material samples.', 'materials measurement'],
      ['ME 544', 'Scalable manufacturing of emerging technology', 'Studied how processes such as thin-film deposition and photolithography scale up production of electronic devices.', 'manufacturing electronic'],
      ['ME 596', 'Additive manufacturing', 'Compared additive processes and how build orientation and geometry affect printed parts.', 'printing manufacturing'],
      ['ME 696', 'Electrical, magnetic and optical properties of materials', 'Related material structure to conductivity, magnetic behavior and the absorption of light.', 'electronic fields radiation']
    ]],
    ['systems', 'Thermal and fluid systems', [
      ['ME 350', 'Thermodynamics', 'Used control volumes to balance energy, heat and work in open and closed systems.', 'thermal', 'engineering-foundations.html#thermo', 'Energy balances'],
      ['ME 360', 'Fluids engineering', 'Applied conservation of mass and momentum to flow through a control volume.', 'fluids', 'engineering-foundations.html#fluid', 'Fluid mechanics notes'],
      ['AE 341', 'Fluid mechanics laboratory', 'Compared measured jet forces, pressure losses and discharge rates with theoretical predictions.', 'fluids instruments measurement matlab modeling', 'ae341.html', 'Lab reports'],
      ['ME 452', 'Principles of heat transfer', 'Estimated heat flow through solids and across surfaces by conduction, convection and radiation.', 'thermal']
    ]],
    ['bioengineering', 'Bioengineering', [
      ['BIOL 336', 'Principles of human physiology', 'Studied organ systems and reviewed the design of a clinical study on cystic fibrosis complications.', 'bio communication', 'engineering-foundations.html#writing', 'Literature review'],
      ['BIOL 436', 'Human physiology laboratory', 'Collected physiological measurements and interpreted how the body responds to changes in conditions.', 'bio measurement'],
      ['ME 582', 'Introduction to nanobiotechnology', 'Studied how the size and surface properties of nanoscale materials influence their interactions with biological systems.', 'bio materials']
    ]],
    ['electronics', 'Mechatronics', [
      ['ME 230', 'Basics of mechatronics', 'Analyzed rectifiers, transistor switches and circuit response across a range of frequencies.', 'circuits response', 'mechatronics.html#response', 'Circuit measurements'],
      ['ME 330', 'Mechatronics laboratory', 'Used analog-to-digital conversion to sample signals and programmed a microcontroller to drive a DC motor.', 'embedded firmware instruments', 'mechatronics.html#embedded', 'Embedded systems work']
    ]],
    ['physics', 'Physics and astronomy', [
      ['PHYS 195', 'Principles of physics · Mechanics', 'Applied Newton’s laws and conservation of energy and momentum to moving systems.', 'mechanics dynamics'],
      ['PHYS 195L', 'Mechanics laboratory', 'Compared motion measurements with predictions from mechanics.', 'measurement mechanics'],
      ['PHYS 196', 'Principles of physics · Electricity and magnetism', 'Analyzed fields, electric potential, currents and magnetic induction.', 'fields circuits'],
      ['PHYS 196L', 'Electricity and magnetism laboratory', 'Measured electrical quantities and compared circuit behavior with predictions.', 'circuits measurement'],
      ['PHYS 197', 'Principles of physics · Waves and modern physics', 'Studied wave motion, light propagation, thermodynamics and relativity.', 'optics thermal'],
      ['PHYS 197L', 'Waves and optics laboratory', 'Compared measured wave and optical behavior with physical models.', 'optics measurement'],
      ['PHYS 350', 'Classical mechanics', 'Equations of motion, symmetry and conservation laws.', 'mechanics equations'],
      ['PHYS 354', 'Modern physics', 'Modeled how the maximum energy of emitted electrons changes with incident light frequency.', 'photoelectric radiation matlab', 'physics.html#modern', 'Photoelectric effect'],
      ['PHYS 360', 'Thermal physics', 'Temperature, entropy, energy and statistical mechanics.', 'thermal'],
      ['PHYS 406', 'Optics', 'Analyzed light propagation through optical systems, including polarization, interference and diffraction.', 'optics fourier'],
      ['ASTR 303', 'A walk through the stellar graveyard', 'Studied how stars evolve into white dwarfs, neutron stars and black holes, and how radiation reveals their properties.', 'radiation']
    ]],
    ['math', 'Mathematics', [
      ['MATH 252', 'Calculus III', 'Used partial derivatives, multiple integrals and vector fields to describe change in several dimensions.', 'calculus'],
      ['MATH 254', 'Introduction to linear algebra', 'Solved linear systems and studied bases, linear transformations and eigenvectors.', 'algebra'],
      ['MATH 342A', 'Methods of applied mathematics I', 'Applied vector integral theorems, matrix diagonalization and ordinary differential equations to physical models.', 'calculus equations algebra'],
      ['MATH 342B', 'Methods of applied mathematics II', 'Used separation of variables, Fourier series and orthogonal functions to solve differential equations.', 'equations fourier'],
      ['MATH 543', 'Numerical matrix analysis', 'Implemented matrix factorizations and tested how rounding and conditioning affect computed results.', 'algebra modeling matlab python', 'math543.html', 'Homework, plots and code']
    ]],
    ['computing', 'Programming', [
      ['ME 202', 'Computer programming and applications', 'Translated engineering equations into programs using functions, loops and arrays.', 'programming modeling'],
      ['CS 420', 'C++ programming', 'Organized game logic and grading calculations into reusable classes.', 'cpp programming', 'computing.html#cs420', 'Three playable demos'],
      ['CS 496', 'Python and decision trees', 'Represented a branching survival story as a binary tree and followed player choices through its nodes.', 'python traversal programming', 'computing.html#cs496', 'Survival RPG']
    ]],
    ['chico', 'California State University, Chico', [
      ['Elective', 'Quantum circuits', 'I received a scholarship to take this elective at Chico State. I studied quantum gates, circuit design and qubit measurement.', 'quantum', '../assets/showcase/quantum-circuit.webp', 'Circuit and OpenQASM']
    ]]
  ];

  const skills = new Map();
  for (const [branch, entries] of Object.entries(disciplines)) {
    for (const [id, label] of Object.entries(entries)) {
      skills.set(id, { branch, label, courses: [] });
    }
  }
  const subjects = groups.map(([id, title, records]) => {
    const courses = records.map(([code, name, description, keys, url, link]) => {
      const slug = code === 'Elective' ? 'quantum' : code.split(' / ')[0].replace(' ', '').toLowerCase();
      const course = { slug, code, name, description, url, link, keys: keys.split(' ') };
      for (const key of course.keys) skills.get(key).courses.push(course);
      return course;
    });
    return { id, title, courses };
  });
  return { skills, subjects };
})();
