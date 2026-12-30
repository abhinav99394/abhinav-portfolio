import { Braces, ClipboardCheck, Code2, Compass, Database, PanelsTopLeft, Search, Smartphone, Wrench } from 'lucide-react'

export const currentYear = new Date().getFullYear()

export const expertise = [
  {
    number: '01',
    icon: Compass,
    title: 'Web Development',
    text: 'Responsive interfaces built with HTML5, CSS3 and JavaScript, with attention to clear structure and practical usability.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    number: '02',
    icon: Code2,
    title: 'Software Development',
    text: 'Interested in practical software problems, supported by Python and MySQL foundations and a focus on understanding the workflow before shaping a solution.',
    tags: ['Python', 'MySQL'],
  },
  {
    number: '03',
    icon: Search,
    title: 'SEO & Digital Marketing',
    text: 'Research and optimization across search: keyword research, on-page and technical SEO, content, backlinks and performance monitoring. Experience also includes Google Ads and Meta Ads.',
    tags: ['SEO', 'Keyword Research', 'Google Ads', 'Meta Ads'],
  },
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Braces,
    skills: ['Python', 'JavaScript', 'Dart', 'Java'],
  },
  {
    title: 'Frontend Development',
    icon: PanelsTopLeft,
    skills: ['HTML5', 'CSS3', 'React.js', 'Responsive Web Design', 'DOM Manipulation'],
  },
  {
    title: 'Mobile & App Development',
    icon: Smartphone,
    skills: ['Flutter', 'Android App Development', 'Capacitor', 'Android WebView'],
  },
  {
    title: 'Backend & Database',
    icon: Database,
    skills: ['Firebase Authentication', 'Cloud Firestore', 'MySQL', 'Firebase Database', 'Shared Preferences', 'Local Storage', 'JSON'],
  },
  {
    title: 'Development Tools & Platforms',
    icon: Wrench,
    skills: ['VS Code', 'Android Studio', 'Git', 'GitHub', 'Chrome DevTools', 'Gradle', 'Node.js', 'WordPress', 'Elementor'],
  },
  {
    title: 'Testing & Development Practices',
    icon: ClipboardCheck,
    skills: ['JavaScript Unit Testing', 'Application Debugging', 'Data Validation', 'Backup & Restore'],
  },
  {
    title: 'SEO & Digital Marketing',
    icon: Search,
    skills: [
      'SEO',
      'Keyword Research',
      'On-Page SEO',
      'Technical SEO',
      'Google Search Console',
      'Google Analytics',
      'Google Ads',
      'Meta Ads',
      'Content Optimization',
    ],
  },
]

export const navLinks = [
  ['About', '#about'],
  ['Expertise', '#expertise'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Certifications', '#certifications'],
  ['Contact', '#contact'],
]
