import { links } from "@/config";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
] as const;

export const gridItems = [
  {
    id: 1,
    title: "I prioritize team collaboration, fostering open communication and shared problem-solving.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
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
    title: "Currently building a JS Animation library",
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
] as const;

export const projects = [
  {
  id: 1,
  title: "AI Finance Management Platform",
  des: "A smart finance management web application that helps users track expenses, manage accounts, and gain insights using modern full-stack technologies.",
  img: "/p1.svg",
  iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/prisma.svg", "/pg.svg"],
  link: "https://github.com/pavan441199/ai-finance-mangment",
  sourceCode: "https://github.com/pavan441199/ai-finance-mangment",
},
{
  id: 2,
  title: "Task Tracker & Project Manager",
  des: "A task and project management system with role-based access, task boards, and secure authentication to improve team productivity.",
  img: "/p2.svg",
  iconLists: ["/re.svg", "/node.svg", "/express.svg", "/mongo.svg", "/jwt.svg"],
  link: "https://github.com/pavan441199/task-tracker",
  sourceCode: "https://github.com/pavan441199/task-tracker",
},
{
  id: 3,
  title: "Social Media Web Application",
  des: "A full-stack social networking platform featuring user authentication, posts, likes, and real-time interactions built using the MERN stack.",
  img: "/p3.svg",
  iconLists: ["/re.svg", "/node.svg", "/express.svg", "/mongo.svg", "/socket.svg"],
  link: "https://github.com/pavan441199/social-media-app-6thsem",
  sourceCode: "https://github.com/pavan441199/social-media-app-6thsem",
},

 
] as const;

export const testimonials = [
  {
  quote: `Working with ${links.ownerName} during his AI & ML internship was a rewarding experience. He demonstrated strong analytical thinking, a solid foundation in machine learning concepts, and the ability to apply theory to practical problems. His curiosity and commitment to learning were evident throughout the internship.`,
  name: "Research Mentor",
  title: "AI & ML Internship Supervisor, IIT Guwahati",
  image: "IITG_logo.svg"

},
{
  quote: `As a Software Developer Intern at Razor Accounts Private Limited, ${links.ownerName} consistently delivered well-structured and efficient code. He adapted quickly to our tech stack and contributed meaningfully to ongoing development tasks.`,
  name: "Team Lead",
  title: "Software Engineering Team, Razor Accounts Pvt. Ltd.",

},


] as const;

// export const companies = [
//   {
//     id: 1,
//     name: "cloudinary",
//     img: "/cloud.svg",
//     nameImg: "/cloudName.svg",
//   },
//   {
//     id: 2,
//     name: "appwrite",
//     img: "/app.svg",
//     nameImg: "/appName.svg",
//   },
//   {
//     id: 3,
//     name: "HOSTINGER",
//     img: "/host.svg",
//     nameImg: "/hostName.svg",
//   },
//   {
//     id: 4,
//     name: "stream",
//     img: "/s.svg",
//     nameImg: "/streamName.svg",
//   },
//   {
//     id: 5,
//     name: "docker.",
//     img: "/dock.svg",
//     nameImg: "/dockerName.svg",
//   },
// ] as const;

export const workExperience = [
  {
    id: 1,
    title: "Software Developer Intern — Razor Accounts Pvt. Ltd.",
    desc: "Developing and enhancing web applications using React.js and Next.js, collaborating with teams to build scalable and user-friendly features.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "AI & ML Intern — IIT Guwahati",
    desc: "Worked on applied machine learning and data analysis, implementing models and translating concepts into practical solutions.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/IITG_logo.svg",
  },
  // {
  //   id: 3,
  //   title: "Freelance App Dev Project",
  //   desc: "Led the dev of a mobile app for a client, from initial concept to deployment on app stores.",
  //   className: "md:col-span-2", // change to md:col-span-2
  //   thumbnail: "/exp3.svg",
  // },
  // {
  //   id: 4,
  //   title: "Lead Frontend Developer",
  //   desc: "Developed and maintained user-facing features using modern frontend technologies.",
  //   className: "md:col-span-2",
  //   thumbnail: "/exp4.svg",
  // },
] as const;

export const socialMedia = [
  {
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/pavan441199",
  },
  {
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/r-pawan-kalyan-361a94297/",
  },
] as const;

export const techStack = {
  stack1: ["React.js", "Next.js", "Typescript"],
  stack2: ["Vue.js", "AWS", "MongoDB"],
} as const;
