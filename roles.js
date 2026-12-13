/*
  ROLE SHAPE: settings and role library
  =====================================
  This is the only file you need to edit to change the layers or the roles.
  Edit the text between the quotes and the numbers, keep the commas and brackets,
  then save and upload to GitHub. The site updates within a minute or two.

  LAYERS run from the TIP of the pyramid (first) to the BASE (last).
  The base layer counts most in the match score.
  "left" and "right" are the two sides of each layer.

  ROLES: each number in "split" is the percentage of the LEFT side of that layer,
  in the same order as the layers. 0 = all right-hand side, 100 = all left-hand side.
  "pay" is a rough relative level from 0 (stipend) to 100 (highest in this list).
  To add a role, copy one whole { ... } block, paste it below the last one,
  and give it a new "id" (lowercase letters and hyphens only).

  UPDATED: change this date (year-month-day) whenever you edit the roles.
  It shows at the bottom of every page.
*/
window.ROLE_SHAPE = {
  updated: "2026-12-13",
  layers: [
    { id: "rt", left: "Research",     right: "Teaching" },
    { id: "oi", left: "Outside",      right: "Inside" },
    { id: "us", left: "Unstructured", right: "Structured" },
    { id: "at", left: "Alone",        right: "Team" },
    { id: "pt", left: "PC",           right: "Talking" },
    { id: "sm", left: "Sat down",     right: "On the move" }
  ],

  roles: [
    {
      id: "teaching-professor",
      name: "Teaching professor",
      split: [30, 55, 45, 45, 35, 50],
      pay: 65,
      summary: "Lectures, field courses and labs, with some research squeezed in around the teaching.",
      day: "A morning lecture, an afternoon snorkel survey with a class, then marking and course admin.",
      routes: "PhD usually expected; teaching experience as a TA or demonstrator helps a lot."
    },
    {
      id: "researcher",
      name: "PhD student or early-career researcher",
      split: [90, 15, 85, 80, 85, 85],
      pay: 20,
      summary: "Long stretches of independent, self-directed work on data, analysis and writing.",
      day: "Coding an analysis, reading papers, a lab meeting, then writing up a chapter.",
      routes: "A good undergraduate degree, research experience (REU, internships) and a supervisor who fits."
    },
    {
      id: "postdoc",
      name: "Postdoctoral researcher",
      split: [90, 25, 70, 65, 75, 75],
      pay: 40,
      summary: "A fixed-term research post after the PhD, building a publication record on a funded project.",
      day: "Running analyses, co-supervising a student, a project meeting, then drafting a paper.",
      routes: "A PhD in a related field; papers, coding and field or lab skills make you competitive."
    },
    {
      id: "research-fellow",
      name: "Research fellow",
      split: [90, 25, 85, 75, 75, 75],
      pay: 50,
      summary: "Independent research on your own funded idea, with freedom to set your own direction.",
      day: "Planning your own fieldwork, writing a paper, then a call with international collaborators.",
      routes: "PhD plus a strong track record; usually won through a competitive fellowship application."
    },
    {
      id: "research-professor",
      name: "Research professor",
      split: [90, 25, 70, 45, 65, 75],
      pay: 70,
      summary: "Leads a research group with little or no teaching, often funded by grants they win themselves.",
      day: "A lab meeting, reviewing a student's draft, then writing the next grant proposal.",
      routes: "PhD, postdoc experience and a record of winning research funding."
    },
    {
      id: "faculty",
      name: "Member of faculty (tenure-track professor)",
      split: [60, 25, 60, 50, 55, 70],
      pay: 75,
      summary: "Balances running a research group with teaching, grants, mentoring and university committees.",
      day: "A lecture, a lab meeting, a committee, then grant writing in the evening.",
      routes: "PhD and usually one or more postdocs; publications, funding and teaching experience."
    },
    {
      id: "dive-instructor",
      name: "Dive instructor",
      split: [5, 95, 30, 15, 10, 10],
      pay: 30,
      summary: "In the water most days, teaching set courses to groups of people.",
      day: "Kit checks, a pool session, two boat dives with students, then logbooks and gear wash.",
      routes: "Instructor certification (e.g. PADI IDC), plenty of logged dives, first aid."
    },
    {
      id: "government-officer",
      name: "Government marine officer",
      split: [40, 30, 25, 40, 70, 70],
      pay: 70,
      summary: "Policy, permits and monitoring programmes, mostly office-based with some field days.",
      day: "Reviewing a permit application, a stakeholder meeting, then planning next month's survey.",
      routes: "Degree in a relevant science; a master's helps. Local knowledge is valued."
    },
    {
      id: "conservation-charity",
      name: "Conservation charity project officer",
      split: [40, 55, 60, 35, 50, 50],
      pay: 35,
      summary: "A mix of fieldwork, outreach and project work, often juggling many hats.",
      day: "A volunteer beach clean, a grant report, then a call with a partner organisation.",
      routes: "Degree plus volunteering experience; project and grant skills matter as much as science."
    },
    {
      id: "aquarist",
      name: "Aquarist",
      split: [30, 20, 25, 50, 15, 15],
      pay: 35,
      summary: "Hands-on animal care, water quality and exhibits in a public aquarium.",
      day: "Feeding rounds, water testing, cleaning a tank, then a short talk to visitors.",
      routes: "Degree or diploma in marine biology or animal care; husbandry experience counts most."
    },
    {
      id: "environmental-consultant",
      name: "Environmental consultant",
      split: [75, 35, 35, 50, 70, 65],
      pay: 75,
      summary: "Impact assessments and surveys for clients, delivered to deadlines.",
      day: "Writing up a benthic survey for a coastal development, then a client call.",
      routes: "Degree plus a master's is common; survey skills, GIS and report writing."
    },
    {
      id: "science-communicator",
      name: "Science communicator or outreach educator",
      split: [15, 35, 55, 35, 45, 45],
      pay: 45,
      summary: "Turning science into stories, events and lessons for the public and schools.",
      day: "Running a school workshop, filming a short video, then planning an open day.",
      routes: "Science degree plus a portfolio: writing, video, social media or teaching."
    },
    {
      id: "fisheries-observer",
      name: "Fisheries observer",
      split: [85, 90, 25, 70, 20, 25],
      pay: 40,
      summary: "Weeks at sea on fishing vessels, recording catch and bycatch to set protocols.",
      day: "Sampling the haul on deck, measuring fish, logging data, then sleep and repeat.",
      routes: "Biology degree, observer training course, sea survival certificate."
    },
    {
      id: "research-technician",
      name: "Research technician",
      split: [85, 35, 25, 50, 45, 40],
      pay: 45,
      summary: "Keeping the science running: samples, instruments, lab and field support.",
      day: "Calibrating instruments, processing samples, then prepping kit for a field trip.",
      routes: "Degree plus practical lab or field skills; instrument and boat experience helps."
    },
    {
      id: "sea-going-technician",
      name: "Sea-going research technician",
      split: [80, 75, 20, 20, 35, 20],
      pay: 55,
      summary: "Running sampling gear and instruments on research cruises as part of a ship team.",
      day: "A CTD cast at dawn, filtering water samples, then troubleshooting a winch sensor.",
      routes: "Degree plus technical skills; sea time, electronics and a calm head in rough weather."
    },
    {
      id: "data-scientist",
      name: "Marine data scientist or GIS analyst",
      split: [85, 5, 50, 75, 95, 95],
      pay: 85,
      summary: "Building models, maps and dashboards from ocean data, almost entirely at a screen.",
      day: "Cleaning satellite data, building a habitat map, then a code review with the team.",
      routes: "Strong coding (R or Python), statistics and GIS; a master's helps."
    },
    {
      id: "policy-advisor",
      name: "Marine policy advisor",
      split: [60, 10, 45, 35, 55, 75],
      pay: 70,
      summary: "Using evidence to shape regulation and international agreements.",
      day: "Drafting a briefing paper, a meeting with officials, then reading new research.",
      routes: "Science degree plus policy experience or a policy master's; strong writing."
    },
    {
      id: "park-ranger",
      name: "Marine park ranger",
      split: [30, 85, 55, 45, 15, 15],
      pay: 40,
      summary: "Patrolling, monitoring and talking to visitors in protected areas.",
      day: "A boat patrol, checking mooring buoys, a reef survey, then a chat with fishers.",
      routes: "Degree or diploma, boat licence, dive certification and people skills."
    },
    {
      id: "school-teacher",
      name: "School science teacher",
      split: [5, 10, 15, 20, 15, 30],
      pay: 50,
      summary: "Teaching science to young people in a structured school timetable.",
      day: "Five lessons, a lunchtime club, then planning and marking.",
      routes: "Science degree plus a teaching qualification."
    }
  ]
};
