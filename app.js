// Standard Syllabus Database
const DEFAULT_SYLLABUS = {
  jee: {
    maths: [
      { id: "jee_maths_1", name: "Sets, Relations and Functions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_2", name: "Complex Numbers and Quadratic Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_3", name: "Matrices and Determinants", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_4", name: "Permutations and Combinations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_5", name: "Binomial Theorem and its Applications", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_6", name: "Sequences and Series", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_7", name: "Limit, Continuity and Differentiability", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_8", name: "Integral Calculus", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_9", name: "Differential Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_10", name: "Co-ordinate Geometry: Straight Lines", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_11", name: "Co-ordinate Geometry: Circles & Conic Sections", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_12", name: "Three Dimensional Geometry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_13", name: "Vector Algebra", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_14", name: "Statistics and Probability", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_maths_15", name: "Trigonometry", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ],
    physics: [
      { id: "jee_phys_1", name: "Physics and Measurement", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_2", name: "Kinematics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_3", name: "Laws of Motion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_4", name: "Work, Energy and Power", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_5", name: "Rotational Motion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_6", name: "Gravitation", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_7", name: "Properties of Solids and Liquids", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_8", name: "Thermodynamics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_9", name: "Kinetic Theory of Gases", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_10", name: "Oscillations and Waves", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_11", name: "Electrostatics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_12", name: "Current Electricity", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_13", name: "Magnetic Effects of Current and Magnetism", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_14", name: "Electromagnetic Induction and Alternating Currents", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_15", name: "Electromagnetic Waves", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_16", name: "Optics (Ray and Wave)", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_17", name: "Dual Nature of Matter and Radiation", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_18", name: "Atoms and Nuclei", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_19", name: "Electronic Devices", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_phys_20", name: "Experimental Skills", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ],
    chemistry: [
      { id: "jee_chem_1", name: "Some Basic Concepts in Chemistry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_2", name: "Atomic Structure", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_3", name: "Chemical Bonding and Molecular Structure", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_4", name: "Chemical Thermodynamics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_5", name: "Solutions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_6", name: "Equilibrium", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_7", name: "Redox Reactions and Electrochemistry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_8", name: "Chemical Kinetics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_9", name: "Classification of Elements and Periodicity", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_10", name: "p-Block Elements", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_11", name: "d- and f- Block Elements", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_12", name: "Coordination Compounds", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_13", name: "Purification and Characterisation of Organic Compounds", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_14", name: "Some Basic Principles of Organic Chemistry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_15", name: "Hydrocarbons", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_16", name: "Organic Compounds Containing Halogens", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_17", name: "Organic Compounds Containing Oxygen", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_18", name: "Organic Compounds Containing Nitrogen", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_19", name: "Biomolecules", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "jee_chem_20", name: "Principles Related to Practical Chemistry", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ]
  },
  eapcet: {
    maths: [
      { id: "eap_maths_1", name: "Functions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_2", name: "Mathematical Induction", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_3", name: "Matrices", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_4", name: "Addition of Vectors", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_5", name: "Product of Vectors", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_6", name: "Trigonometric Ratios up to Transformations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_7", name: "Trigonometric Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_8", name: "Inverse Trigonometric Functions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_9", name: "Hyperbolic Functions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_10", name: "Properties of Triangles", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_11", name: "Locus", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_12", name: "Translation of Axes", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_13", name: "Straight Line", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_14", name: "Pair of Straight Lines", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_15", name: "Three Dimensional Coordinates", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_16", name: "Direction Cosines and Direction Ratios", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_17", name: "The Plane", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_18", name: "Limits and Continuity", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_19", name: "Differentiation", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_20", name: "Applications of Derivatives", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_21", name: "Complex Numbers", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_22", name: "De Moivre's Theorem", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_23", name: "Quadratic Expressions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_24", name: "Theory of Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_25", name: "Permutations and Combinations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_26", name: "Binomial Theorem", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_27", name: "Partial Fractions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_28", name: "Measures of Dispersion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_29", name: "Probability", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_30", name: "Random Variables & Probability Distributions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_31", name: "Circle", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_32", name: "System of Circles", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_33", name: "Parabola", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_34", name: "Ellipse", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_35", name: "Hyperbola", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_36", name: "Integration", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_37", name: "Definite Integrals", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_maths_38", name: "Differential Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ],
    physics: [
      { id: "eap_phys_1", name: "Physical World & Units", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_2", name: "Motion in a Straight Line & Plane", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_3", name: "Laws of Motion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_4", name: "Work, Energy and Power", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_5", name: "System of Particles and Rotational Motion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_6", name: "Oscillations & Gravitation", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_7", name: "Mechanical Properties of Solids & Fluids", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_8", name: "Thermal Properties of Matter & Thermodynamics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_9", name: "Kinetic Theory", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_10", name: "Waves & Wave Optics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_11", name: "Ray Optics & Optical Instruments", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_12", name: "Electric Charges, Fields & Electrostatic Potential", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_13", name: "Current Electricity & Alternating Current", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_14", name: "Moving Charges, Magnetism & Matter", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_15", name: "Electromagnetic Induction & Electromagnetic Waves", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_16", name: "Dual Nature of Radiation, Atoms & Nuclei", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_phys_17", name: "Semiconductor Electronics & Communication Systems", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ],
    chemistry: [
      { id: "eap_chem_1", name: "Atomic Structure & Periodicity", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_2", name: "Chemical Bonding & Molecular Structure", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_3", name: "States of Matter (Gases and Liquids)", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_4", name: "Stoichiometry & Thermodynamics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_5", name: "Chemical Equilibrium and Acids-Bases", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_6", name: "Hydrogen & s-Block Elements", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_7", name: "p-Block Elements (Group 13 & 14)", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_8", name: "Environmental Chemistry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_9", name: "Organic Chemistry - Basic Principles & Hydrocarbons", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_10", name: "Solid State & Solutions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_11", name: "Electrochemistry and Chemical Kinetics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_12", name: "Surface Chemistry & Metallurgy", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_13", name: "p-Block Elements (Group 15, 16, 17, 18)", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_14", name: "d and f-Block Elements & Coordination Compounds", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_15", name: "Polymers & Biomolecules", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_16", name: "Chemistry in Everyday Life", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "eap_chem_17", name: "Haloalkanes, Haloarenes & Organic Compounds with O & N", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ]
  },
  inter: {
    maths: [
      { id: "inter_maths_1", name: "[Jr 1A] Functions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_2", name: "[Jr 1A] Mathematical Induction", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_3", name: "[Jr 1A] Matrices", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_4", name: "[Jr 1A] Addition of Vectors", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_5", name: "[Jr 1A] Product of Vectors", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_6", name: "[Jr 1A] Trigonometric Ratios up to Transformations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_7", name: "[Jr 1A] Trigonometric Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_8", name: "[Jr 1A] Inverse Trigonometric Functions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_9", name: "[Jr 1A] Hyperbolic Functions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_10", name: "[Jr 1A] Properties of Triangles", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_11", name: "[Jr 1B] Locus", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_12", name: "[Jr 1B] Translation of Axes", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_13", name: "[Jr 1B] Straight Line", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_14", name: "[Jr 1B] Pair of Straight Lines", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_15", name: "[Jr 1B] Three Dimensional Coordinates", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_16", name: "[Jr 1B] Direction Cosines & Direction Ratios", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_17", name: "[Jr 1B] The Plane", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_18", name: "[Jr 1B] Limits and Continuity", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_19", name: "[Jr 1B] Differentiation", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_20", name: "[Jr 1B] Applications of Derivatives", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_21", name: "[Sr 2A] Complex Numbers", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_22", name: "[Sr 2A] De Moivre's Theorem", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_23", name: "[Sr 2A] Quadratic Expressions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_24", name: "[Sr 2A] Theory of Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_25", name: "[Sr 2A] Permutations and Combinations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_26", name: "[Sr 2A] Binomial Theorem", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_27", name: "[Sr 2A] Partial Fractions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_28", name: "[Sr 2A] Measures of Dispersion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_29", name: "[Sr 2A] Probability", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_30", name: "[Sr 2A] Random Variables & Probability Distributions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_31", name: "[Sr 2B] Circle", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_32", name: "[Sr 2B] System of Circles", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_33", name: "[Sr 2B] Parabola", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_34", name: "[Sr 2B] Ellipse", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_35", name: "[Sr 2B] Hyperbola", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_36", name: "[Sr 2B] Integration", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_37", name: "[Sr 2B] Definite Integrals", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_maths_38", name: "[Sr 2B] Differential Equations", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ],
    physics: [
      { id: "inter_phys_1", name: "[Jr] Physical World", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_2", name: "[Jr] Units and Measurements", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_3", name: "[Jr] Motion in a Straight Line", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_4", name: "[Jr] Motion in a Plane", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_5", name: "[Jr] Laws of Motion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_6", name: "[Jr] Work, Energy and Power", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_7", name: "[Jr] System of Particles & Rotational Motion", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_8", name: "[Jr] Oscillations", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_9", name: "[Jr] Gravitation", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_10", name: "[Jr] Mechanical Properties of Solids", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_11", name: "[Jr] Mechanical Properties of Fluids", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_12", name: "[Jr] Thermal Properties of Matter", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_13", name: "[Jr] Thermodynamics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_14", name: "[Jr] Kinetic Theory", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_15", name: "[Sr] Waves", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_16", name: "[Sr] Ray Optics and Optical Instruments", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_17", name: "[Sr] Wave Optics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_18", name: "[Sr] Electric Charges and Fields", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_19", name: "[Sr] Electrostatic Potential and Capacitance", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_20", name: "[Sr] Current Electricity", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_21", name: "[Sr] Moving Charges and Magnetism", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_22", name: "[Sr] Magnetism and Matter", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_23", name: "[Sr] Electromagnetic Induction", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_24", name: "[Sr] Alternating Current", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_25", name: "[Sr] Electromagnetic Waves", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_26", name: "[Sr] Dual Nature of Radiation and Matter", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_27", name: "[Sr] Atoms", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_28", name: "[Sr] Nuclei", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_29", name: "[Sr] Semiconductor Electronics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_phys_30", name: "[Sr] Communication Systems", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ],
    chemistry: [
      { id: "inter_chem_1", name: "[Jr] Atomic Structure", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_2", name: "[Jr] Classification of Elements & Periodicity", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_3", name: "[Jr] Chemical Bonding & Molecular Structure", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_4", name: "[Jr] States of Matter: Gases and Liquids", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_5", name: "[Jr] Stoichiometry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_6", name: "[Jr] Thermodynamics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_7", name: "[Jr] Chemical Equilibrium and Acids-Bases", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_8", name: "[Jr] Hydrogen and its Compounds", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_9", name: "[Jr] s-Block Elements", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_10", name: "[Jr] p-Block Elements (Group 13 & 14)", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_11", name: "[Jr] Environmental Chemistry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_12", name: "[Jr] Organic Chemistry: Basic Principles & Hydrocarbons", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_13", name: "[Sr] Solid State", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_14", name: "[Sr] Solutions", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_15", name: "[Sr] Electrochemistry & Chemical Kinetics", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_16", name: "[Sr] Surface Chemistry", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_17", name: "[Sr] General Principles of Metallurgy", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_18", name: "[Sr] p-Block Elements (Group 15, 16, 17, 18)", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_19", name: "[Sr] d- and f-Block Elements & Coordination Compounds", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_20", name: "[Sr] Polymers", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_21", name: "[Sr] Biomolecules", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_22", name: "[Sr] Chemistry in Everyday Life", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_23", name: "[Sr] Haloalkanes and Haloarenes", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_24", name: "[Sr] Organic Compounds Containing C, H, and O", targetMonth: "", targetDay: "", status: "not-started", remark: "" },
      { id: "inter_chem_25", name: "[Sr] Organic Compounds Containing Nitrogen", targetMonth: "", targetDay: "", status: "not-started", remark: "" }
    ]
  }
};

// Global App State
let trackerState = {};
let currentExam = "jee";
let currentSubject = "maths";
let searchQuery = "";
let statusFilter = "all";

// Month selection options for dropdown
const MONTHS_LIST = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Initialize Tracker
function init() {
  setupTheme();
  loadData();
  setupEventListeners();
  renderDashboard();
  renderTrackerTable();
}

// Load data from localStorage or fallback to default
function loadData() {
  const savedData = localStorage.getItem("iit_tracker_data");
  if (savedData) {
    try {
      trackerState = JSON.parse(savedData);
      
      // Ensure any newly added default chapters are present (merging logic)
      Object.keys(DEFAULT_SYLLABUS).forEach(exam => {
        if (!trackerState[exam]) trackerState[exam] = {};
        
        Object.keys(DEFAULT_SYLLABUS[exam]).forEach(subject => {
          if (!trackerState[exam][subject]) {
            trackerState[exam][subject] = JSON.parse(JSON.stringify(DEFAULT_SYLLABUS[exam][subject]));
          } else {
            // Merge: keep user adjustments and add missing defaults
            const currentList = trackerState[exam][subject];
            const defaultList = DEFAULT_SYLLABUS[exam][subject];
            
            defaultList.forEach(defItem => {
              const exists = currentList.some(item => item.id === defItem.id);
              if (!exists) {
                currentList.push(JSON.parse(JSON.stringify(defItem)));
              }
            });
          }
        });
      });
      
    } catch (e) {
      console.error("Error parsing saved tracker data. Resetting to defaults.", e);
      resetToDefault();
    }
  } else {
    resetToDefault();
  }
}

// Reset data to defaults
function resetToDefault() {
  trackerState = JSON.parse(JSON.stringify(DEFAULT_SYLLABUS));
  saveData();
}

// Save data to localStorage
function saveData() {
  localStorage.setItem("iit_tracker_data", JSON.stringify(trackerState));
}

// Setup Event Listeners
function setupEventListeners() {
  // Exam Primary Tabs
  document.querySelectorAll(".exam-tab").forEach(tab => {
    tab.addEventListener("click", (e) => {
      document.querySelectorAll(".exam-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentExam = tab.dataset.exam;
      renderTrackerTable();
      renderDashboard(); // Update active progress highlights
    });
  });

  // Subject Secondary Tabs
  document.querySelectorAll(".subject-tab").forEach(tab => {
    tab.addEventListener("click", (e) => {
      document.querySelectorAll(".subject-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentSubject = tab.dataset.subject;
      renderTrackerTable();
    });
  });

  // Search Input
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderTrackerTable();
  });

  // Status Filter Select
  const filterSelect = document.getElementById("status-filter");
  filterSelect.addEventListener("change", (e) => {
    statusFilter = e.target.value;
    renderTrackerTable();
  });

  // Add Chapter Modal Controls
  const addBtn = document.getElementById("add-topic-btn");
  const modal = document.getElementById("add-modal");
  const closeBtn = document.querySelector(".close-btn");
  const cancelBtn = document.getElementById("modal-cancel");
  const form = document.getElementById("add-chapter-form");

  addBtn.addEventListener("click", () => {
    // Pre-select current exam and subject in modal
    document.getElementById("modal-exam").value = currentExam;
    document.getElementById("modal-subject").value = currentSubject;
    modal.style.display = "flex";
  });

  const closeModal = () => {
    modal.style.display = "none";
    form.reset();
  };

  closeBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);
  window.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const exam = document.getElementById("modal-exam").value;
    const subject = document.getElementById("modal-subject").value;
    const name = document.getElementById("modal-name").value.trim();
    const targetMonth = document.getElementById("modal-month").value;
    const targetDay = document.getElementById("modal-day").value;
    const status = document.getElementById("modal-status").value;
    const remark = document.getElementById("modal-remark").value.trim();

    if (!name) return;

    const newChapter = {
      id: "custom_" + Date.now(),
      name: name,
      targetMonth: targetMonth,
      targetDay: targetDay,
      status: status,
      remark: remark,
      custom: true
    };

    if (!trackerState[exam]) trackerState[exam] = {};
    if (!trackerState[exam][subject]) trackerState[exam][subject] = [];
    
    trackerState[exam][subject].push(newChapter);
    saveData();
    closeModal();
    
    // Switch to added exam and subject
    currentExam = exam;
    currentSubject = subject;
    
    // Sync tabs
    document.querySelectorAll(".exam-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.exam === exam);
    });
    document.querySelectorAll(".subject-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.subject === subject);
    });

    renderDashboard();
    renderTrackerTable();
  });

  // Backup Data (Export JSON)
  document.getElementById("export-btn").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(trackerState, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `iit_prep_tracker_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  // Restore Data (Import JSON)
  const fileInput = document.getElementById("import-file-input");
  document.getElementById("import-btn").addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      try {
        const importedData = JSON.parse(event.target.result);
        
        // Basic validation
        if (typeof importedData === 'object' && (importedData.jee || importedData.eapcet || importedData.inter)) {
          trackerState = importedData;
          saveData();
          renderDashboard();
          renderTrackerTable();
          alert("Tracker backup restored successfully!");
        } else {
          alert("Invalid backup file structure.");
        }
      } catch (err) {
        alert("Failed to parse file. Make sure it is a valid tracker JSON backup.");
      }
    };
    reader.readAsText(file);
    fileInput.value = ""; // Reset
  });

  // Reset Button
  document.getElementById("reset-btn").addEventListener("click", () => {
    if (confirm("Are you sure you want to reset the tracker? This will wipe out all your customized targets, statuses, remarks, and user-added chapters!")) {
      resetToDefault();
      renderDashboard();
      renderTrackerTable();
    }
  });

  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-mode");
    localStorage.setItem("iit_theme", isLight ? "light" : "dark");
  });
}

// Setup Theme
function setupTheme() {
  const savedTheme = localStorage.getItem("iit_theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  } else {
    document.body.classList.remove("light-mode");
  }
}

// Calculate Progress Metrics
function calculateMetrics(exam) {
  let total = 0;
  let completed = 0;
  let inProgress = 0;
  let revision = 0;

  if (trackerState[exam]) {
    Object.keys(trackerState[exam]).forEach(sub => {
      trackerState[exam][sub].forEach(item => {
        total++;
        if (item.status === "completed") completed++;
        else if (item.status === "in-progress") inProgress++;
        else if (item.status === "revision") revision++;
      });
    });
  }

  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, inProgress, revision, percent };
}

// Render Dashboard UI
function renderDashboard() {
  const exams = ["jee", "eapcet", "inter"];
  
  exams.forEach(ex => {
    const metrics = calculateMetrics(ex);
    
    // Update dashboard visual bars/percentage
    const container = document.getElementById(`${ex}-progress-card`);
    if (container) {
      const percentageText = container.querySelector(".percentage");
      const subtext = container.querySelector(".stat-subtext");
      const progressBarFill = container.querySelector(".progress-fill");

      if (percentageText) percentageText.textContent = `${metrics.percent}%`;
      if (subtext) subtext.textContent = `${metrics.completed}/${metrics.total} Completed`;
      if (progressBarFill) progressBarFill.style.width = `${metrics.percent}%`;
    }
  });

  // Render secondary overall status counts for active exam
  const currentMetrics = calculateMetrics(currentExam);
  document.getElementById("count-total").textContent = currentMetrics.total;
  document.getElementById("count-completed").textContent = currentMetrics.completed;
  document.getElementById("count-in-progress").textContent = currentMetrics.inProgress;
  document.getElementById("count-revision").textContent = currentMetrics.revision;
  
  // Update selected highlight classes on dashboard
  document.querySelectorAll(".progress-card").forEach(card => {
    card.classList.toggle("selected-card", card.id === `${currentExam}-progress-card`);
  });
}

// Render Tracker Table rows
function renderTrackerTable() {
  const tbody = document.getElementById("tracker-tbody");
  tbody.innerHTML = "";

  const list = trackerState[currentExam]?.[currentSubject] || [];
  
  // Filter list
  const filteredList = list.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery);
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (filteredList.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="7" class="empty-state-row">No chapters match your search or filter criteria.</td>`;
    tbody.appendChild(row);
    return;
  }

  filteredList.forEach((item, index) => {
    const tr = document.createElement("tr");
    tr.className = `status-row-${item.status}`;
    
    // Monthly Select element
    let monthOptions = `<option value="">-- Target Month --</option>`;
    MONTHS_LIST.forEach(m => {
      monthOptions += `<option value="${m}" ${item.targetMonth === m ? 'selected' : ''}>${m}</option>`;
    });

    // Custom tag if user added
    const customBadge = item.custom ? `<span class="custom-badge">Custom</span>` : '';

    tr.innerHTML = `
      <td class="col-sno">${index + 1}</td>
      <td class="col-name">
        <span class="topic-title-text">${item.name}</span>
        ${customBadge}
      </td>
      <td class="col-month">
        <select class="table-select target-month-select" data-id="${item.id}">
          ${monthOptions}
        </select>
      </td>
      <td class="col-day">
        <input type="number" class="table-input target-day-input" data-id="${item.id}" min="1" max="31" placeholder="Target Day (1-31)" value="${item.targetDay || ''}">
      </td>
      <td class="col-status">
        <select class="status-dropdown status-${item.status}" data-id="${item.id}">
          <option value="not-started" class="opt-not-started" ${item.status === 'not-started' ? 'selected' : ''}>Not Started</option>
          <option value="in-progress" class="opt-in-progress" ${item.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
          <option value="completed" class="opt-completed" ${item.status === 'completed' ? 'selected' : ''}>Completed</option>
          <option value="revision" class="opt-revision" ${item.status === 'revision' ? 'selected' : ''}>Needs Revision</option>
        </select>
      </td>
      <td class="col-remark">
        <input type="text" class="table-input remark-input" data-id="${item.id}" placeholder="Add comments or notes..." value="${escapeHtml(item.remark || '')}">
      </td>
      <td class="col-actions">
        ${item.custom 
          ? `<button class="delete-chapter-btn" data-id="${item.id}" title="Delete Custom Chapter">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.34 9m-4.78 0L9 9m9.96-3.88-1.06 11.25a2.25 2.25 0 0 1-2.24 2.15H8.384a2.25 2.25 0 0 1-2.24-2.15L5.07 5.12m14.88 0A19.53 19.53 0 0 0 3 6v1a1.185 1.185 0 0 0 1.185 1.185H19.82c.655 0 1.186-.53 1.186-1.185V6.12c0-.655-.53-1.186-1.186-1.186Zm-8.96 0V3.75c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V5.12" /></svg>
             </button>`
          : `<span class="locked-action" title="Core Chapter (Cannot Delete)">-</span>`
        }
      </td>
    `;

    tbody.appendChild(tr);
  });

  // Bind change handlers for this render cycle
  bindTableRowEvents();
}

// Bind live changes inside the table rows
function bindTableRowEvents() {
  const getChapterRef = (id) => {
    const list = trackerState[currentExam]?.[currentSubject] || [];
    return list.find(item => item.id === id);
  };

  // Month change
  document.querySelectorAll(".target-month-select").forEach(select => {
    select.addEventListener("change", (e) => {
      const id = e.target.dataset.id;
      const ch = getChapterRef(id);
      if (ch) {
        ch.targetMonth = e.target.value;
        saveData();
      }
    });
  });

  // Day change
  document.querySelectorAll(".target-day-input").forEach(input => {
    input.addEventListener("input", (e) => {
      const id = e.target.dataset.id;
      const ch = getChapterRef(id);
      if (ch) {
        ch.targetDay = e.target.value;
        saveData();
      }
    });
  });

  // Status Change
  document.querySelectorAll(".status-dropdown").forEach(select => {
    select.addEventListener("change", (e) => {
      const id = e.target.dataset.id;
      const ch = getChapterRef(id);
      if (ch) {
        ch.status = e.target.value;
        saveData();
        
        // Instantly update row classes and stats dashboard
        const tr = select.closest("tr");
        tr.className = `status-row-${ch.status}`;
        
        // Remove existing class for dropdown coloring
        select.className = `status-dropdown status-${ch.status}`;

        renderDashboard();
      }
    });
  });

  // Remark change (debounced keyup)
  let remarkTimeout;
  document.querySelectorAll(".remark-input").forEach(input => {
    input.addEventListener("input", (e) => {
      clearTimeout(remarkTimeout);
      const id = e.target.dataset.id;
      remarkTimeout = setTimeout(() => {
        const ch = getChapterRef(id);
        if (ch) {
          ch.remark = e.target.value;
          saveData();
        }
      }, 300);
    });
  });

  // Delete Custom Chapter
  document.querySelectorAll(".delete-chapter-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = btn.dataset.id;
      const ch = getChapterRef(id);
      if (ch && ch.custom) {
        if (confirm(`Remove custom topic "${ch.name}"?`)) {
          const list = trackerState[currentExam][currentSubject];
          trackerState[currentExam][currentSubject] = list.filter(item => item.id !== id);
          saveData();
          renderDashboard();
          renderTrackerTable();
        }
      }
    });
  });
}

// Utility to escape HTML strings safely
function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Run on load
window.addEventListener("DOMContentLoaded", init);
