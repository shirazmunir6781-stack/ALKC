export type DocumentedProjectEntry = {
  title: string;
  location?: string;
  details?: string[];
  featured?: boolean;
};

export type DocumentedProjectGroup = {
  period: string;
  note?: string;
  entries: DocumentedProjectEntry[];
};

export const documentedProjectGroups: DocumentedProjectGroup[] = [
  {
    period: "PRE-2010 — FOUNDING ERA (1990 – 2000s)",
    note: "Note: These projects are undated in company records but were completed between 1990 and the late 2000s.",
    entries: [
      { title: "UAE Embassy — Washington DC, USA", featured: true, details: ["Client: Ministry of Foreign Affairs, Abu Dhabi", "Scope: Custom mahogany wooden furniture — office tables, meeting tables, cupboards", "Finish: PU Lacquer", "International Government Commission"] },
      { title: "H.E. Sheikh Hazza Bin Zayed Palace", location: "Abu Dhabi", featured: true, details: ["Scope: Basement, service wing & accommodation", "Consultant: GEC / Target Engineers", "Royal Residence"] },
      { title: "Heritage Club Abu Dhabi", details: ["Contractor: Amana Steel / PWD"] },
      { title: "28 Villa Complex", details: ["Consultant: National Cement Factory", "Contractor: Al Tameer Gen. Cont. Dabai"] },
      { title: "Villa Al Suwaidi", location: "Abu Dhabi", details: ["Consultant: Hindsat Al Amara", "Contractor: Al Maoji Gen. Cont."] },
      { title: "Villa Al Khamees", location: "Abu Dhabi", details: ["Consultant: National Consultant", "Contractor: Al Sultan Gen. Cont."] },
      { title: "30 Villas — Al Khazna", location: "Abu Dhabi", details: ["Consultant: Al Khaleej Consultant", "Contractor: Darbco Gen. Cont."] },
      { title: "Delux 8 Villa Complex", location: "Abu Dhabi", details: ["Consultant: Al Bayati Consultant", "Contractor: Mazcot"] },
      { title: "Villa Al Darmaki", location: "Abu Dhabi", details: ["Consultant: Al Bayan Consultant", "Contractor: Al Showeihat Gen. Cont."] },
      { title: "30 Villas — Shahama (PWD)", location: "Abu Dhabi", details: ["Consultant: Al Khaleej Consultant", "Contractor: Al Hadi Gen. Cont. Co"] },
      { title: "40 Villas — Sweihan (PWD)", location: "Abu Dhabi", details: ["Consultant: Al Jazeera Consultant", "Contractor: Al Hadi Gen. Cont. Co"] },
      { title: "Boys School — Samha (PWD)", location: "Abu Dhabi", details: ["Consultant: PWD", "Contractor: Al Salmee Trasn. & Cont."] },
      { title: "Umar Bin Abdull Aziz School (PWD)", location: "Abu Dhabi", details: ["Consultant: Al Muqam Consultant", "Contractor: Lootha Build. & Cont. Co"] },
      { title: "Zyed Secondary School (PWD)", location: "Abu Dhabi", details: ["Consultant: Al Muqam Consultant", "Contractor: Al Hadi Gen. Cont. Co"] },
      { title: "Abu Dhabi Indian School", location: "Abu Dhabi", details: ["Consultant: Dastoor Consultant", "Contractor: Ginco"] },
      { title: "Ume Habiba School (PWD)", location: "Abu Dhabi", details: ["Consultant: University Consultant", "Contractor: Lootha Build. & Cont. Co"] },
      { title: "Boys School — Manama (PWD)", location: "Abu Dhabi", details: ["Consultant: Al Muqam Consultant", "Contractor: Lootha Build. & Cont. Co"] },
      { title: "Al Nahda Girls High School (PWD)", location: "Abu Dhabi", details: ["Consultant: University Consultant", "Contractor: Lootha Build. & Cont. Co"] },
      { title: "Boys School Between Two Bridges (PWD)", location: "Abu Dhabi", details: ["Consultant: Continental Consultant", "Contractor: Lootha Build. & Cont. Co"] },
      { title: "Boys School — Shahama (PWD)", location: "Abu Dhabi", details: ["Consultant: City Consultant", "Contractor: Lootha Build. & Cont. Co"] },
      { title: "Mosque Al Bahia — No. 1", location: "Abu Dhabi", details: ["Consultant: Al Burj Consultants", "Contractor: APCC"] },
      { title: "Mosque Al Bahia — No. 2", location: "Abu Dhabi", details: ["Consultant: Al Burj Consultants", "Contractor: APCC"] },
      { title: "Mosque At Shawamekh", location: "Abu Dhabi", details: ["Consultant: Al Burj Consultants", "Contractor: Al Lythani Gen. Cont."] },
      { title: "8 Delux Villas Complex", location: "Abu Dhabi", details: ["Contractor: Mazcot (Al Mazroui Construction Co.)", "Consultant: Al Bayati"] },
      { title: "Private Villa — Mr. Ibrahim Nasir", location: "Abu Dhabi", details: ["Contractor: Mazcot (Al Mazroui Construction Co.)", "Consultant: Al Bayati"] },
      { title: "Commercial Building — Mr. Abdulla Al Hashmi", location: "Abu Dhabi", details: ["Contractor: Al Khateeb Gen. Contracting Co. LLC", "Consultant: Al Wasti Consultant Engineering"] },
      { title: "4 Villas — Mr. Jumma Al Sheikh", location: "Abu Dhabi", details: ["Contractor: Al Khateeb Gen. Contracting Co. LLC", "Consultant: Al Suwaidi"] },
      { title: "Private Villa — Mr. Abdulla Al Khameri", location: "Abu Dhabi", details: ["Contractor: Mazcot (Al Mazroui Construction Co.)", "Consultant: Al Bayati"] },
      { title: "4 Villas — Mr. Darmaki", location: "Abu Dhabi", details: ["Contractor: Al Showeihat Gen. Contracting Co. LLC"] },
      { title: "Commercial Building — Mr. Abdul Latif Hezem Al Shamsi", location: "Abu Dhabi", details: ["Contractor: Al Showeihat Gen. Contracting Co. LLC", "Consultant: Al Manhal Consultant Engineering"] },
      { title: "Commercial Building — Mr. Saleh Ghanem Abdullah Al Naimi", location: "Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: Al Showeihat Gen. Contracting Co. LLC", "Consultant: Al Manhal Consultant Engineering"] },
      { title: "10 Villas Complex — Mr. Alan Khalifa Al Qubaisi", location: "Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: Al Showeihat Gen. Contracting Co. LLC", "Consultant: Inovators Consultant Engineering"] },
      { title: "15-Floor Commercial Building — Mr. Saeed Khalfan Matar Saeed", location: "Murror Road, Abu Dhabi", details: ["Contractor: ACTCO Contracting Co.", "Consultant: Makan Consultant Engineering"] },
      { title: "Shopping Mall — Madinat-l-Zayed City", location: "Plot C-57, Abu Dhabi", details: ["Contractor: Al Haddi Contracting Co. LLC"] },
      { title: "Lulu Hypermarket — Baniyas", location: "Abu Dhabi", details: ["Contractor: Al Haddi Contracting LLC Abu Dhabi", "Consultant: Al Arabi International Bureau"] },
      { title: "Al Khawarizmi International College — Decor Work", location: "Abu Dhabi", details: ["Consultant: Bairut Engineering & Consultancy"] },
    ],
  },
  {
    period: "2010",
    entries: [
      { title: "3 Villas — Mr. Ismail Abdullah Ismail", location: "Z-21, Plot 31, Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: Byblos Gen. Contracting Co. LLC", "Consultant: Dibajeh Architects and Engineers"] },
      { title: "4 Villas — Mr. & Mrs. Hassan Jasin Ahmed Al Hamadi", location: "P-100, Z-22, Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: Bait Al Nokhda Cont. Gen. Maint.", "Consultant: Al Bayan Consultant & Engineers"] },
    ],
  },
  {
    period: "2013",
    entries: [
      { title: "Residential Building — Mr. Hadi Hamad H Al Mansouri", location: "E-12, P203, Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: AL Aqsa Eyes Gen. Contracting Co. LLC", "Consultant: American Consultant Office"] },
    ],
  },
  {
    period: "2013 / 2014",
    entries: [
      { title: "2 Villas — Mr. Hadi Hamad H Al Mansouri", location: "Sector P-36A/62, S-W/18, Manazeer, Abu Dhabi", details: ["Contractor: AL Aqsa Eyes Gen. Contracting Co. LLC", "Consultant: American Consultant Office"] },
    ],
  },
  {
    period: "2016 / 2017",
    entries: [
      { title: "Villa — Mr. Hamad Sari Ahmed Eissa Al Mazroui", location: "Sector E-48, Plot C81, Abu Dhabi", details: ["Contractor: Al Sari Contracting & Gen. Maint. Est.", "Consultant: AL Torath International Eng. Consultants"] },
      { title: "Villa — Mr. Qais Saleh Musa Sultan Al Junaibi", location: "Sector SHS23, Plot 966", details: ["Contractor: Incorporated Consulting Eng. Dubai", "Consultant: Bin Shaker Contracting & Gen. Maint."] },
    ],
  },
  {
    period: "2016 / 2018",
    entries: [
      { title: "Private Villa — Mr. Eid Muhammad Mutaib Al Muhairbi", location: "Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: Reem Abu Dhabi Gen. Contracting", "Consultant: Bin Shaker Contracting & Gen. Maint."] },
    ],
  },
  {
    period: "2017 / 2018",
    entries: [
      { title: "Commercial Building — Mr. Hammed Mohammed Saeed", location: "ME 10, Plot C134, Muhammad Bin Zayed, Abu Dhabi", details: ["Contractor: Showeihat Gen. Contracting LLC", "Consultant: AL Masoudi Consultant Engineers"] },
      { title: "Villa — Sultan Ali Ibrahim Al Mansouri", location: "Sector EB10A, Plot 59, Abu Dhabi", details: ["Contractor: Adnan Saffarini", "Consultant: Euro Asia Contracting & Gen. Maintenance"] },
      { title: "Private Villa — Mr. Omer Muhammad Abdullah Ahmad Al Mazroui", location: "Sila, Abu Dhabi", details: ["Contractor: Desert Palace Gen. Contracting & Maint. LLC", "Consultant: Kunooz Engineering and Consultant"] },
    ],
  },
  {
    period: "2017 / 2019",
    entries: [
      { title: "Villa — Salmeen Hamoud Salmeen AL Mansouri", location: "Sector E-48, Bid Al Mutawa, Plot 86, Abu Dhabi", details: ["Contractor: Desert Palace Gen. Contracting & Maint. LLC", "Consultant: Design Kingdom Engineering Consultant (DK)"] },
    ],
  },
  {
    period: "2018 / 2019",
    entries: [
      { title: "6 Villas Complex — Mr. Zayed Al Salmeen Al Mazroui", location: "Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: Al Khaleej Super Contr. Co", "Consultant: Jumairah International Consultants"] },
      { title: "3 Villas — Mr. Khalifa Mohammad Thani Al Romaithi", location: "Abu Dhabi", details: ["Contractor: Al Khaleej Super Contr. Co / Spartans General Contracting & Maintenance LLC", "Consultant: Sahil Engineering Consultant"] },
      { title: "Residential Villa — Mr. Saeed Mohammad Hamed AL Mazroui", location: "Abu Dhabi", details: ["Contractor: Al Darmaki", "Consultant: Hanover Consultant & Engineering"] },
      { title: "Villa — Mr. Eisa Ibrahim Jasim Al Hosani", location: "Sector 21, Plot 9, Muhammad Bin Zayed City", details: ["Contractor: Adnan Saffarini", "Consultant: Al Isra Engineering Consultancy"] },
    ],
  },
  {
    period: "2019",
    entries: [
      { title: "Private Villa — Mr. Sari Mubarak Salam Saeed Al Mansouri", location: "Plot 5, Sector 21, Madinat Zayed West, Abu Dhabi", details: ["Contractor: City Al Dar Contracting", "Consultant: Safeer Engineering Consulting"] },
      { title: "Private Villa — Mr. Ahmed Sultan AL Dhahri", location: "SW13, Plot 41, Khalifa City, Abu Dhabi", details: ["Contractor: Sumoor General Contracting"] },
    ],
  },
  {
    period: "2020",
    entries: [
      { title: "4 Villas — Mr. Ahmed Mubarak", location: "E-12, P203, Muhammad Bin Zayed City, Abu Dhabi" },
      { title: "Private Villa — Mr. Muhammad Saleh Abdul Aziz Ali Al Hamadi", location: "Madinat Riad, Sector RD31, Plot 737", details: ["Contractor: Al Enma Engineering & Gen. Contracting Est.", "Consultant: Arcades Engineering & Consultancy"] },
    ],
  },
  {
    period: "2020 / 2021",
    entries: [
      { title: "Private Villa — Mr. Muhammad Khalfan Saif Al Mazroui", location: "Al Ain, UAE", details: ["Contractor: Najmat Al Bawadi Gen. Contracting & Maint.", "Consultant: Mahdi Eng. Consult."] },
    ],
  },
  {
    period: "2021",
    entries: [
      { title: "Private Villa — Mr. Aqeel Mohammad Shreef Al Khoori", location: "Khalifa City, Plot 15, Sector SE40, Abu Dhabi", details: ["Contractor: Al Mumtaz General Contracting Co.", "Consultant: Sahil Engineering & Consultants"] },
    ],
  },
  {
    period: "2021 / 2022",
    entries: [
      { title: "Private Villa — Mr. Hamad Sari Ahmed Eisa Al Mazroui", location: "Sector E-38, Plot 80, Abu Dhabi Island", details: ["Contractor: Al Sari Contracting & Gen. Maintenance Est.", "Consultant: Plaza Engineering Consultant"] },
      { title: "Private Villa — Mr. Ali Faris Sari Ahmed Al Mazrouie", location: "Sector EB2_01, Plot 36, Baniyas, Abu Dhabi", details: ["Contractor: Hot Line Contracting & Gen. Maintenance Co. LLC", "Consultant: Arc. Tech Consultants"] },
      { title: "Private Villa — Mr. Ali Nakhaira M. Al Shamsi", location: "Muhammad Bin Zayed City, Abu Dhabi", details: ["Contractor: Eshraquet Al Mostakbal Gen. Cont.", "Consultant: VR Architects Eng. Consultancy"] },
      { title: "Private Villa — Mr. Rashid", location: "Between Two Bridges, Abu Dhabi", details: ["Contractor: Bait Al Nokhda Cont. & Gen. Maintenance Co."] },
      { title: "Private Villa — Mr. Obaid Ibrahim Helal Al Zaabi", location: "Plot 32, Sector 138, Riyadh City, Abu Dhabi", details: ["Contractor: Bait Al Nokhda Cont. & Gen. Maintenance Co.", "Consultant: AL Sameh Engineering and Consulting"] },
    ],
  },
  {
    period: "2022 / 2023",
    entries: [
      { title: "Private Villa — Mr. Hussain Jaffer Abdul Aziz Baqar Al Obaeidli", location: "Madinat Riaz, Abu Dhabi", details: ["Contractor: Bait Al Nokhda Cont. & Gen. Maintenance Co.", "Consultant: Al Khabeer Engineering Consultancy"] },
      { title: "Private Villa — Mr. Salem Ali Salem M. AlMaskri", location: "Zone SE45, Plot 276 (V271), Khalifa City, Abu Dhabi", details: ["Contractor: Bait Al Nokhda Cont. & Gen. Maintenance Co.", "Consultant: Master Plan Engineering Consultancy LLC"] },
    ],
  },
  {
    period: "2023 / 2024",
    entries: [
      { title: "Private Villa — Mr. Mahmood Abdul Rahim Khouri", location: "Khalifa City, Plot 109, Sector S19, Maqta, Abu Dhabi", details: ["Contractor: Diwan Real Estate LLC", "Consultant: Beirut Engineering Consulting Bureau"] },
      { title: "4 Villas — Mr. Mater Al Mansouri", location: "Muhammad Bin Zayed (Bada Zayed), Abu Dhabi", details: ["Contractor: Flying Saucer General Contracting"] },
      { title: "Private Villa", location: "Zone SE36, Plot 342, Shamkha, Abu Dhabi", details: ["Contractor: Haboob Al Rabei General Contracting", "Consultant: Tanwen Engineering Consultant"] },
      { title: "Private Villa — Mr. Yahya", location: "Sector EB2_01, Plot 35, East Baniyas, Abu Dhabi", details: ["Contractor: Toledo Contracting & General Maintenance", "Consultant: Auto CAD Engineering Consultants"] },
    ],
  },
  {
    period: "2024",
    entries: [
      { title: "Private Villa — Mr. Saeed Mohammad Saeed Rashed Al Saadi", location: "Bida Mutawa, Abu Dhabi", details: ["Contractor: Desert Palace General Contracting & Gen. Maintenance", "Consultant: Firas Engineering Consultancy"] },
    ],
  },
  {
    period: "2024 / 2025",
    entries: [
      { title: "Villa — Mr. Naser Majed Rashid Al Mansouri", location: "Ghayathi, Abu Dhabi", details: ["Contractor: Desert Palace General Contracting & Gen. Maintenance", "Consultant: Firas Engineering Consultancy"] },
      { title: "Private Villa — Mr. Abdul Rahman", location: "Sector SH35, Plot 417, Madinat Al Shamkha Reman 2", details: ["Contractor: Helium General Contracting", "Consultant: Al Masar Engineering Consultants"] },
      { title: "Private Villa — Mr. Mur Al Kendi", location: "Zayed City, Abu Dhabi", details: ["Contractor: Pro Civil General Contracting LLC"] },
      { title: "Private Villa — Mr. Ahmed Al Hamadi", location: "Khalifa Sector MSH25, Plot 10, Shakhboot City, Abu Dhabi", details: ["Contractor: Mazaya Al Muthihida Construction Engineering LLC", "Consultant: Arcol. Engineering Construction & Interior Design LLC"] },
      { title: "Private Villa — Mr. Saeed Mohammad Saeed Rashed Al Saadi", location: "SH36, Plot 440, Al Shamkha, Abu Dhabi", details: ["Contractor: Mazaya Al Muthihida Construction Engineering LLC", "Consultant: Auto CAD Engineering Consultancy"] },
    ],
  },
  {
    period: "2024 / 2026",
    entries: [
      { title: "Private Villa — Mr. Saeed Bakheet Saeed Eisa Al Falahi", location: "Plot 10A, Zone Khalifa City, Sector SE34, Abu Dhabi", details: ["Contractor: Al Massi Planner General Contracting LLC", "Consultant: Liwan Gulf Engineering Consultancy"] },
    ],
  },
  {
    period: "2025 / 2026",
    entries: [
      { title: "Private Villa — Mr. Mohammad Ahmed Damina Al Mansouri", location: "Bada Zayed, Abu Dhabi", details: ["Contractor: Mohammad Al Mazroei General Contracting"] },
      { title: "Private Villa — Mr. Salam Ali Al Mohairi Al Mazroui", location: "Sector 13, MZE6, Abu Dhabi", details: ["Contractor: City Al Dar General Contracting", "Consultant: Arcal Consulting Architect & Engineering"] },
    ],
  },
];
