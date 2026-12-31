const imagePath = "/images/cybersecurity";

export const cybersecurityCategories = [
  "All Activities",
  "Security Operations",
  "Security Engineering",
  "Digital Forensics",
  "Competitions & CTFs"
];

export const cybersecurityLabs = [
  {
    id: "arp-spoofing",
    title: "ARP Spoofing & Network Traffic Analysis",
    category: "Security Operations",
    type: "Practical Lab",
    icon: "network",

    description:
      "Investigated ARP spoofing and the risks of unencrypted network communication in a controlled laboratory environment.",

    tools: [
      "Wireshark",
      "Kali Linux",
      "Ubuntu",
      "TCP/IP",
      "ARP"
    ],

    objective:
      "Understand how compromised address resolution can affect network communication and confidentiality.",

    methodology: [
      "Established a baseline of legitimate ARP mappings.",
      "Compared network address mappings before and after the simulated attack.",
      "Analyzed captured network traffic using Wireshark."
    ],

    findings: [
      "Identified changes in IP-to-MAC address mappings.",
      "Confirmed that unencrypted communication could be intercepted.",
      "Demonstrated the confidentiality risks associated with ARP spoofing."
    ],

    lessons: [
      "Encrypted communication protects sensitive message contents.",
      "Network monitoring can help identify unexpected ARP changes.",
      "Dynamic ARP Inspection can help mitigate ARP spoofing."
    ],

    screenshots: [
      {
        src: `${imagePath}/network-security/arp-baseline-arp-table.png`,
        caption: "Baseline ARP table"
      },
      {
        src: `${imagePath}/network-security/arp-modified-arp-table.png`,
        caption: "Modified ARP mappings"
      },
      {
        src: `${imagePath}/network-security/arp-wireshark-capture.png`,
        caption: "Wireshark traffic analysis"
      }
    ]
  },

  {
    id: "caldera",
    title: "Adversary Emulation with MITRE CALDERA",
    category: "Security Operations",
    type: "Practical Lab",
    icon: "radar",

    description:
      "Explored automated adversary emulation and security testing using MITRE CALDERA in a controlled environment.",

    tools: [
      "MITRE CALDERA",
      "MITRE ATT&CK",
      "Ragdoll",
      "Linux"
    ],

    objective:
      "Understand adversary behavior simulation and its role in evaluating security controls.",

    methodology: [
      "Connected laboratory agents to the CALDERA server.",
      "Configured an adversary profile containing three abilities.",
      "Executed an operation against an authorized Linux laboratory host.",
      "Reviewed operation results and platform compatibility."
    ],

    findings: [
      "Successfully connected local and remote laboratory agents.",
      "Collected system and network information through supported abilities.",
      "Identified an operating system compatibility limitation affecting a Windows-only ability."
    ],

    lessons: [
      "Adversary emulation helps evaluate defensive capabilities.",
      "Security testing must account for operating system compatibility.",
      "Controlled testing environments are essential for responsible security assessments."
    ],

    screenshots: [
      {
        src: `${imagePath}/adversary-emulation/caldera-connected-agents.png`,
        caption: "Connected laboratory agents"
      },
      {
        src: `${imagePath}/adversary-emulation/caldera-adversary-profile.png`,
        caption: "Adversary profile configuration"
      },
      {
        src: `${imagePath}/adversary-emulation/caldera-operation-results.png`,
        caption: "Operation results"
      }
    ]
  },

  {
    id: "auditd",
    title: "Linux Security Monitoring",
    category: "Security Operations",
    type: "Practical Lab",
    icon: "activity",

    description:
      "Implemented file activity monitoring and analyzed Linux audit records to investigate system changes.",

    tools: [
      "Auditd",
      "Auditctl",
      "Ubuntu",
      "Bash",
      "Linux Audit Logs"
    ],

    objective:
      "Understand how operating system auditing supports security monitoring and incident investigation.",

    methodology: [
      "Configured auditing for a monitored laboratory file.",
      "Generated controlled file modification events.",
      "Examined audit records to identify the responsible user, process and timestamp."
    ],

    findings: [
      "Identified the Bash process responsible for modifying the monitored file.",
      "Confirmed that the file modification was recorded by the audit system.",
      "Examined the differences between detailed audit records and general system logs."
    ],

    lessons: [
      "File auditing supports unauthorized modification detection.",
      "Detailed event records improve incident investigation.",
      "Monitoring critical files helps identify suspicious system activity."
    ],

    screenshots: [
      {
        src: `${imagePath}/linux-security/auditd-audit-rule-events.png`,
        caption: "Audit rule and recorded events"
      },
      {
        src: `${imagePath}/linux-security/auditd-file-modification-events.png`,
        caption: "File modification audit records"
      }
    ]
  },

  {
    id: "web-security",
    title: "Web Application Security & STRIDE",
    category: "Security Engineering",
    type: "Practical Lab",
    icon: "shield-alert",

    description:
      "Evaluated common web application vulnerabilities using the intentionally vulnerable OWASP Juice Shop training application.",

    tools: [
      "OWASP Juice Shop",
      "STRIDE",
      "Browser Developer Tools",
      "HTTP",
      "SQL Injection"
    ],

    objective:
      "Identify application security weaknesses and relate observed vulnerabilities to threat modeling categories.",

    methodology: [
      "Evaluated authentication and authorization controls.",
      "Examined server-side validation of application requests.",
      "Investigated accountability and information disclosure weaknesses.",
      "Identified appropriate defensive controls for each vulnerability."
    ],

    findings: [
      "Identified authentication weaknesses associated with spoofing.",
      "Observed insufficient validation of shopping basket quantities.",
      "Identified weaknesses in review attribution and accountability.",
      "Observed information disclosure through exposed application files.",
      "Identified insufficient controls over privileged account creation."
    ],

    lessons: [
      "Parameterized queries help prevent SQL injection.",
      "Client-side input must be validated by the server.",
      "Authorization must be enforced for privileged operations.",
      "Reliable audit records support accountability.",
      "Sensitive files should not be publicly accessible."
    ],

    screenshots: [
      {
        src: `${imagePath}/web-security/juice-shop-authentication-challenge.png`,
        caption: "Authentication security challenge"
      },
      {
        src: `${imagePath}/web-security/juice-shop-basket-tampering.png`,
        caption: "Input validation assessment"
      },
      {
        src: `${imagePath}/web-security/juice-shop-purchase-result.png`,
        caption: "Application behavior assessment"
      },
      {
        src: `${imagePath}/web-security/juice-shop-review-attribution.png`,
        caption: "Review attribution assessment"
      },
      {
        src: `${imagePath}/web-security/juice-shop-exposed-directory.png`,
        caption: "Information disclosure assessment"
      },
      {
        src: `${imagePath}/web-security/juice-shop-privileged-account.png`,
        caption: "Privilege escalation assessment"
      }
    ]
  },

  {
    id: "linux-hardening",
    title: "Linux System Hardening",
    category: "Security Engineering",
    type: "Practical Lab",
    icon: "shield-check",

    description:
      "Assessed Linux system security using Lynis and applied restrictive file and directory permissions.",

    tools: [
      "Lynis",
      "Ubuntu",
      "Bash",
      "Linux Permissions",
      "Least Privilege"
    ],

    objective:
      "Evaluate a Linux security baseline and understand how system configuration affects security exposure.",

    methodology: [
      "Performed a baseline security assessment using Lynis.",
      "Reviewed security warnings and hardening recommendations.",
      "Examined permissive file and directory configurations.",
      "Applied restrictive permissions and verified the changes."
    ],

    findings: [
      "Recorded an initial Lynis hardening index of 58 out of 100.",
      "Identified security recommendations, including evaluating the need for Fail2Ban.",
      "Verified that restrictive permissions reduced unauthorized access opportunities."
    ],

    lessons: [
      "Security baselines help identify configuration weaknesses.",
      "Least privilege reduces unnecessary access.",
      "Hardening recommendations should be evaluated against operational requirements."
    ],

    screenshots: [
      {
        src: `${imagePath}/linux-security/hardening-lynis-baseline.png`,
        caption: "Initial Lynis security baseline"
      },
      {
        src: `${imagePath}/linux-security/hardening-lynis-recommendations.png`,
        caption: "Security hardening recommendations"
      },
      {
        src: `${imagePath}/linux-security/hardening-file-permissions.png`,
        caption: "File and directory permission hardening"
      }
    ]
  },

  {
    id: "linux-fundamentals",
    title: "Linux Command-Line Fundamentals",
    category: "Security Engineering",
    type: "Practical Lab",
    icon: "terminal",

    description:
      "Developed foundational Linux command-line skills for system administration and cybersecurity investigations.",

    tools: [
      "Ubuntu",
      "Bash",
      "Grep",
      "Awk",
      "Sort",
      "Linux CLI"
    ],

    objective:
      "Develop practical command-line skills for inspecting systems, processing information and managing files.",

    methodology: [
      "Examined system and user information.",
      "Inspected file ownership and permissions.",
      "Filtered account information using command-line tools.",
      "Processed and sorted file listing information."
    ],

    findings: [
      "Retrieved system and account information.",
      "Successfully filtered and sorted command output.",
      "Analyzed file sizes and directory contents."
    ],

    lessons: [
      "Linux command-line proficiency supports security investigations.",
      "Text-processing tools simplify log and system information analysis.",
      "Understanding ownership and permissions is essential for system security."
    ],

    screenshots: [
      {
        src: `${imagePath}/linux-security/fundamentals-system-information.png`,
        caption: "Linux system information"
      },
      {
        src: `${imagePath}/linux-security/fundamentals-shell-accounts.png`,
        caption: "Shell account analysis"
      },
      {
        src: `${imagePath}/linux-security/fundamentals-sorted-file-list.png`,
        caption: "Sorted file listing"
      },
      {
        src: `${imagePath}/linux-security/fundamentals-file-size-analysis.png`,
        caption: "File size analysis"
      }
    ]
  },

  {
    id: "zero-trust",
    title: "Zero Trust Access Control",
    category: "Security Engineering",
    type: "In-Class Practical Lab",
    icon: "lock",

    description:
      "Developed policy-based authorization rules using Open Policy Agent and the Rego policy language.",

    tools: [
      "Open Policy Agent",
      "Rego",
      "JSON",
      "Zero Trust",
      "Access Control",
      "Policy as Code"
    ],

    objective:
      "Apply Zero Trust principles to contextual access decisions in a simulated healthcare environment.",

    methodology: [
      "Established a default-deny authorization policy.",
      "Developed role-based patient record access rules.",
      "Evaluated multifactor authentication and device security conditions.",
      "Incorporated department and time-based access conditions.",
      "Developed explanations for denied authorization requests."
    ],

    findings: [
      "Implemented contextual authorization conditions.",
      "Developed policies incorporating identity and device security.",
      "Added explanations to improve access decision transparency."
    ],

    lessons: [
      "Access should be explicitly authorized rather than implicitly trusted.",
      "Identity alone is insufficient for contextual access decisions.",
      "Policy as code improves consistency and maintainability."
    ],

    screenshots: []
  },

  {
    id: "digital-evidence",
    title: "Digital Evidence Extraction & Integrity",
    category: "Digital Forensics",
    type: "Practical Lab",
    icon: "hard-drive",

    description:
      "Examined a forensic disk image, extracted relevant Windows artifacts and verified evidence integrity.",

    tools: [
      "Kali Linux",
      "The Sleuth Kit",
      "EWF Tools",
      "NTFS",
      "SHA-256",
      "MD5"
    ],

    objective:
      "Understand forensic evidence preservation, filesystem analysis and integrity verification.",

    methodology: [
      "Examined forensic image acquisition metadata.",
      "Identified the Windows partition and filesystem.",
      "Located relevant email, registry and system log artifacts.",
      "Extracted five evidence files.",
      "Generated and verified SHA-256 hashes."
    ],

    findings: [
      "Identified the relevant NTFS partition.",
      "Successfully extracted five forensic artifacts.",
      "Verified the integrity of all five extracted files using SHA-256."
    ],

    lessons: [
      "Forensic images help preserve original evidence.",
      "Correct partition identification is essential for accurate analysis.",
      "Cryptographic hashes support evidence integrity verification."
    ],

    screenshots: [
      {
        src: `${imagePath}/digital-forensics/evidence-image-metadata.jpeg`,
        caption: "Forensic image acquisition metadata"
      },
      {
        src: `${imagePath}/digital-forensics/evidence-partition-layout.jpeg`,
        caption: "Disk partition analysis"
      },
      {
        src: `${imagePath}/digital-forensics/evidence-evidence-file-list.jpeg`,
        caption: "Identification of forensic artifacts"
      },
      {
        src: `${imagePath}/digital-forensics/evidence-hash-verification.jpeg`,
        caption: "Evidence integrity verification"
      }
    ]
  },

  {
    id: "data-leakage",
    title: "Email & USB Data Leakage Investigation",
    category: "Digital Forensics",
    type: "Practical Lab",
    icon: "fingerprint",

    description:
      "Investigated a simulated insider data leakage case through email analysis, USB artifacts and Windows Registry examination.",

    tools: [
      "Kali Linux",
      "RegRipper",
      "Windows Registry",
      "SetupAPI Logs",
      "Email Forensics",
      "Timeline Analysis"
    ],

    objective:
      "Correlate digital evidence to investigate potential unauthorized information disclosure.",

    methodology: [
      "Examined received, sent and deleted email records.",
      "Analyzed USB installation logs.",
      "Examined Windows Registry device and volume information.",
      "Correlated timestamps across multiple evidence sources.",
      "Constructed an investigation timeline."
    ],

    findings: [
      "Identified communications suggesting unauthorized information sharing.",
      "Identified two distinct USB storage devices.",
      "Correlated USB installation and volume registry timestamps.",
      "Identified evidence suggesting possible physical data transfer without establishing conclusive proof."
    ],

    lessons: [
      "Multiple evidence sources improve investigative reliability.",
      "Timestamp normalization is essential for timeline analysis.",
      "Investigators must distinguish evidence-supported conclusions from assumptions."
    ],

    screenshots: [
      {
        src: `${imagePath}/digital-forensics/data-leakage-received-emails.png`,
        caption: "Received email analysis"
      },
      {
        src: `${imagePath}/digital-forensics/data-leakage-sent-emails.png`,
        caption: "Sent email analysis"
      },
      {
        src: `${imagePath}/digital-forensics/data-leakage-usb-installation-log.png`,
        caption: "USB installation log analysis"
      },
      {
        src: `${imagePath}/digital-forensics/data-leakage-usb-registry.png`,
        caption: "Windows Registry USB artifacts"
      },
      {
        src: `${imagePath}/digital-forensics/data-leakage-volume-registry.png`,
        caption: "Storage volume analysis"
      },
      {
        src: `${imagePath}/digital-forensics/data-leakage-timeline-query.png`,
        caption: "Investigation timeline analysis"
      }
    ]
  },

  {
    id: "ncl",
    title: "National Cyber League — Fall 2026",
    category: "Competitions & CTFs",
    type: "Cybersecurity Competition",
    icon: "flag",

    description:
      "Participated in the National Cyber League Fall 2026 Individual Game, a hands-on cybersecurity competition.",

    tools: [
      "Cyber Skyline",
      "Cybersecurity Challenges",
      "Problem Solving"
    ],

    objective:
      "Apply cybersecurity knowledge in a competitive, hands-on assessment environment.",

    methodology: [
      "Participated in the individual cybersecurity competition.",
      "Applied technical reasoning and problem-solving skills to security challenges."
    ],

    findings: [
      "Received a verified certificate of participation from Cyber Skyline."
    ],

    lessons: [
      "Practical challenges reinforce cybersecurity knowledge.",
      "Competitive environments encourage continuous technical learning."
    ],

    credential: {
      issuer: "Cyber Skyline",
      date: "Fall 2026",
      id: "T22AJVLWWKEJ",
      url: "https://cyberskyline.com/verify/T22AJVLWWKEJ"
    },

    screenshots: [
      {
        src: `${imagePath}/ctf/ncl-fall-2026-certificate.png`,
        caption: "National Cyber League certificate of participation"
      }
    ]
  },

  {
    id: "wicys-sans",
    title: "WiCyS & SANS Security Training Scholarship",
    category: "Competitions & CTFs",
    type: "Scholarship Achievement",
    icon: "award",

    description:
      "Earned Tier 1 recognition in the 2026 Women in CyberSecurity and SANS Security Training Scholarship program.",

    tools: [
      "CyberChef",
      "StegSolve",
      "ExifTool",
      "Wireshark",
      "Nmap",
      "Gobuster",
      "Linux"
    ],

    objective:
      "Develop practical cybersecurity problem-solving skills through hands-on CTF challenges.",

    methodology: [
      "Participated in the scholarship program's cybersecurity challenges.",
      "Applied encoding, decoding and digital analysis techniques.",
      "Used cybersecurity tools to investigate challenge artifacts."
    ],

    findings: [
      "Earned the 2026 Security Training Scholarship Tier 1 badge."
    ],

    lessons: [
      "Hands-on challenges develop analytical thinking.",
      "Combining multiple security tools supports effective investigations.",
      "Continuous practice strengthens technical cybersecurity skills."
    ],

    credential: {
      issuer: "WiCyS & SANS Institute",
      date: "2026",
      id: null,
      url: null
    },

    screenshots: [
      {
        src: `${imagePath}/ctf/wicys-sans-tier1-2026.webp`,
        caption: "2026 Security Training Scholarship Tier 1 badge"
      }
    ]
  }
];

export const securityToolkit = [
  {
    category: "Network Security",
    tools: ["Wireshark", "Nmap", "TCP/IP", "ARP"]
  },
  {
    category: "Security Operations",
    tools: ["MITRE CALDERA", "MITRE ATT&CK", "Auditd", "Lynis"]
  },
  {
    category: "Digital Forensics",
    tools: ["The Sleuth Kit", "RegRipper", "EWF Tools", "ExifTool"]
  },
  {
    category: "Application Security",
    tools: ["OWASP Juice Shop", "STRIDE", "OPA", "Rego"]
  },
  {
    category: "CTF & Analysis",
    tools: ["CyberChef", "StegSolve", "Gobuster", "SHA-256"]
  },
  {
    category: "Operating Systems & Scripting",
    tools: ["Kali Linux", "Ubuntu", "Bash", "Python"]
  }
];
