import {
  cprogramming,
  java,
  verilog,
  embeddedc,
  proteus,
  iitp,
  sunshiv,
  aai,
  drone,
  embedded,
  circuitanalysis,
  vlsifrontend,
  imgprocessing,
  hydrohalo,
  linefollower,
  microsatellite
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "workshops",
    title: "Workshop",
  },
  {
    id: "project",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "VLSI - Front End",
    icon: vlsifrontend,
  },
  {
    title: "Embedded Systems",
    icon: embedded,
  },
  {
    title: "Circtuit Analysis and debugging",
    icon: circuitanalysis,
  },
  {
    title: "Image Processing",
    icon: imgprocessing
  }
];

const technologies = [
  {
    title: "Verilog HDL",
    icon: verilog,
  },
  {
    title: "Embedded C",
    icon: embeddedc,
  },
  {
    title: "Proteus",
    icon: proteus,
  },
  {
    title: "C Programming",
    icon: cprogramming,
  },
  {
    title: "JAVA Programming",
    icon: java,
  }
];

const experiences = [
  {
    title: "Drone Workshop Participant",
    company_name: "LIFTOFF by Space Chase",
    icon: drone,
    iconBg: "#E6DEDD",
    date: "April 2023",
    points: [
      "Attended a 3-day hands-on drone workshop hosted by Space Chase.",
      "Explored the working mechanism and design principles behind UAVs.",
      "Built and tested drone components under expert guidance.",
    ],
  },
  {
    title: "VLSI Design Workshop Attendee",
    company_name: "IIT Palakkad",
    icon: iitp,
    iconBg: "#383E56",
    date: "March 2024",
    points: [
      "Participated in a VLSI Design workshop organized by IIT Palakkad.",
      "Learned about recent trends and advancements in the VLSI industry.",
      "Understood the significance of VLSI in modern electronics systems.",
    ],
  },
  {
    title: "CNS Systems Intern",
    company_name: "Airport Authority of India",
    icon: aai,
    iconBg: "#E6DEDD",
    date: "July 2024",
    points: [
      "Learned about the operations and technologies used by the Communication, Navigation, and Surveillance (CNS) Department.",
      "Understood how CNS systems are utilized to guide aircraft safely and securely to the airport.",
      "Gained insights into real-time air traffic control communication infrastructure.",
    ],
  },
  {
    title: "PCB Design Intern",
    company_name: "Sunshiv Electronics",
    icon: sunshiv,
    iconBg: "#383E56",
    date: "July 2024",
    points: [
      "Completed a 2-week training program on PCB designing using EAGLE CAD software.",
      "Worked with industry experts to understand practical circuit debugging methods.",
      "Gained hands-on experience with designing and verifying printed circuit boards.",
    ],
  },
];

const projects = [
  {
    name: "Line Follower Robot",
    description:
      "An Arduino Uno R3-powered robot that uses IR sensors to follow a black line with high precision, speed, and stability, ideal for path-based automation tasks in labs and real-world applications.",
    tags: [
      {
        name: "Arduino",
        color: "blue-text-gradient",
      },
      {
        name: "IR Sensors",
        color: "green-text-gradient",
      },
      {
        name: "Robotics",
        color: "pink-text-gradient",
      },
    ],
    image: linefollower
  },
  {
    name: "Micro Satellite",
    description:
      "A mini satellite system built using MPU6050, a pressure sensor, and a gas sensor to monitor atmospheric and environmental data for research and analysis.",
    tags: [
      {
        name: "MPU6050",
        color: "blue-text-gradient",
      },
      {
        name: "Embedded C",
        color: "green-text-gradient",
      }
    ],
    image: microsatellite
  },
  {
    name: "HydroHalo (In Progress)",
    description:
      "A sensor-based wearable drowning-prevention device that automatically inflates to keep the user afloat, providing real-time protection against drowning.",
    tags: [
      {
        name: "Embedded Systems",
        color: "blue-text-gradient",
      },
      {
        name: "IoT",
        color: "green-text-gradient",
      },
      {
        name: "Sensor-based Safety",
        color: "pink-text-gradient",
      },
    ],
    image: hydrohalo
  }
];

export { services, technologies, experiences, projects };