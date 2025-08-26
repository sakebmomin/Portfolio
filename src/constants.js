// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import BFDL from './assets/company_logo/bfdl.jpg';
//import agcLogo from './assets/company_logo/agc_logo.png';
//import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import siom from './assets/education_logo/sinhagad.png';
import bsi from './assets/education_logo/bsi.jpg';
import mahaLogo from './assets/education_logo/maha.webp';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import todoLogo from './assets/work_logo/todo.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      //{ name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      //{ name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      //{ name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      //{ name: 'GSAP', logo: gsapLogo },
      //{ name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      //{ name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      //{ name: 'Firebase', logo: firebaseLogo },
      //{ name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      //{ name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      //{ name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      //{ name: 'Postman', logo: postmanLogo },
     // { name: 'Compass', logo: mcLogo },
      //{ name: 'Vercel', logo: vercelLogo },
      //{ name: 'Netlify', logo: netlifyLogo },
      //{ name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: BFDL,
      role: "Trainee SE",
      company: "Bajaj Finserv",
      date: "June 2023 - June 2024",
      desc: "I am primary responsibility is to work with JSON data structures to facilitate data exchange between web servers and clients. my role involves parsing, manipulating, and generating JSON data within web applications and backend systems. I'll collaborate closely with frontend and backend developers, database administrators, and other stakeholders to ensure seamless data flow and integration across systems.",
      skills: [
        "JSON",
        "AEM",
        "JIRA",
        "Jenkins",
      ],
    },
    /*{
      id: 1,
      //img: agcLogo,
      role: "React js Developer Intrainship",
      company: "Tmoksha Technologies Pvt. Ltd",
      date: "Sep 2022 - Feb 2023",
      //desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },*/
    {
      id: 2,
      //img: newtonschoolLogo,
      role: "Frontend Intern",
      company: "Tmoksha Technologies Pvt. Ltd",
      date: "Sep 2022 - Feb 2023",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: siom,
      school: "Sinhgad Institute of Management, Pune",
      date: "2019 - 2022",
      grade: "8.01 CGPA",
      desc: "I have completed my Master's degree (MCA) in Computer Applications from Sinhgad Institute of Management Pune During my time at SIOM I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering.",
      degree: "Master of Computer Applications - MCA",
    },
    {
      id: 1,
      img: bsi,
      school: "Dr. Bapuji Salonkhe Institute, Kolhapur",
      date: "2016 - 2019",
      grade: "60%",
      desc: "I completed my Bachelor's degree in Computer Science (B.Sc.) from Dr. Bapuji Salonkhe Institute, Kolhapur Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time  College allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Science - BSC (Computer Science)",
    },
    {
      id: 2,
      img: mahaLogo,
      school: "Vivekanand College, Kolhapur",
      date: "2015 - 2016",
      grade: "55%",
      desc: "I completed my class 12 education from Vivekanand College, Kolhapur, under the Maharashtra board, where I studied Physics, Chemistry, and Mathematics (PCM)",
      degree: "Maharashtra Board(XII)",
    },
    {
      id: 3,
      img: mahaLogo,
      school: "Private High School, Kolhapur",
      date: "2013 - 2014",
      grade: "63%",
      desc: "I completed my class 10 education from Private High School, Kolhapur, under the Maharashtra board.",
      degree: "Maharashtra Board(X)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GitHub Profile Finder",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/sakebmomin/GitHub_Finder",
      webapp: "https://githubprofilefinder-gamma.vercel.app/",
    },
    
    {
      id: 1,
      title: "E-com WebSite",
      description:
        " The e-commerce website project aims to develop a robust online platform where users can browse,search,   and purchase products conveniently. The website will provide a seamless shopping experience,offering a wide range of products across various categories.",
      image: cmLogo,
      tags: ["React JS", "API", "Redux", "CSS", "Javascript"],
      github: "https://github.com/sakebmomin/Ecom-Website",
      webapp: "https://ecom-website-snowy.vercel.app/",
    },
    {
      id: 2,
      title: "Todo List",
      description:
        "The aim of creating a to-do list is to organize tasks and improve productivity by providing a clear overview of what needs to be done.",
      image: todoLogo,
      tags: ["React JS",, "HTML", "CSS", "Javascript"],
      github: "https://github.com/sakebmomin/ToDolist",
      webapp: "",
    },
  ];  