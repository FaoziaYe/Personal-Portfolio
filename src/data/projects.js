export const projectCategories = [
  "All Projects",
  "Web Development",
  "IT & Automation",
  "Embedded Systems"
];

export const projects = [
  {
    id: "foundit",
    title: "FoundIt",
    category: "Web Development",
    type: "Team Project",
    status: "Completed",
    icon: "search",

    description:
      "A campus lost-and-found management platform designed to help students report, locate and recover missing belongings.",

    overview:
      "FoundIt centralizes lost and found item reporting, searching, matching and administrative management within a university community.",

    technologies: [
      "JavaScript",
      "Node.js",
      "Express",
      "EJS",
      "PostgreSQL",
      "Bootstrap",
      "Git"
    ],

    cover: "/images/projects/foundIt/search.png",

    screenshots: [
      {
        src: "/images/projects/foundIt/search.png",
        caption: "Item search and browsing"
      },
      {
        src: "/images/projects/foundIt/report.png",
        caption: "Lost and found item reporting"
      },
      {
        src: "/images/projects/foundIt/item-details.png",
        caption: "Item details"
      },
      {
        src: "/images/projects/foundIt/matching.png",
        caption: "Item matching interface"
      },
      {
        src: "/images/projects/foundIt/admin-dashboard.png",
        caption: "Administrative dashboard"
      }
    ],

    features: [
      "User authentication and account management",
      "Lost and found item reporting",
      "Item search and filtering",
      "Item matching functionality",
      "Administrative dashboard",
      "Role-based access control"
    ],

    contributions: [
      "Designed and developed the homepage and navigation.",
      "Implemented item cards, browsing and search interfaces.",
      "Contributed to administrative dashboard functionality.",
      "Worked on role-based authorization and access management.",
      "Participated in database integration, testing and Git collaboration."
    ],

    github: "https://github.com/FaoziaYe/FoundIt",
    repositoryPrivate: true,
    demo: null
  },

  {
    id: "expense-tracker",
    title: "Personal Expense Tracker",
    category: "Web Development",
    type: "Team Project",
    status: "Completed",
    icon: "wallet",

    description:
      "A comprehensive personal finance application for managing expenses, monthly budgets, recurring payments and savings goals.",

    overview:
      "The application provides a centralized environment for users to monitor spending, organize financial activities and track progress toward savings objectives.",

    technologies: [
      "PHP",
      "MariaDB",
      "SQL",
      "JavaScript",
      "Bootstrap",
      "XAMPP",
      "Git"
    ],

    cover:
      "/images/projects/expense-tracker/user_dashboard.png",

    screenshots: [
      {
        src: "/images/projects/expense-tracker/user_dashboard.png",
        caption: "Personal financial dashboard"
      },
      {
        src: "/images/projects/expense-tracker/budget_top.png",
        caption: "Budget overview"
      },
      {
        src: "/images/projects/expense-tracker/budget.png",
        caption: "Budget management"
      },
      {
        src: "/images/projects/expense-tracker/saving_goals_top.png",
        caption: "Savings overview"
      },
      {
        src: "/images/projects/expense-tracker/saving_goals.png",
        caption: "Savings goal management"
      },
      {
        src: "/images/projects/expense-tracker/expenses_top.png",
        caption: "Expense overview"
      },
      {
        src: "/images/projects/expense-tracker/expenses.png",
        caption: "Expense management"
      },
      {
        src: "/images/projects/expense-tracker/recurring_expenses_top.png",
        caption: "Recurring expenses overview"
      },
      {
        src: "/images/projects/expense-tracker/recurring_expenses.png",
        caption: "Recurring payment management"
      },
      {
        src: "/images/projects/expense-tracker/admin_dashboard.png",
        caption: "Administrative dashboard"
      },
      {
        src: "/images/projects/expense-tracker/login.png",
        caption: "User authentication"
      }
    ],

    features: [
      "User registration and authentication",
      "Financial dashboard",
      "Expense management",
      "Monthly budget management",
      "Savings goals and progress tracking",
      "Recurring expense management",
      "Administrative controls",
      "Light and dark themes"
    ],

    contributions: [
      "Developed the budget management functionality.",
      "Implemented savings goals and progress tracking.",
      "Designed and developed the financial dashboard.",
      "Contributed to database structure and updates.",
      "Improved the user interface and overall user experience."
    ],

    github:
      "https://github.com/FaoziaYe/Personal-Expense-Tracker",
    repositoryPrivate: true,
    demo: null
  },

  {
    id: "hakili-sigi",
    title: "Hakili’Sigi",
    category: "Web Development",
    type: "Individual Project",
    status: "Completed",
    icon: "globe",

    description:
      "A professional artist portfolio presenting artistic productions, collaborations, educational activities and cultural initiatives.",

    overview:
      "A responsive website developed for a performing artist, combining artistic presentation with practical content organization and communication features.",

    technologies: [
      "Python",
      "Flask",
      "SQLite",
      "Jinja2",
      "Bootstrap",
      "JavaScript",
      "YouTube API"
    ],

    cover:
      "/images/projects/hakili-sigi/homepage-dark.webp",

    screenshots: [
      {
        src: "/images/projects/hakili-sigi/homepage-dark.webp",
        caption: "Artist portfolio homepage"
      },
      {
        src: "/images/projects/hakili-sigi/about.webp",
        caption: "Artist biography"
      },
      {
        src: "/images/projects/hakili-sigi/productions.webp",
        caption: "Artistic productions"
      },
      {
        src: "/images/projects/hakili-sigi/workshops.webp",
        caption: "Educational workshops"
      },
      {
        src: "/images/projects/hakili-sigi/contact.webp",
        caption: "Contact interface"
      }
    ],

    features: [
      "Responsive artist portfolio",
      "Multilingual translation support",
      "Artistic production galleries",
      "Educational and workshop pages",
      "YouTube content integration",
      "Database-backed contact form",
      "Light and dark themes"
    ],

    contributions: [
      "Designed and developed the complete website.",
      "Implemented Flask routes and Jinja2 templates.",
      "Developed SQLite contact submission storage.",
      "Integrated YouTube content and translation functionality.",
      "Improved responsive navigation and theme switching.",
      "Moved sensitive configuration into environment variables."
    ],

    github: "https://github.com/FaoziaYe/Hakili-Sigi",
    repositoryPrivate: true,
    demo: null
  },

  {
    id: "inventory-system",
    title: "Inventory Automation System",
    category: "IT & Automation",
    type: "Individual Project",
    status: "Completed",
    icon: "workflow",

    description:
      "An automated equipment checkout and return tracking system developed to improve audiovisual inventory management.",

    overview:
      "The system connects Microsoft Forms, Power Automate, Excel and Microsoft Teams to streamline equipment tracking and communication.",

    technologies: [
      "Power Automate",
      "Microsoft Forms",
      "Microsoft Excel",
      "Microsoft Teams",
      "Microsoft 365"
    ],

    cover:
      "/images/projects/inventory-system/automate_check_out.png",

    screenshots: [
      {
        src: "/images/projects/inventory-system/automate_check_out.png",
        caption: "Automated checkout workflow"
      },
      {
        src: "/images/projects/inventory-system/automate_return.png",
        caption: "Automated return workflow"
      },
      {
        src: "/images/projects/inventory-system/check_out_form.png",
        caption: "Equipment checkout form"
      },
      {
        src: "/images/projects/inventory-system/return_form.png",
        caption: "Equipment return form"
      }
    ],

    features: [
      "Digital equipment checkout forms",
      "Digital equipment return forms",
      "Automated Excel inventory records",
      "Microsoft Teams notifications",
      "Manager email notifications",
      "Confirmation emails"
    ],

    contributions: [
      "Designed the equipment tracking workflow.",
      "Created Microsoft Forms for checkout and return requests.",
      "Developed Power Automate workflows.",
      "Integrated automated Excel record updates.",
      "Configured Teams notifications and email confirmations."
    ],

    github: null,
    repositoryPrivate: true,
    demo: null
  },

  {
    id: "embedded-systems",
    title: "Embedded Systems Project",
    category: "Embedded Systems",
    type: "Academic Project",
    status: "Completed",
    icon: "cpu",

    description:
      "A hardware and software integration project involving motor control, keypad input, switches and LCD output.",

    overview:
      "An embedded systems project demonstrating how software interacts with physical electronic components through microcontroller programming.",

    technologies: [
      "Embedded C",
      "Keil µVision",
      "Microcontrollers",
      "Hardware Integration",
      "GPIO"
    ],

    cover: null,
    screenshots: [],

    features: [
      "Stepper motor control",
      "Keypad input processing",
      "LCD display output",
      "Switch-based controls",
      "Hardware and software integration"
    ],

    contributions: [
      "Worked on embedded systems programming.",
      "Integrated hardware input and output components.",
      "Implemented motor control functionality.",
      "Tested hardware and software interactions."
    ],

    github: null,
    repositoryPrivate: true,
    demo: null
  },

  {
    id: "secret-garden",
    title: "Secret Garden Portfolio",
    category: "Web Development",
    type: "Individual Project",
    status: "In Development",
    icon: "flower",

    description:
      "An interactive professional portfolio combining immersive garden visuals, creative web development and inclusive accessibility features.",

    overview:
      "A React-based portfolio inspired by Japanese gardens, designed to balance interactive visual experiences with professional presentation and accessible navigation.",

    technologies: [
      "React",
      "Vite",
      "Three.js",
      "GSAP",
      "WebGL",
      "GLSL",
      "JavaScript",
      "CSS"
    ],

    cover: "/images/garden-day-clean.png",
    screenshots: [],

    features: [
      "Interactive water ripples",
      "Animated koi fish",
      "Falling cherry blossoms",
      "Floating petals",
      "Day and night environments",
      "Customizable text sizes",
      "High contrast mode",
      "Reduced motion support",
      "Distraction-free browsing",
      "Persistent accessibility preferences"
    ],

    contributions: [
      "Designed the portfolio concept and visual identity.",
      "Developed React components and responsive layouts.",
      "Integrated Three.js and WebGL garden animations.",
      "Implemented customizable accessibility preferences.",
      "Developed theme switching and smooth interface transitions."
    ],

    github: null,
    repositoryPrivate: true,
    demo: "#home"
  }
];