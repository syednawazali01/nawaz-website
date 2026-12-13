export interface Project {
  name: string;
  description: string;
  tech: string;
  tags: string[];
  url: string;
}

export const projects: Project[] = [
  {
    name: 'MTM Network Anomaly Detection (Major Project — WIP)',
    description:
      'Phase-1 complete (implementation in progress): Multi-Timescale Modification framework using Wavelet Packet Transform and semi-supervised learning on CIC-IDS2017.',
    tech: 'WPT, Semi-Supervised ML, NIDS',
    tags: ['ML', 'Networking', 'Cybersecurity', 'WIP'],
    url: 'https://github.com/syednawazali01/mtm-network-anomaly-detection',
  },
  {
    name: 'XAI Frameworks for NIDS (Technical Seminar)',
    description:
      'Technical seminar presentations and 81-page report analyzing Explainable AI frameworks (SHAP, LIME, E-XAI, L-XAIDS) for Network Intrusion Detection Systems.',
    tech: 'XAI, Cybersecurity, NIDS',
    tags: ['AI', 'Networking', 'Cybersecurity', 'Research'],
    url: 'https://github.com/syednawazali01/xai-nids-technical-seminar',
  },
  {
    name: 'ML-Based NIDS (Mini Project)',
    description:
      'Machine Learning-based Network Intrusion Detection System trained on NSL-KDD (Random Forest, MLP, SVM) with a Streamlit web app and Scapy live packet capture.',
    tech: 'Python, Streamlit, Scikit-learn',
    tags: ['ML', 'Networking', 'Cybersecurity', 'Web App'],
    url: 'https://github.com/syednawazali01/ml-nids-mini-project',
  },
  {
    name: 'Intelligent Document Summarizer',
    description:
      'A web app that uses AI to generate clear, accurate summaries of legal and financial documents.',
    tech: 'TypeScript, React',
    tags: ['AI', 'Web App', 'TypeScript'],
    url: 'https://github.com/syednawazali01/intelligent-document-summarizer',
  },
  {
    name: 'PC Build Advisor',
    description:
      'Web-based PC Build Advisor that suggests optimal PC builds by budget and use case, featuring an interactive UI and Python backend.',
    tech: 'Python, Flask',
    tags: ['Web App', 'Python', 'Hardware'],
    url: 'https://github.com/syednawazali01/pc-build-advisor-web',
  },
  {
    name: 'PC Build Advisor CLI',
    description:
      'A Python tool that recommends PC builds based on budget and use case.',
    tech: 'Python',
    tags: ['CLI', 'Python', 'Hardware'],
    url: 'https://github.com/syednawazali01/pc-build-advisor',
  },
  {
    name: 'Creator Tools Suite',
    description:
      'A CLI-based tool to automate the ranking and organization of short-form video content.',
    tech: 'JavaScript',
    tags: ['CLI', 'JavaScript', 'Automation'],
    url: 'https://github.com/syednawazali01/creator-tools-suite',
  },
  {
    name: 'Java Small Projects',
    description:
      'A collection of small Java projects covering core concepts, data structures, and problem-solving exercises.',
    tech: 'Java',
    tags: ['Java', 'Practice'],
    url: 'https://github.com/syednawazali01/java-small-Projects',
  },
  {
    name: 'Local Java Practice',
    description:
      'Local Java practice repository for experimenting with language features and building foundational skills.',
    tech: 'Java',
    tags: ['Java', 'Practice'],
    url: 'https://github.com/syednawazali01/local-java-practice',
  },
];