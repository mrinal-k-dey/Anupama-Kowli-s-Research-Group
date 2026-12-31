/*
  TEAM PAGE: everyone's name, photo, CV and links.

  Change a photo      Put the new picture in photos/team and write its name in "photo".
                      Or give it the same name as the old picture and replace the old file.
  Add a person        Copy one block from { to }, paste it below, and change the text.
                      Put a comma between two blocks.
  Remove a person     Delete their block.
  Move to alumni      Cut the block and paste it inside "alumni".
  No photo yet        Write photo: ""   (their initials are shown instead)
  No LinkedIn, etc.   Write linkedin: "" or scholar: ""   (the button is hidden)
  Personal website    Add a line website: "https://..." after scholar (only if they have one)
  CV                  One picture for each page, in order. No CV: write cv: []

  Capital and small letters in file names must match exactly.
*/
window.TEAM = {

  professor: {
    photo: "photos/team/anupama-kowli.webp",
    cv: [
      "cvs/anupama-kowli/page-1.webp",
      "cvs/anupama-kowli/page-2.webp",
      "cvs/anupama-kowli/page-3.webp",
      "cvs/anupama-kowli/page-4.webp",
      "cvs/anupama-kowli/page-5.webp"
    ]
  },

  postdocs: [
    {
      name: "Chandransh Singh",
      role: "Postdoctoral Fellow",
      interests: "Electricity markets, AI-based forecasting, optimization, microgrids.",
      photo: "photos/team/chandransh-singh.webp",
      cv: [
        "cvs/chandransh-singh/page-1.webp",
        "cvs/chandransh-singh/page-2.webp",
        "cvs/chandransh-singh/page-3.webp"
      ],
      linkedin: "https://www.linkedin.com/in/chandransh-singh-77b608405/",
      scholar: "https://scholar.google.com/citations?user=asMWspgAAAAJ&hl=en"
    },
    {
      name: "Prashant Khare",
      role: "Postdoctoral Fellow",
      interests: "Microgrids, wide-area measurement systems, real-time power system simulation.",
      photo: "photos/team/prashant-khare.webp",
      cv: [
        "cvs/prashant-khare/page-1.webp",
        "cvs/prashant-khare/page-2.webp",
        "cvs/prashant-khare/page-3.webp"
      ],
      linkedin: "",
      scholar: ""
    }
  ],

  students: [
    {
      name: "Deepti Shakya",
      role: "PhD Student",
      interests: "Smart meter data analytics.",
      photo: "photos/team/deepti-shakya.webp",
      cv: [
        "cvs/deepti-shakya/page-1.webp",
        "cvs/deepti-shakya/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/deepti-shakya-9a9916a9/",
      scholar: "https://scholar.google.com/scholar?q=%22Deepti%20Shakya%22%20IIT%20Bombay"
    },
    {
      name: "Henil Shah",
      role: "PhD Student",
      interests: "Analog-digital hybrid computation, embedded control, power electronics.",
      photo: "photos/team/henil-shah.webp",
      cv: [
        "cvs/henil-shah/page-1.webp"
      ],
      linkedin: "https://www.linkedin.com/in/henil-shah-3a958b184/",
      scholar: "https://scholar.google.com/citations?hl=en&user=YHwj7yIAAAAJ"
    },
    {
      name: "Aditya Somawanshi",
      role: "PhD Student",
      interests: "Heat pumps, HEMS, thermal storage.",
      photo: "photos/team/aditya-somawanshi.webp",
      cv: [
        "cvs/aditya-somawanshi/page-1.webp"
      ],
      linkedin: "https://www.linkedin.com/in/aditya-somawanshi-052512104/",
      scholar: "https://scholar.google.com/scholar?q=%22Aditya%20Somawanshi%22%20IIT%20Bombay"
    },
    {
      name: "Gopalji Kalojiya",
      role: "PhD Student",
      interests: "Community energy sharing, peer-to-peer markets.",
      photo: "photos/team/gopalji-kalojiya.webp",
      cv: [
        "cvs/gopalji-kalojiya/page-1.webp",
        "cvs/gopalji-kalojiya/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/gopal-kalojiya-a77130178/",
      scholar: "https://scholar.google.com/citations?hl=en&user=-Yy9ZkUAAAAJ"
    },
    {
      name: "Mrinal Kanti Dey",
      role: "PhD Student",
      interests: "Battery degradation, HEMS, cooling demand response.",
      photo: "photos/team/mrinal-kanti-dey.webp",
      cv: [
        "cvs/mrinal-kanti-dey/page-1.webp",
        "cvs/mrinal-kanti-dey/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/mrinal-kanti-dey-4a685b15b/",
      scholar: "https://scholar.google.com/citations?hl=en&user=c0cYZTwAAAAJ",
      website: "https://mrinal-k-dey.github.io/"
    },
    {
      name: "Ojo Patrick Duke",
      role: "PhD Student",
      interests: "Thermal comfort, smart buildings, occupancy modelling.",
      photo: "photos/team/ojo-patrick-duke.webp",
      cv: [
        "cvs/ojo-patrick-duke/page-1.webp",
        "cvs/ojo-patrick-duke/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/ojo-patrick-duke-1a30a365/",
      scholar: "https://scholar.google.com/citations?hl=en&user=lrlrNDcAAAAJ"
    },
    {
      name: "Pradeep Surwase",
      role: "PhD Student",
      interests: "",
      photo: "photos/team/pradeep-surwase.webp",
      cv: [],
      linkedin: "https://www.linkedin.com/in/pradeep-surwase-b27a3873/",
      scholar: "https://scholar.google.com/scholar?q=%22Pradeep%20Surwase%22%20IIT%20Bombay"
    },
    {
      name: "Archit Khurana",
      role: "PhD Student",
      interests: "Smart buildings, battery health estimation, embedded systems.",
      photo: "photos/team/archit-khurana.webp",
      cv: [
        "cvs/archit-khurana/page-1.webp",
        "cvs/archit-khurana/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/archit-khurana-804736206/",
      scholar: "https://scholar.google.com/scholar?q=%22Archit%20Khurana%22%20IIT%20Bombay"
    },
    {
      name: "Pallavi Omkar Buwa",
      role: "PhD Student",
      interests: "EV impact assessment, life-cycle emissions.",
      photo: "photos/team/pallavi-omkar-buwa.webp",
      cv: [
        "cvs/pallavi-omkar-buwa/page-1.webp"
      ],
      linkedin: "https://www.linkedin.com/in/pallavi-joshi-buwa-75954696/",
      scholar: "https://scholar.google.com/scholar?q=%22Pallavi%20Omkar%20Buwa%22%20IIT%20Bombay"
    },
    {
      name: "Sri Sankaran",
      role: "PhD Student",
      interests: "",
      photo: "photos/team/sri-sankaran.png",
      cv: [],
      linkedin: "https://www.linkedin.com/in/aryn24-li/",
      scholar: "https://scholar.google.com/scholar?q=%22Sri%20Sankaran%22%20IIT%20Bombay"
    },
    {
      name: "Neyigapula Manohar",
      role: "B.Tech Student",
      interests: "AC system modelling, battery sizing and placement.",
      photo: "photos/team/neyigapula-manohar.webp",
      cv: [
        "cvs/neyigapula-manohar/page-1.webp",
        "cvs/neyigapula-manohar/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/neyigapula-manohar-581205281/",
      scholar: "https://scholar.google.com/scholar?q=%22Neyigapula%20Manohar%22%20IIT%20Bombay"
    },
    {
      name: "Ayushmaan Singh",
      role: "EIP Student, NIT Surat and IIT Bombay",
      interests: "Smart grids, EV battery diagnostics, embedded systems.",
      photo: "photos/team/ayushmaan-singh.png",
      cv: [
        "cvs/ayushmaan-singh/page-1.webp",
        "cvs/ayushmaan-singh/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/ayushmaan-singh-343bb92b0/",
      scholar: "https://scholar.google.com/scholar?q=%22Ayushmaan%20Singh%22%20IIT%20Bombay"
    },
    {
      name: "Ragini Singh",
      role: "PhD Student",
      interests: "EV impact assessment, renewable energy integration, energy policy.",
      photo: "photos/team/ragini-singh.webp",
      cv: [
        "cvs/ragini-singh/page-1.webp",
        "cvs/ragini-singh/page-2.webp"
      ],
      linkedin: "https://www.linkedin.com/in/ragini-singh-8b35b1357/",
      scholar: "https://scholar.google.com/scholar?q=%22Ragini%20Singh%22%20IIT%20Bombay"
    }
  ],

  alumni: [
    {
      name: "Joel Jose",
      role: "PhD Graduate",
      interests: "Distribution systems, reliability, optimization.",
      photo: "photos/team/joel-jose.webp",
      cv: [],
      linkedin: "https://www.linkedin.com/in/joeljoseiitb/",
      scholar: "https://scholar.google.co.in/citations?user=1mh3uBwAAAAJ&hl=en",
      website: "https://joel-jose.github.io/"
    },
    {
      name: "Raj Raviraj",
      role: "PhD Graduate",
      interests: "Power systems, optimization.",
      photo: "photos/team/raj-raviraj.webp",
      cv: [],
      linkedin: "https://www.linkedin.com/in/raj-raviraj/",
      scholar: "https://scholar.google.com/scholar?q=%22Raj%20Raviraj%22%20IIT%20Bombay"
    },
    {
      name: "Siddhant Vibhute",
      role: "PhD Graduate",
      interests: "HEMS, demand response, optimization.",
      photo: "photos/team/siddhant-vibhute.webp",
      cv: [],
      linkedin: "https://www.linkedin.com/in/siddhant-vibhute/",
      scholar: "https://scholar.google.com/citations?hl=en&user=o9Cnsu0AAAAJ"
    },
    {
      name: "Vighnesh Pawaskar",
      role: "Project Research Associate",
      interests: "Industrial AI, signal processing, anomaly detection.",
      photo: "photos/team/vighnesh-pawaskar.webp",
      cv: [],
      linkedin: "https://www.linkedin.com/in/vighnesh-pawaskar/",
      scholar: ""
    }
  ],

  staff: [
    {
      name: "Harshala S Ramane",
      photo: "photos/team/harshala-s-ramane.png",
      linkedin: ""
    }
  ]

};
