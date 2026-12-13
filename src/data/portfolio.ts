export interface NavLink {
  href: string;
  label: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: { href: string; label: string };
  secondaryAction: { href: string; label: string };
}

export interface FocusCard {
  eyebrow: string;
  title: string;
  description: string;
  stats: { label: string; value: string }[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  summary: string;
  northStarLabel: string;
  northStarText: string;
}

export interface SkillsSection {
  eyebrow: string;
  title: string;
  skills: string[];
  journeyLabel: string;
  journey: string[];
}

export interface ContactLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface ContactSection {
  eyebrow: string;
  title: string;
  description: string;
  links: ContactLink[];
}

export const focusCard: FocusCard = {
  eyebrow: 'Current Focus',
  title: 'Learning core technical skills through steady hands-on work.',
  description:
    'Exploring how devices find each other, share data, and make the internet work.',
  stats: [
    {
      label: 'Academic path',
      value: '3rd year CSE student with AIML specialization',
    },
    {
      label: 'Main interests',
      value: 'AI and ML, computer networks, cybersecurity',
    },
    {
      label: 'Build mindset',
      value: 'Simple code, practical learning, clear structure',
    },
  ],
};

export const aboutContent: AboutContent = {
  eyebrow: 'About',
  title: 'Learning by building, exploring, and staying curious.',
  summary:
    'I am building my foundation as an engineer by working on projects, improving my technical understanding, and learning how to apply concepts beyond the classroom.',
  northStarLabel: 'North Star',
  northStarText:
    'Keep learning consistently and grow into an engineer with strong skills in AIML, networking, and cybersecurity.',
};

export const skillsSection: SkillsSection = {
  eyebrow: 'Skills',
  title: 'Networking fundamentals I am learning and exploring.',
  skills: [
    'TCP/IP and OSI model fundamentals',
    'IP addressing and subnetting basics',
    'Routing and switching concepts',
    'DNS, DHCP, and client-server communication',
    'Network security and intrusion detection',
    'Network traffic classification through my NIDS project',
  ],
  journeyLabel: 'Journey Log',
  journey: [
    'I am currently a 3rd year student in the 6th semester of CSE with AIML specialization.',
    'I enjoy learning by building projects and understanding how different technologies work in practice.',
    'My main interests are AI and ML, computer networks, and cybersecurity, and I want to keep growing step by step in these areas.',
  ],
};

export const contactSection: ContactSection = {
  eyebrow: 'Contact',
  title: "Let's connect and grow through learning and opportunities.",
  description:
    'I am always open to connecting about student projects, learning opportunities, AIML, computer networks, and cybersecurity.',
  links: [
    {
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=syedWSD1985@gmail.com',
      label: 'syedWSD1985@gmail.com',
      external: true,
    },
    {
      href: 'https://github.com/syednawazali01',
      label: 'GitHub',
      external: true,
    },
  ],
};