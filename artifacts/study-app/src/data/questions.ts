export interface Question {
  id: number;
  question: string;
  options: Record<string, string>;
  answer: string;
}

export interface SubjectQuestions {
  subjectId: string;
  questions: Question[];
}

const AGK_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "The temperature of the gases within the cylinder of a four stroke engine during the power stroke will:",
    options: { a: "Be constant.", b: "Decrease.", c: "Increase.", d: "Follow Charles's Law." },
    answer: "b"
  },
  {
    id: 2,
    question: "The number of revolutions of the crankshaft required to complete a full cycle in a four stroke engine is:",
    options: { a: "6", b: "4", c: "2", d: "8" },
    answer: "c"
  },
  {
    id: 3,
    question: "The inlet valve opens before T.D.C. in the exhaust stroke to:",
    options: {
      a: "Increase the pressure in the cylinder on completion of the induction stroke.",
      b: "Reduce engine vibration.",
      c: "Allow the incoming mixture to mix with a certain proportion of the exhaust gases.",
      d: "Induce a greater amount of mixture into the cylinder."
    },
    answer: "d"
  },
  {
    id: 4,
    question: "The correct working cycle of a four stroke engine is:",
    options: {
      a: "Exhaust, power, induction, compression.",
      b: "Compression, power, exhaust, induction.",
      c: "Induction, power, compression, exhaust.",
      d: "Power, exhaust, compression, induction."
    },
    answer: "b"
  },
  {
    id: 5,
    question: "Valve overlap is incorporated in the valve timing of a piston engine to:",
    options: {
      a: "Improve volumetric efficiency.",
      b: "Reduce wear on the big end bearings.",
      c: "Increase the engine's compression ratio.",
      d: "Prevent a weak cut when the engine is accelerated rapidly."
    },
    answer: "a"
  },
  {
    id: 6,
    question: "With an increase in the rotational speed of a four stroke engine, the valve overlap:",
    options: {
      a: "Increases.",
      b: "Decreases.",
      c: "Remains constant.",
      d: "Increases up to ground idle and thereafter decreases."
    },
    answer: "c"
  },
  {
    id: 7,
    question: "In a normally aspirated engine, exhaust back pressure:",
    options: {
      a: "Decreases as an aircraft climbs and thereby reduces the rate of decline of the engine power output.",
      b: "Increases as an aircraft climbs and thereby reduces the engine power output.",
      c: "Is affected by the power lever position.",
      d: "Decreases as an aircraft descends and thereby improves the engine power output."
    },
    answer: "a"
  },
  {
    id: 8,
    question: "When the spark ignites the mixture:",
    options: {
      a: "The explosion pushes the piston down.",
      b: "The mixture changes from rich to weak forward of the flame front.",
      c: "Complete combustion occurs within 8 to 10 microseconds.",
      d: "Temperature and pressure increase within the cylinder."
    },
    answer: "d"
  },
  {
    id: 9,
    question: "If the volume of a quantity of gas is halved during compression:",
    options: {
      a: "Its pressure is approximately doubled.",
      b: "Its temperature remains constant.",
      c: "Its mass is approximately doubled.",
      d: "Its pressure is approximately halved."
    },
    answer: "a"
  },
  {
    id: 10,
    question: "The term Indicated Mean Effective Pressure refers to:",
    options: {
      a: "The maximum working pressure in the engine cylinder.",
      b: "The effective working pressure in the cylinder during the power stroke.",
      c: "The pressure achieved during compression.",
      d: "The minimum working pressure applied to the piston during the cycle."
    },
    answer: "b"
  },
  {
    id: 11,
    question: "Valve Overlap is:",
    options: {
      a: "The number of degrees of camshaft rotation during which the inlet and exhaust valves are open at the same time.",
      b: "The number of degrees of crankshaft movement during which the inlet and exhaust valves are open at the same time.",
      c: "The distance the piston travels while the inlet valve remains open after B.D.C.",
      d: "The number of degrees of crankshaft rotation during which the inlet and exhaust valves are open at the same time around B.D.C."
    },
    answer: "b"
  },
  {
    id: 12,
    question: "The purpose of a valve spring is to:",
    options: {
      a: "Close the valve.",
      b: "Cause a snap opening of the valve.",
      c: "Allow the valve timing to vary with changing R.P.M.",
      d: "Maintain the valve clearance within tolerance."
    },
    answer: "a"
  },
  {
    id: 13,
    question: "Excessive blue smoke from the exhaust of an engine that has been warmed up to normal operating temperature may indicate that:",
    options: {
      a: "The mixture is too rich.",
      b: "The oil pressure relief valve has stuck in the open position.",
      c: "The piston rings are worn or stuck in their grooves.",
      d: "The oil pressure is too low."
    },
    answer: "c"
  },
  {
    id: 14,
    question: "The camshaft of a horizontally opposed four stroke engine rotates at:",
    options: {
      a: "Twice engine speed.",
      b: "Engine speed.",
      c: "Twice magneto speed.",
      d: "Half engine speed."
    },
    answer: "d"
  },
  {
    id: 15,
    question: "A reduction gear is fitted:",
    options: {
      a: "Between the camshaft and the propeller.",
      b: "Between the pushrods and the valves.",
      c: "Between the crankshaft and propeller.",
      d: "Between the connecting rod and the crankshaft."
    },
    answer: "c"
  },
  {
    id: 16,
    question: "Prolonged use of low R.P.M. could cause contamination of the:",
    options: { a: "Oil filter.", b: "Spark plug.", c: "Carburetor.", d: "Oil pump." },
    answer: "b"
  },
  {
    id: 17,
    question: "If the Starter Engaged Light remains on after engine start, you should:",
    options: {
      a: "Shut the engine down immediately.",
      b: "Ignore it if it remains on for longer than 30 seconds.",
      c: "Shut the engine down if the light remains on for more than 30 seconds.",
      d: "Shut the engine down if the light remains on for more than 60 seconds."
    },
    answer: "a"
  },
  {
    id: 18,
    question: "The crankshaft of an in line four cylinder aircraft engine:",
    options: {
      a: "Rotates at half the speed of the camshaft.",
      b: "Will have the crank throws spaced 90 degrees apart.",
      c: "Allows a firing order of 1-3-4-2.",
      d: "Will not flex or twist."
    },
    answer: "c"
  },
  {
    id: 19,
    question: "Two valve springs are fitted to each valve:",
    options: {
      a: "To minimise camshaft wear.",
      b: "To allow a greater cam rise.",
      c: "To prevent valve rotation.",
      d: "To reduce valve bounce."
    },
    answer: "d"
  },
  {
    id: 20,
    question: "Excessive valve clearance:",
    options: {
      a: "Will prevent the valve closing completely.",
      b: "Is eliminated when the engine reaches working temperature.",
      c: "Will cause the valve to open early and close late.",
      d: "Will cause the valve to open late and close early."
    },
    answer: "d"
  }
];

const ALW_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What does Cabotage refer to?",
    options: { a: "Domestic air services within a state.", b: "An international air carrier.", c: "A flight above territorial waters.", d: "Crop spraying." },
    answer: "a"
  },
  {
    id: 2,
    question: "The Convention signed by the states relating to damage caused by foreign aircraft to persons and property on the ground is:",
    options: { a: "the Tokyo convention.", b: "the Rome convention.", c: "the Warsaw convention.", d: "the Paris convention." },
    answer: "b"
  },
  {
    id: 3,
    question: "The Convention on offences and other acts committed on board an airplane is:",
    options: { a: "the Tokyo convention.", b: "the Paris convention.", c: "the Rome convention.", d: "the Chicago convention." },
    answer: "a"
  },
  {
    id: 4,
    question: "Which of the following is an obligation of being an ICAO contracting state?",
    options: {
      a: "ICAO must be informed about all new flight crew licenses and any suspended validity of such licenses.",
      b: "ICAO must be informed about differences from the standards detailed in any of the annexes to the Chicago Convention.",
      c: "ICAO must approve the pricing of tickets on international airline connections.",
      d: "ICAO must be informed about changes to national regulations."
    },
    answer: "b"
  },
  {
    id: 5,
    question: "Which of the following annexes to the Chicago Convention contains the minimum specifications for the construction of aerodromes?",
    options: { a: "Annex 6.", b: "Annex 11.", c: "Annex 10.", d: "Annex 14." },
    answer: "d"
  },
  {
    id: 6,
    question: "The State of Design is to ensure that a continuing structural integrity programme is maintained in respect of airplanes:",
    options: {
      a: "with maximum certificated take-off mass less than 5700kg.",
      b: "with maximum certificated take-off mass greater than 5700kg.",
      c: "with maximum certificated take-off mass equal to 5700kg.",
      d: "with maximum certificated take-off mass not more than 5700kg."
    },
    answer: "b"
  },
  {
    id: 7,
    question: "The continuing validity of a Certificate of Airworthiness of an aircraft is subject to the laws of:",
    options: {
      a: "the State of Registration.",
      b: "the State of Registration or the State of the Operator.",
      c: "the State of Operator.",
      d: "the State of Registration and the State of Design."
    },
    answer: "a"
  },
  {
    id: 8,
    question: "What cannot be included in a registration mark?",
    options: { a: "LLL", b: "RCC", c: "TTT", d: "FFF" },
    answer: "c"
  },
  {
    id: 9,
    question: "What letters are prohibited for registration marks?",
    options: {
      a: "4 letter international codes.",
      b: "5 letter international codes.",
      c: "4 letter codes preceded by Q.",
      d: "Any number referring to an ICAO document."
    },
    answer: "b"
  },
  {
    id: 10,
    question: "Which of the following is not allowed in a registration mark?",
    options: { a: "NNN", b: "XXX", c: "RCC", d: "DDD" },
    answer: "b"
  },
  {
    id: 11,
    question: "What registration is disallowed because of possible confusion with distress/urgency signals?",
    options: { a: "RCC", b: "NNN", c: "XXX", d: "ZZZ" },
    answer: "c"
  },
  {
    id: 12,
    question: "Which of the following is not permitted in the registration mark of an aircraft?",
    options: {
      a: "Four letter Q codes.",
      b: "Five letter international code signals.",
      c: "Three letter international code signals.",
      d: "Any number identifying an ICAO document."
    },
    answer: "b"
  },
  {
    id: 13,
    question: "Concerning aircraft registration, no combination of letters can be used which can be confused with distress codes, for example:",
    options: { a: "RCC", b: "DDD", c: "LLL", d: "PAN" },
    answer: "d"
  },
  {
    id: 14,
    question: "Which of the following registration marks would not be permitted?",
    options: { a: "G-PRAT", b: "SY-PAN", c: "3T-SSS", d: "YT-LLL" },
    answer: "b"
  },
  {
    id: 15,
    question: "Concerning aircraft registration markings, no combinations can be used if they can be mistaken for:",
    options: {
      a: "codes which are used for identification of ICAO documents.",
      b: "letter combinations including the letter Q.",
      c: "3 letter combinations which are used by international code of signals.",
      d: "5 letter combinations which are used by international code of signals."
    },
    answer: "d"
  },
  {
    id: 16,
    question: "According to Annex 7, the registration mark shall be letters, numbers or a combination of letters and numbers and shall be that assigned by:",
    options: {
      a: "the State of Registry or Common Mark Registering Authority.",
      b: "the State of Registry only.",
      c: "the International Civil Aviation Organization.",
      d: "the International Telecommunication Union."
    },
    answer: "a"
  },
  {
    id: 17,
    question: "The common mark shall be selected from the series of symbols included in the radio call signs allocated:",
    options: {
      a: "to ICAO by the ITU.",
      b: "to the State of Registry by ICAO.",
      c: "to the State of Registry by the ITU.",
      d: "to the State of the Operator."
    },
    answer: "a"
  },
  {
    id: 18,
    question: "The height of the markings under the wings of a heavier than air aircraft shall be:",
    options: { a: "at least 30 cm.", b: "at least 40 cm.", c: "at least 50 cm.", d: "more than 40 cm but not more than 50 cm." },
    answer: "c"
  },
  {
    id: 19,
    question: "The height of the markings on the fuselage and on the vertical tail surface of a heavier than air aircraft shall be:",
    options: { a: "at least 20 cm.", b: "more than 20 cm but not more than 30 cm.", c: "at least 30 cm.", d: "at least 40 cm." },
    answer: "c"
  },
  {
    id: 20,
    question: "Which of the following is the privilege of the holder of a CPL (A)?",
    options: {
      a: "To act as PIC of any aeroplane engaged in operations other than commercial air transportation.",
      b: "To act as PIC of any aeroplane engaged in commercial air transportation.",
      c: "To act as PIC of any aircraft certificated for single pilot operation other than commercial air transportation.",
      d: "To act as co-pilot of any aircraft engaged in commercial air transport operations."
    },
    answer: "a"
  },
  {
    id: 21,
    question: "What age do you need to be to exercise the privileges of a CPL license?",
    options: { a: "18", b: "21", c: "16", d: "23" },
    answer: "a"
  },
  {
    id: 22,
    question: "When you are over 60 and the holder of an ATPL (A), how often are you required to have a medical examination?",
    options: {
      a: "The 12 month period reduces to 6 months.",
      b: "The 24 month period reduces to 12 months.",
      c: "The 6 month period reduces to 3 months.",
      d: "The 9 month period reduces to 3 months."
    },
    answer: "a"
  },
  {
    id: 23,
    question: "You can use simulator hours towards the 1500 hours required for an ATPL. How are simulator hours limited?",
    options: {
      a: "Maximum of 100, not more than 15 in a procedural flight trainer.",
      b: "Maximum of 100, not more than 30 in a procedural flight trainer.",
      c: "Maximum of 100, not more than 25 in a procedural flight trainer.",
      d: "Maximum of 100, not more than 50 in a procedural flight trainer."
    },
    answer: "c"
  },
  {
    id: 24,
    question: "What is the night flying hours requirement for an ATPL(A) license?",
    options: { a: "75 hours PIC.", b: "100 hours PIC or co-pilot.", c: "100 hours PIC.", d: "75 hours PIC or co-pilot." },
    answer: "b"
  },
  {
    id: 25,
    question: "One of the privileges of the holder of a CPL(A) is to:",
    options: {
      a: "act as Co-pilot of aircraft in commercial air transport operations.",
      b: "act as PIC of single engine aeroplanes in commercial air transport operations.",
      c: "act as a flying instructor.",
      d: "act as PIC of aeroplanes involved in operations other than commercial air transportation."
    },
    answer: "d"
  }
];

const HP_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "With an alveolar partial pressure of oxygen of 55 mm Hg, what is the maximum altitude to breathe 100% oxygen without pressure?",
    options: { a: "33,700 feet", b: "44,000 feet", c: "10,000 feet", d: "40,000 feet" },
    answer: "d"
  },
  {
    id: 2,
    question: "What are the constituents of the atmosphere?",
    options: {
      a: "Oxygen 22% Nitrogen 77% Other gases 1%",
      b: "Oxygen 22% Nitrogen 78% Other gases 2%",
      c: "Oxygen 21% Nitrogen 78% Other gases 1%",
      d: "Oxygen 22% Nitrogen 77% Other gases 1%"
    },
    answer: "c"
  },
  {
    id: 3,
    question: "What is the % of oxygen and carbon dioxide in the alveoli at sea level?",
    options: {
      a: "15.5% and 6.6% respectively",
      b: "16.5% and 7.6% respectively",
      c: "14.0% and 5.3% respectively",
      d: "21.0% and 0.5% respectively"
    },
    answer: "c"
  },
  {
    id: 4,
    question: "On 100% oxygen at 40,000 feet, what height in the atmosphere does the partial pressure of oxygen in the alveoli equate to?",
    options: {
      a: "The same as at 20,000 feet",
      b: "The same as at 10,000 feet",
      c: "The same as at 25,000 feet",
      d: "The same as at 30,000 feet"
    },
    answer: "b"
  },
  {
    id: 5,
    question: "At what height is the partial pressure of oxygen in the lungs approximately half that at sea level?",
    options: { a: "10,000 feet", b: "25,000 feet", c: "30,000 feet", d: "18,000 feet" },
    answer: "a"
  },
  {
    id: 6,
    question: "What is the percentage of oxygen in the atmosphere at 35,000 feet?",
    options: { a: "25%", b: "21%", c: "32%", d: "Approximately 30%" },
    answer: "b"
  },
  {
    id: 7,
    question: "What is one of the initial indications of Hypoxia?",
    options: { a: "Blue tinge in the lips", b: "Stomach cramps", c: "Pain in the joints", d: "Impaired judgement" },
    answer: "d"
  },
  {
    id: 8,
    question: "Why does cold make you more susceptible to Hypoxia?",
    options: {
      a: "Heart beats faster which uses up more oxygen",
      b: "More energy is required when shivering therefore more oxygen used",
      c: "Lowers temperature of the body which makes it less efficient",
      d: "Lowers temperature of the body and especially the head which has a debilitating effect on the brain"
    },
    answer: "b"
  },
  {
    id: 9,
    question: "What is the first action that should be taken by the pilot in the event of a cabin decompression above 10,000 feet?",
    options: {
      a: "Descend as soon as possible",
      b: "Don oxygen mask and check oxygen flow",
      c: "Warn the passengers",
      d: "Descend and check passengers"
    },
    answer: "b"
  },
  {
    id: 10,
    question: "In flight someone complains of feeling alternately hot and cold, anxious, dizzy, tingling at the fingertips and is breathing rapidly. What may they be suffering from?",
    options: { a: "Hypoxic Hypoxia", b: "Formication", c: "Cyanosis", d: "Hyperventilation" },
    answer: "d"
  },
  {
    id: 11,
    question: "How is oxygen transported around the body?",
    options: {
      a: "By red blood cells combined with carbon dioxide",
      b: "By red blood cells combined with nitrogen and water vapour",
      c: "By red blood cells combined with haemoglobin",
      d: "By red blood cells combined with nitrogen, hormones and plasma"
    },
    answer: "c"
  },
  {
    id: 12,
    question: "How is the rate and depth of breathing controlled?",
    options: {
      a: "By the amount of oxy-haemoglobin in the blood and lungs",
      b: "By the amount of haemoglobin in the blood and the lungs",
      c: "By the amount of carbon dioxide and oxygen in the blood and the lungs",
      d: "By the amount of carbonic acid and water vapour/nitrogen mixture in the blood and lungs"
    },
    answer: "d"
  },
  {
    id: 13,
    question: "What is the function of the left and right ventricle?",
    options: {
      a: "Left: Pumps deoxygenated blood to the lungs / Right: Pumps oxygenated blood around the body",
      b: "Left: Pumps oxygenated blood around the body / Right: Pumps deoxygenated blood to the lungs",
      c: "Left: Pumps oxygenated blood to the lungs / Right: Pumps deoxygenated blood around the body",
      d: "Left: Pumps oxygenated blood to the lungs / Right: Pumps oxygenated blood around the body"
    },
    answer: "b"
  },
  {
    id: 14,
    question: "The factor which most increases the risk of coronary heart disease is:",
    options: { a: "Family history", b: "Lack of exercise", c: "Obesity", d: "Smoking" },
    answer: "a"
  },
  {
    id: 15,
    question: "List in descending order the factors that will increase the risk of coronary heart disease.",
    options: {
      a: "Raised blood pressure, obesity, family history, age, previous history of cardio vascular problems, smoking, raised blood cholesterol, diabetes.",
      b: "Family history, age, previous history of cardio vascular problems, raised blood pressure, smoking, raised blood cholesterol, lack of exercise, diabetes.",
      c: "Family history, age, previous history of cardio vascular problems, raised blood pressure, smoking, raised blood cholesterol, lack of exercise, obesity, diabetes.",
      d: "Raised blood pressure, age, family history, previous history of cardio vascular problems, smoking, obesity, raised blood cholesterol, diabetes."
    },
    answer: "b"
  },
  {
    id: 16,
    question: "List in ascending order the factors that will increase the risk of coronary heart disease",
    options: {
      a: "Diabetes, raised blood cholesterol, smoking, previous history of cardio vascular problems, age, family history, obesity, raised blood pressure.",
      b: "Diabetes, lack of exercise, raised blood cholesterol, smoking, raised blood pressure, previous history of cardio vascular problems, age, family history.",
      c: "Diabetes, obesity, lack of exercise, raised blood cholesterol, smoking, raised blood pressure, previous history of cardio vascular problems, age, family history.",
      d: "Raised blood pressure obesity, family history, age, diabetes, raised blood cholesterol, smoking, previous history of cardio vascular problems."
    },
    answer: "b"
  },
  {
    id: 17,
    question: "List the symptoms of carbon monoxide poisoning",
    options: {
      a: "Ruddy complexion, headache, stomach cramps, nausea, lethargy.",
      b: "Difficulty in breathing, ruddy complexion, headache, stomach cramps, nausea, lethargy.",
      c: "Ruddy complexion, headache, nausea, giddiness, stomach cramps.",
      d: "Ruddy complexion, headache, tightness across the forehead, impaired judgement."
    },
    answer: "d"
  },
  {
    id: 18,
    question: "Why is it essential to ensure that the combustion heaters are serviceable?",
    options: {
      a: "To prevent carbon dioxide poisoning and possible fire.",
      b: "To prevent carbon dioxide poisoning, possible fire or explosion.",
      c: "To prevent carbon monoxide poisoning.",
      d: "To prevent carbon dioxide poisoning and possible fire."
    },
    answer: "c"
  },
  {
    id: 19,
    question: "The effects of smoking, particularly in relation to aviation are:",
    options: {
      a: "An early onset of hypoxia due to an apparent increase in altitude and a degradation of night vision",
      b: "An early onset of hypoxia due to an apparent increase in altitude.",
      c: "An early onset of hypoxia due to an apparent increase in altitude up to a maximum of 40,000 ft.",
      d: "An early onset of hypoxia due to an apparent increase in altitude with a resulting risk of anaemia"
    },
    answer: "a"
  },
  {
    id: 20,
    question: "Will smokers experience hypoxia at a lower or higher cabin altitude than non-smokers?",
    options: {
      a: "At a higher cabin altitude",
      b: "At a lower cabin altitude",
      c: "Both will experience hypoxia at approximately the same cabin altitude",
      d: "Smoking, although harmful in other ways, lessens the effects of hypoxia."
    },
    answer: "b"
  },
  {
    id: 21,
    question: "The outer, middle and inner ear are filled with:",
    options: { a: "Air, Air, Liquid", b: "Air, Liquid, Liquid", c: "Liquid, Air, Air", d: "Liquid, Liquid, Air" },
    answer: "a"
  },
  {
    id: 22,
    question: "What is the purpose of the Eustachian tube?",
    options: {
      a: "To pass sound waves across the middle ear to the Auditory nerve",
      b: "To allow ambient pressure to equalise on both sides of the ear drum",
      c: "To allow ambient pressure to equalise on the middle ear side of the ear drum",
      d: "To allow ambient pressure to equalise on both sides of the Vestibular apparatus"
    },
    answer: "b"
  },
  {
    id: 23,
    question: "What causes conductive deafness?",
    options: {
      a: "Damage to the outer ear",
      b: "Damage to the pinna",
      c: "Damage to the ossicles or the eardrum",
      d: "Damage to the middle ear"
    },
    answer: "c"
  },
  {
    id: 24,
    question: "What is noise induced hearing loss (NIHL)?",
    options: {
      a: "Loss of hearing due to damage to the ossicles",
      b: "Loss of hearing due to damage to the Vestibular apparatus",
      c: "Loss of hearing due to damage to the middle ear",
      d: "Loss of hearing due to damage to the cochlea"
    },
    answer: "d"
  },
  {
    id: 25,
    question: "On what does NIHL depend?",
    options: {
      a: "Both the intensity and duration of the noise above 100 dbs",
      b: "The duration of the noise above 100 dbs",
      c: "The duration of the noise above 110 dbs",
      d: "Both the intensity and duration of the noise above 90 dbs"
    },
    answer: "d"
  }
];

export const QUESTIONS_BY_SUBJECT: Record<string, Question[]> = {
  AGK: AGK_QUESTIONS,
  ALW: ALW_QUESTIONS,
  HP: HP_QUESTIONS,
};

export function getQuestionsForSubject(subjectId: string): Question[] {
  return QUESTIONS_BY_SUBJECT[subjectId] ?? [];
}

export const SUBJECT_NOTES: Record<string, { title: string; sections: { heading: string; points: string[] }[] }> = {
  AGK: {
    title: "Aircraft General Knowledge — Engines",
    sections: [
      {
        heading: "Four-Stroke Engine Cycle",
        points: [
          "The four strokes in order: Induction → Compression → Power → Exhaust",
          "The crankshaft completes TWO full revolutions per complete cycle",
          "The camshaft rotates at HALF engine speed (one revolution per cycle)",
          "During the power stroke, temperature and pressure DECREASE as gases expand",
        ]
      },
      {
        heading: "Valve Timing & Overlap",
        points: [
          "Valve overlap: both inlet and exhaust valves open simultaneously — measured in degrees of crankshaft rotation",
          "Valve overlap improves volumetric efficiency",
          "Valve overlap is CONSTANT regardless of RPM changes (built into cam profile)",
          "Inlet valve opens before TDC during exhaust stroke to induce more mixture into the cylinder",
          "The valve spring's purpose is to CLOSE the valve",
          "Two valve springs per valve: to reduce valve bounce",
          "Excessive valve clearance: valve opens LATE and closes EARLY",
        ]
      },
      {
        heading: "Engine Components",
        points: [
          "Reduction gear is fitted between the CRANKSHAFT and the PROPELLER",
          "IMEP (Indicated Mean Effective Pressure): effective working pressure during the power stroke",
          "Halving the volume of a gas approximately DOUBLES its pressure (Boyle's Law)",
          "Four-cylinder in-line engine: crank throws spaced 90° apart, firing order 1-3-4-2",
        ]
      },
      {
        heading: "Symptoms & Warnings",
        points: [
          "Blue exhaust smoke at normal operating temperature: worn or stuck piston rings (oil burning)",
          "Prolonged low RPM: contaminates SPARK PLUGS",
          "Starter Engaged Light remains on after start: SHUT DOWN IMMEDIATELY",
          "Back pressure decreases with altitude, reducing the rate of power output decline in normally aspirated engines",
        ]
      }
    ]
  },
  ALW: {
    title: "Air Law — Conventions, Registration & Licensing",
    sections: [
      {
        heading: "Key Conventions",
        points: [
          "Chicago Convention: the foundation of international civil aviation law",
          "Tokyo Convention: offences and acts committed ON BOARD an aircraft",
          "Rome Convention: damage to third parties (persons/property on the ground) caused by foreign aircraft",
          "Warsaw Convention: international carriage by air (liability)",
          "ICAO contracting states must notify ICAO of differences from Annex standards",
          "Annex 14: minimum specifications for aerodromes",
        ]
      },
      {
        heading: "Aircraft Registration",
        points: [
          "Certificate of Airworthiness validity: subject to the laws of the STATE OF REGISTRATION",
          "Structural integrity programme required for aircraft with MTOM greater than 5,700 kg",
          "Registration marks must NOT include: 5-letter international code signals, Q-code combinations, or distress/urgency signals",
          "Prohibited examples: XXX (distress), PAN (urgency), SOS, TTT",
          "Wing marking height: at least 50 cm",
          "Fuselage/tail marking height: at least 30 cm",
          "Registration mark assigned by State of Registry or Common Mark Registering Authority",
          "Common mark selected from ITU radio call signs allocated to ICAO",
        ]
      },
      {
        heading: "Licences",
        points: [
          "CPL(A) minimum age: 18 years",
          "CPL privilege: act as PIC of aeroplanes NOT in commercial air transport",
          "CPL privilege (also): act as co-pilot in commercial air transport",
          "ATPL(A) total hours required: 1,500 hours",
          "Simulator hours (ATPL): max 100 hours total, not more than 25 in a procedural flight trainer",
          "Night flying requirement for ATPL(A): 100 hours as PIC or co-pilot",
          "ATPL holders over 60: medical examination every 6 months (not 12)",
        ]
      }
    ]
  },
  HP: {
    title: "Human Performance & Limitations",
    sections: [
      {
        heading: "Respiratory Physiology",
        points: [
          "Atmospheric composition: Oxygen 21%, Nitrogen 78%, Other gases 1%",
          "Alveolar composition at sea level: O₂ ~14%, CO₂ ~5.3%",
          "At 10,000 ft: partial pressure of O₂ in lungs is approximately half that at sea level",
          "O₂ percentage in atmosphere is constant at all altitudes (21%); only partial pressure changes",
          "At 40,000 ft on 100% O₂: alveolar PO₂ equivalent to breathing air at 10,000 ft",
          "Breathing rate controlled by: carbonic acid / water vapour concentration in blood and lungs",
        ]
      },
      {
        heading: "Oxygen Transport",
        points: [
          "Oxygen is transported by haemoglobin in red blood cells",
          "First action on decompression above 10,000 ft: DON oxygen mask and check flow",
          "Left ventricle: pumps OXYGENATED blood around the body",
          "Right ventricle: pumps DEOXYGENATED blood to the lungs",
        ]
      },
      {
        heading: "Hypoxia",
        points: [
          "Initial sign of hypoxia: IMPAIRED JUDGEMENT (insidious — not always noticed)",
          "Cold increases susceptibility: shivering uses more energy → more O₂ consumed",
          "Smokers experience hypoxia at LOWER cabin altitude than non-smokers (COHb reduces O₂ carrying capacity)",
          "Smoking effects: early hypoxia onset AND degraded night vision",
        ]
      },
      {
        heading: "Other Hazards",
        points: [
          "Hyperventilation symptoms: hot/cold, anxious, dizzy, tingling fingertips, rapid breathing",
          "Carbon monoxide poisoning symptoms: ruddy complexion, headache, tightness across forehead, impaired judgement",
          "Faulty combustion heaters risk: carbon MONOXIDE poisoning (not CO₂)",
          "Highest risk factor for coronary heart disease: FAMILY HISTORY",
        ]
      },
      {
        heading: "Hearing & Ear Physiology",
        points: [
          "Outer ear: Air | Middle ear: Air | Inner ear: Liquid",
          "Eustachian tube: equalises pressure on BOTH sides of the eardrum",
          "Conductive deafness: damage to ossicles or eardrum",
          "Noise Induced Hearing Loss (NIHL): damage to the COCHLEA",
          "NIHL depends on: both INTENSITY and DURATION of noise above 90 dB",
        ]
      }
    ]
  }
};
