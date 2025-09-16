export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const hackathons = [
  {
    id: 1,
    title: "Hackmivo AI Hackathon 2025",
    date: "June 2025",
    desc: "Hackmivo AI is a powerful tool built in just 8 hours that effortlessly converts user prompts into dynamic, presentation-ready slides.",
    images: [
      "/assets/hackethons/hackmivo-arjun.jpg",
      "/assets/hackethons/hackmivo-ids.jpg",
      "/assets/hackethons/hackmivo-award.jpg",
      "/assets/hackethons/hackmivo-group.jpg",
      "/assets/hackethons/Certificate.jpg",
      "/assets/hackethons/hackmivo.jpg",
    ],
    technologies: ["React", "TailwindCSS", "APIs", "HTML2PDF"],
    award: "Award 100 joules coins.",
  },
  {
    id: 2,
    title: "LackCity Univercity Hackathon 2025",
    date: "April 2025",
    desc: "Rozgar Setu is a platform developed in 36 hours to connect daily wage workers with nearby job opportunities quickly and efficiently.",
    images: [
      "/assets/hackethons/lakecity1.jpg",
      "/assets/hackethons/lakecity2.jpg",
      "/assets/hackethons/lakecity3.jpg",
      "/assets/hackethons/lakecity4.jpg",
      "/assets/hackethons/lakecity5.jpg",
    ],
    technologies: ["Next.js", "TailwindCSS", "API's", "Supabase"],
    award: "",
  },
  {
    id: 3,
    title: "Smart India Hackathon 2024",
    date: "June 2024",
    desc: "Developed an Air quality monitoring system",
    images: [
      "/assets/hackethons/sih242.jpg",
      "/assets/hackethons/sih243.jpg",
      "/assets/hackethons/sih244.jpg",
      "/assets/hackethons/sih245.jpg",
      "/assets/hackethons/sih24.jpg",
    ],
    technologies: ["Python", "TensorFlow", "React", "Node.js"],
    award: "1st Place in Sustainability Category",
  },
  {
    id: 4,
    title: "Natinal Level Science-Exebution 2024",
    date: "December 2024",
    desc: "Built a platform to monitor real-time AQI levels at room-level precision using sensor data.",
    images: [
      "/assets/hackethons/Nationallevel1.jpg",
      "/assets/hackethons/Nationallevel2.jpg",
      "/assets/hackethons/Nationallevel3.jpg",
      "/assets/hackethons/scienceexebution.jpg",
      "/assets/hackethons/scienceexebution1.jpg",
      "/assets/hackethons/scienceexebution2.jpg",
      "/assets/hackethons/scienceexebution3.jpg",
    ],
    technologies: ["React", "Tailwind", "Node.js", "Express.js", "Firebase"],
    award: "",
  },
  {
    id: 5,
    title: "Smart India Hackathon 2023",
    date: "December 2023",
    desc: "Developed a platform where students can showcase projects, find mentors, and collaborate on real-world innovations.",
    images: [
      "/assets/hackethons/sih231.jpg",
      "/assets/hackethons/sih232.jpg",
      "/assets/hackethons/sih233.jpg",
      "/assets/hackethons/sih234.jpg",
      "/assets/hackethons/sih235.jpg",
      "/assets/hackethons/sih236.jpg",
      "/assets/hackethons/sih23.jpg",
    ],
    technologies: ["React", "Tailwind", "Node.js", "Express.js", "Firebase"],
    award: "",
  },

  // More hackathons...
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className:
      "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[70vh] xl:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className:
      "lg:col-span-2 md:col-span-3 md:row-span-2 lg:min-h-72 xl:min-h-60",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2 ",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title:
      "I love solving problems and building things through code. Programming isn't just my profession—it's my passion. I enjoy exploring new technologies, and enhancing my skills.",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Ecommerce Admin Dashboard",
    des: "Introducing ECommerce Dashboard. Features interactive data tables, dynamic charts, and a fun guessing game with instant feedback.",
    img: "/p1.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg"],
    link: "/ui.earth.com",
    url: "https://react-admin-dashboard-ts-p3an.vercel.app/admin/dashboard",
  },
  {
    id: 2,
    title: "GET TALA WEBSITE",
    des: "'Gettala' is a stylish website showcasing fruit-based snacks with GSAP animations, echoing taglines such as 'Bringing fruit snacks back to their roots,' emphasizing natural flavors and quality ingredients.",
    img: "/p2.gif",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "/ui.yoom.com",
    url: "https://aryan9901.github.io/gettala-website/",
  },
  {
    id: 3,
    title: "PromptChat",
    des: "AI Prompt sharing system utilizing a MongoDB database and implementing NextAuth authentication.",
    img: "/p3.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    link: "/ui.aiimg.com",
    url: "https://promptchat-two.vercel.app/",
  },
  {
    id: 4,
    title: "Tours & Travel",
    des: "A sleek travel website featuring dynamic GSAP animations, highlighting unique destinations and inspiring wanderlust with captivating visuals.",
    img: "/p4.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "/ui.apple.com",
    url: "https://aryan9901.github.io/Tours-Travel-Website/",
  },
];

export const testimonials = [
  {
    quote:
      "Working with Arjun at Tryidol Technologies was a fantastic experience. His dedication, quick learning, and ability to deliver high-quality results were impressive. Adrian's enthusiasm for development made him a valuable asset to our project. If you're looking to enhance your website and brand, Arjun is a great partner.",
    name: "Saif Ali",
    title: "Co-Founder at Tryidol Technologies",
  },
  {
    quote:
      "Arjun brought professionalism and a strong work ethic to our team. His ability to quickly grasp complex concepts and deliver exceptional results was a highlight of our collaboration. For anyone looking to improve their digital presence, Arjun is the developer you need.",
    name: "Kunjan Kumar",
    title: "Employer at Droit",
  },
  {
    quote:
      "Arjun brought professionalism and a strong work ethic to our team. His ability to quickly grasp complex concepts and deliver exceptional results was a highlight of our collaboration. For anyone looking to improve their digital presence, Arjun is the developer you need.",
    name: "Dhanush S",
    title: "Employer at Droit",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  // {
  // 	id: 2,
  // 	name: "appwrite",
  // 	img: "/app.svg",
  // 	nameImg: "/appName.svg",
  // },
  // {
  // 	id: 3,
  // 	name: "HOSTINGER",
  // 	img: "/host.svg",
  // 	nameImg: "/hostName.svg",
  // },
  // {
  // 	id: 4,
  // 	name: "stream",
  // 	img: "/s.svg",
  // 	nameImg: "/streamName.svg",
  // },
  // {
  // 	id: 5,
  // 	name: "docker.",
  // 	img: "/dock.svg",
  // 	nameImg: "/dockerName.svg",
  // },
];

export const workExperience = [
  {
    id: 1,
    title: "Full Stack Developer Intern - Tryidol Technologies",
    desc: "Build a CRM Application for vehicle rental services, streamlining processes for efficient bill generation and client management.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Full Stack Developer Intern - Droit",
    desc: "Engineered consultancy software using Curable to optimize online consultations and enhance digital healthcare services.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Hackhazards Hackathon Winner",
    desc: "Secured 1st place out of 150 participants in a hackathon by employing a combination of hardware and software solutions.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Shiksha Arpan Web Developent Challenge",
    desc: "Designed & Developed the UI for the Enhanced Tutor Matching Algorithm feature, ensuring ease of use and clarity in presenting tutor recommendations to users.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    url: "https://www.github.com/arjungehlot",
  },
  {
    id: 2,
    img: "/resumeicon.png",
    url: "https://drive.google.com/file/d/14rHasK3VqoVe2HhhT3g6C0mbyUYwJ8fL/view?usp=drive_link",
  },
  {
    id: 3,
    img: "/link.svg",
    url: "https://www.linkedin.com/in/arjungehlot",
  },
];

//  projects for 3d screen

export const myProject = [
  {
    title: "Ecommerce Admin Dashboard",
    desc: "Introducing our eCommerce Dashboard: React, TypeScript, and SASS-powered. Features interactive data tables, dynamic charts, and a fun guessing game with instant feedback.",
    subdesc:
      "Constructed a responsive dashboard with React Charts and React-Table, which streamlined data visualization and analysis, enhanced user interaction by reducing loading times and improving overall User experience.",
    href: "https://react-admin-dashboard-ts-p3an.vercel.app/admin/dashboard",
    texture: "/textures/project/project1.mp4",
    logo: "/assets/project-logo1.png",
    logoStyle: {
      backgroundColor: "#2A1816",
      border: "0.2px solid #36201D",
      boxShadow: "0px 0px 60px 0px #AA3C304D",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      {
        id: 1,
        name: "React.js",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "SASS",
        path: "assets/sass.png",
      },
      {
        id: 3,
        name: "Chart Js",
        path: "/assets/Chartjs.svg",
      },
      {
        id: 4,
        name: "Typescript",
        path: "/assets/typescript.png",
      },
    ],
  },
  {
    title: "ChefAi Smart Cooking Assistant",
    desc: "ChefAi is a cutting-edge cooking assistant that revolutionizes the way you cook. With ChefAi, you can easily find recipes, plan meals, and even get personalized cooking tips based on your dietary preferences and cooking skills.",
    subdesc:
      "Integrates real-time meal logging and calorie estimation using NLP and nutrition databases for precise health tracking.",
    href: "https://chefai1.vercel.app/",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/project-logo2.png",
    logoStyle: {
      backgroundColor: "#13202F",
      border: "0.2px solid #17293E",
      boxShadow: "0px 0px 60px 0px #2F6DB54D",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      {
        id: 1,
        name: "React.js",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "TailwindCSS",
        path: "assets/html.svg",
      },
      {
        id: 3,
        name: "TypeScript",
        path: "/assets/css.png",
      },
      {
        id: 4,
        name: "Framer Motion",
        path: "/assets/javascript.png",
      },
    ],
  },
  {
    title: "Secure Sphere",
    desc: "Secure Sphere is a platform where you can check whether an email is spam or not, verify domains and URLs, and even upload posts to share with your friends. Stay alert with early warnings about potential spam messages.",
    subdesc: "Detect spam emails, verify suspicious links, and stay protected with real-time threat alerts.",
    href: "https://secure-sphere-arjun-gehlots-projects.vercel.app/",
    texture: "/textures/project/project4.mp4",
    logo: "/assets/project-logo4.png",
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: "/assets/spotlight4.png",
    tags: [
      {
        id: 1,
        name: "React.js",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "TailwindCSS",
        path: "assets/tailwindcss.png",
      }
    ],
  },
];
