import { useEffect, useRef, useState } from 'react'
import Modal from '../components/ui/Modal'
import education from '../data/education'

const BASE_URL = import.meta.env.BASE_URL

const schoolPhotos = {
  primary: `${BASE_URL}images/ros-santipheap-primary-school.jpg`,
  'lower-secondary': `${BASE_URL}images/svay-rieng-lower-secondary-school.jpg`,
  'upper-secondary': `${BASE_URL}images/preah-soreamrith-high-school.jpg`,
  'bac-ii': `${BASE_URL}images/chea-sim-santhormok-high-school.jpg`,
}

function getCourseIcon(course) {
  const name = course.toLowerCase()

  if (name.includes('database')) return 'bi-database'
  if (name.includes('network')) return 'bi-diagram-3'
  if (name.includes('artificial intelligence') || name.includes('(ai)')) return 'bi-cpu'
  if (name.includes('math') || name.includes('statistic')) return 'bi-calculator'
  if (name.includes('programming') || name.includes('web development') || name.includes('python') || name.includes('oop')) return 'bi-code-slash'
  if (name.includes('computer') || name.includes('microprocessor') || name.includes('linux') || name.includes('server')) return 'bi-pc-display'
  if (name.includes('english') || name.includes('writing') || name.includes('khmer')) return 'bi-journal-text'

  return 'bi-book'
}

const networkingLessons = [
  {
    id: 1,
    khmer: 'មូលដ្ឋានគ្រឹះ និងសារៈសំខាន់',
    english: 'Network Fundamentals & Key Terms',
    level: 'កម្រិតដំបូង (Beginner)',
    desc: 'Learn what a computer network is, how data flows, and the key terms every networking student must know.',
    diagram: 'fundamentals',
    steps: [
      { kh: 'ដំណាក់ទី ១: ធាតុសំខាន់របស់បណ្តាញ', en: 'Step 1: Network Components' },
      { kh: 'ដំណាក់ទី ២: IP Address និង MAC Address', en: 'Step 2: IP Address & MAC Address' },
      { kh: 'ដំណាក់ទី ៣: ប្រភេទបណ្តាញដែលមាន', en: 'Step 3: Types of Networks' },
    ],
    infoCards: [
      { title: 'End Devices', desc: 'PC, laptop, phone that users interact with directly' },
      { title: 'Intermediary Devices', desc: 'Switch, router that connect and forward data' },
      { title: 'Transmission Media', desc: 'Cable, fiber, wireless that carry data signals' },
    ],
    quiz: {
      question: 'What device connects different networks together?',
      options: ['Switch', 'Router', 'Hub', 'Modem'],
      answer: 1,
      explanation: 'A router connects different networks and routes traffic between them.',
    },
  },
  {
    id: 2,
    khmer: 'ឧបករណ៍បណ្តាញ',
    english: 'Network Devices: End & Intermediary',
    level: 'កម្រិតដំបូង (Beginner)',
    desc: 'End devices vs intermediary devices — their roles, examples, and how they work together in a network.',
    diagram: 'devices',
    steps: [
      { kh: 'ដំណាក់ទី ១: End Devices គ្រប់គ្រាន់អ្នកប្រើ', en: 'Step 1: End Devices (User Devices)' },
      { kh: 'ដំណាក់ទី ២: Intermediary Devices ដែល�ភ្ជាប់', en: 'Step 2: Intermediary Devices (Connectors)' },
      { kh: 'ដំណាក់ទី ៣: របៀរប្រភពន៍របស់អត្តសញ្ញាណ', en: 'Step 3: Data Flow Path' },
    ],
    infoCards: [
      { title: 'PC / Laptop', desc: 'End device where users generate and receive data' },
      { title: 'Switch', desc: 'Intermediary device that forwards frames within a LAN' },
      { title: 'Router', desc: 'Intermediary device that routes packets between networks' },
    ],
    quiz: {
      question: 'Which device forwards frames within a single LAN?',
      options: ['Router', 'Switch', 'Firewall', 'Modem'],
      answer: 1,
      explanation: 'A switch operates at Layer 2 and forwards frames within the same LAN using MAC addresses.',
    },
  },
  {
    id: 3,
    khmer: 'ប្រភេទបណ្តាញ',
    english: 'Network Types: PAN, LAN, MAN, WAN',
    level: 'កម្រិតដំបូង (Beginner)',
    desc: 'Understand the different network types by coverage area — from personal area networks to wide area networks.',
    diagram: 'types',
    steps: [
      { kh: 'ដំណាក់ទី ១: PAN – Personal Area Network', en: 'Step 1: PAN (Personal Area Network)' },
      { kh: 'ដំណាក់ទី ២: LAN – Local Area Network', en: 'Step 2: LAN (Local Area Network)' },
      { kh: 'ដំណាក់ទី ៣: MAN និង WAN', en: 'Step 3: MAN & WAN (Metro & Wide Area)' },
    ],
    infoCards: [
      { title: 'PAN', desc: 'Personal range (~10m), Bluetooth, USB, wearable devices' },
      { title: 'LAN', desc: 'Local range (building/campus), Ethernet, Wi-Fi' },
      { title: 'MAN / WAN', desc: 'City-wide or global range, fiber, satellite, ISP links' },
    ],
    quiz: {
      question: 'Which network type covers a city or metropolitan area?',
      options: ['PAN', 'LAN', 'MAN', 'WAN'],
      answer: 2,
      explanation: 'A MAN (Metropolitan Area Network) spans a city or large campus area.',
    },
  },
  {
    id: 4,
    khmer: 'ទម្រង់តភ្ជាប់បណ្តាញ',
    english: 'Topologies: Star, Mesh, Bus',
    level: 'កម្រិតដំបូង (Beginner)',
    desc: 'How devices are physically and logically arranged — star, mesh, and bus topologies with pros and cons.',
    diagram: 'topologies',
    steps: [
      { kh: 'ដំណាក់ទី ១: Star Topology', en: 'Step 1: Star Topology' },
      { kh: 'ដំណាក់ទី ២: Mesh Topology', en: 'Step 2: Mesh Topology' },
      { kh: 'ដំណាក់ទី ៣: Bus Topology', en: 'Step 3: Bus Topology' },
    ],
    infoCards: [
      { title: 'Star', desc: 'All devices connect to a central switch or hub' },
      { title: 'Mesh', desc: 'Every device connects to every other device' },
      { title: 'Bus', desc: 'All devices share a single communication line' },
    ],
    quiz: {
      question: 'Which topology has a single central connection point?',
      options: ['Mesh', 'Bus', 'Star', 'Ring'],
      answer: 2,
      explanation: 'In a star topology, all devices connect to a central switch or hub.',
    },
  },
  {
    id: 5,
    khmer: 'ខ្សែកាប និងប្រព័ន្ធបញ្ជូន',
    english: 'Media & Cabling',
    level: 'កម្រិតដំបូង (Beginner)',
    desc: 'Transmission media types — twisted pair, coaxial, fiber optic, and wireless — with use cases and limitations.',
    diagram: 'media',
    steps: [
      { kh: 'ដំណាក់ទី ១: Twisted Pair Cable', en: 'Step 1: Twisted Pair Cable' },
      { kh: 'ដំណាក់ទី ២: Fiber Optic Cable', en: 'Step 2: Fiber Optic Cable' },
      { kh: 'ដំណាក់ទី ៣: Wireless Media', en: 'Step 3: Wireless Media' },
    ],
    infoCards: [
      { title: 'Twisted Pair', desc: 'Cat5e/Cat6 Ethernet, cheap and common for LANs' },
      { title: 'Fiber Optic', desc: 'High-speed, long-distance, immune to EMI' },
      { title: 'Wireless', desc: 'Wi-Fi, Bluetooth, microwave for cable-free links' },
    ],
    quiz: {
      question: 'Which medium is immune to electromagnetic interference?',
      options: ['Twisted Pair', 'Coaxial', 'Fiber Optic', 'Wireless'],
      answer: 2,
      explanation: 'Fiber optic uses light signals, making it immune to EMI.',
    },
  },
  {
    id: 6,
    khmer: 'គំរូ OSI Model & TCP/IP 7 Layers',
    english: 'OSI Model & TCP/IP 7 Layers',
    level: 'កម្រិតក្រឡំង (Intermediate)',
    desc: 'The 7-layer OSI model and how it maps to the TCP/IP stack — from physical bits to application data.',
    diagram: 'osi',
    steps: [
      { kh: 'ដំណាក់ទី ១: Layer 1–4 (Lower Layers)', en: 'Step 1: Layers 1–4 (Lower Layers)' },
      { kh: 'ដំណាក់ទី ២: Layer 5–7 (Upper Layers)', en: 'Step 2: Layers 5–7 (Upper Layers)' },
      { kh: 'ដំណាក់ទី ៣: OSI vs TCP/IP Mapping', en: 'Step 3: OSI vs TCP/IP Mapping' },
    ],
    infoCards: [
      { title: 'Physical', desc: 'Cables, signals, bits on the wire' },
      { title: 'Data Link', desc: 'MAC addresses, frames, switching' },
      { title: 'Network', desc: 'IP addresses, packets, routing' },
    ],
    quiz: {
      question: 'Which OSI layer handles IP addressing and routing?',
      options: ['Layer 2', 'Layer 3', 'Layer 4', 'Layer 7'],
      answer: 1,
      explanation: 'Layer 3 (Network) handles logical addressing (IP) and routing.',
    },
  },
  {
    id: 7,
    khmer: 'មូលដ្ឋានគ្រឹះ IP Addressing & Subnetting',
    english: 'IP Addressing & Subnetting',
    level: 'កម្រិតក្រឡំង (Intermediate)',
    desc: 'IPv4 address structure, classes, subnetting basics, and how to divide a network into smaller subnets.',
    diagram: 'ip',
    steps: [
      { kh: 'ដំណាក់ទី ១: IPv4 Address Structure', en: 'Step 1: IPv4 Address Structure' },
      { kh: 'ដំណាក់ទី ២: Subnet Mask & CIDR', en: 'Step 2: Subnet Mask & CIDR' },
      { kh: 'ដំណាក់ទី ៣: Calculating Subnets', en: 'Step 3: Calculating Subnets' },
    ],
    infoCards: [
      { title: 'IPv4', desc: '32-bit address, dotted decimal notation' },
      { title: 'Subnet Mask', desc: 'Defines network vs host portion' },
      { title: 'CIDR', desc: '/24, /16, /8 notation for prefix length' },
    ],
    quiz: {
      question: 'What is the default subnet mask for a Class C network?',
      options: ['255.0.0.0', '255.255.0.0', '255.255.255.0', '255.255.255.255'],
      answer: 2,
      explanation: 'Class C networks use /24 or 255.255.255.0 by default.',
    },
  },
  {
    id: 8,
    khmer: 'តេស្ត និងការអនុវត្តប្រឡង',
    english: 'Practice Quiz & Final Exam',
    level: 'កម្រិតក្រឡំង (Intermediate)',
    desc: 'Comprehensive practice covering all networking concepts learned. Test your knowledge before moving on.',
    diagram: 'practice',
    steps: [
      { kh: 'ដំណាក់ទី ១: Review All Lessons', en: 'Step 1: Review All Lessons' },
      { kh: 'ដំណាក់ទី ២: Complete Practice Quiz', en: 'Step 2: Complete Practice Quiz' },
      { kh: 'ដំណាក់ទី ៣: Final Assessment', en: 'Step 3: Final Assessment' },
    ],
    infoCards: [
      { title: 'Review', desc: 'Go back through lessons 1–7 for key concepts' },
      { title: 'Practice', desc: 'Answer questions to test your understanding' },
      { title: 'Certify', desc: 'Complete the final exam to finish the course' },
    ],
    quiz: {
      question: 'What does DHCP do in a network?',
      options: ['Assigns IP addresses', 'Routes packets', 'Filters traffic', 'Encrypts data'],
      answer: 0,
      explanation: 'DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses to devices.',
    },
  },
]

function NetworkingLMS({ currentLesson, completedLessons, currentTab, setCurrentLesson, setCompletedLessons, setCurrentTab, notes, _setNotes, quizAnswers, setQuizAnswers, _quizScore, _setQuizScore, goBack, saveNotes }) {
  const lesson = networkingLessons.find(l => l.id === currentLesson)
  const isCompleted = completedLessons.has(currentLesson)
  const progress = Math.round((completedLessons.size / networkingLessons.length) * 100)

  const handleModuleClick = (id) => setCurrentLesson(id)
  const handleTabClick = (tab) => setCurrentTab(tab)
  const handleNext = () => {
    if (!isCompleted) {
      setCompletedLessons(prev => {
        const next = new Set(prev)
        next.add(currentLesson)
        return next
      })
    }
    if (currentLesson < networkingLessons.length) setCurrentLesson(currentLesson + 1)
  }

  const handleQuizAnswer = (selectedIndex) => {
    setQuizAnswers(prev => ({ ...prev, [currentLesson]: selectedIndex }))
  }

  const getDiagramSvg = (type) => {
    switch (type) {
      case 'fundamentals':
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 300" role="img" aria-label="Network fundamentals diagram">
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0,0 10,3 0,6" fill="#38BDF8" />
              </marker>
            </defs>
            <g stroke="#8B5CF6" strokeWidth="2" fill="none">
              <line x1="80" y1="150" x2="180" y2="150" marker-end="url(#arrow)" />
              <line x1="220" y1="150" x2="320" y2="150" marker-end="url(#arrow)" />
              <line x1="360" y1="150" x2="460" y2="150" marker-end="url(#arrow)" />
              <line x1="500" y1="150" x2="560" y2="150" marker-end="url(#arrow)" />
            </g>
            <rect x="40" y="120" width="80" height="60" rx="8" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="80" y="155" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="'Battambang', sans-serif">PC</text>
            <rect x="180" y="120" width="80" height="60" rx="8" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="220" y="155" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="'Battambang', sans-serif">Switch</text>
            <rect x="320" y="120" width="80" height="60" rx="8" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="360" y="155" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="'Battambang', sans-serif">Router</text>
            <rect x="460" y="100" width="100" height="100" rx="16" fill="#0B0E1B" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6,4" />
            <text x="510" y="155" textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="800" fontFamily="'Battambang', sans-serif">INTERNET</text>
            <circle cx="130" cy="150" r="6" fill="#38BDF8" className="edu-lms-packet" />
            <circle cx="270" cy="150" r="6" fill="#38BDF8" className="edu-lms-packet" style={{ animationDelay: '1s' }} />
            <circle cx="410" cy="150" r="6" fill="#38BDF8" className="edu-lms-packet" style={{ animationDelay: '2s' }} />
          </svg>
        )
      case 'devices':
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 300" role="img" aria-label="Network devices diagram">
            <defs>
              <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0,0 10,3 0,6" fill="#38BDF8" />
              </marker>
            </defs>
            <g stroke="#8B5CF6" strokeWidth="2" fill="none">
              <line x1="100" y1="100" x2="300" y2="100" marker-end="url(#arrow2)" />
              <line x1="100" y1="200" x2="300" y2="200" marker-end="url(#arrow2)" />
              <line x1="300" y1="100" x2="300" y2="200" strokeDasharray="4,4" />
              <line x1="300" y1="150" x2="500" y2="150" marker-end="url(#arrow2)" />
            </g>
            <rect x="40" y="80" width="120" height="40" rx="6" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="100" y="105" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="'Battambang', sans-serif">End Device: PC</text>
            <rect x="40" y="180" width="120" height="40" rx="6" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="100" y="205" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="'Battambang', sans-serif">End Device: Phone</text>
            <rect x="240" y="80" width="120" height="120" rx="8" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="300" y="145" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="800" fontFamily="'Battambang', sans-serif">Intermediary: Switch</text>
            <rect x="440" y="130" width="120" height="40" rx="6" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="500" y="155" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="'Battambang', sans-serif">Router</text>
          </svg>
        )
      case 'types':
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 300" role="img" aria-label="Network types diagram">
            <defs>
              <marker id="arrow3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0,0 10,3 0,6" fill="#38BDF8" />
              </marker>
            </defs>
            <circle cx="100" cy="150" r="50" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="100" y="150" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="'Battambang', sans-serif">PAN</text>
            <circle cx="300" cy="150" r="80" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="300" y="150" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="800" fontFamily="'Battambang', sans-serif">LAN</text>
            <circle cx="500" cy="150" r="110" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="500" y="150" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="800" fontFamily="'Battambang', sans-serif">MAN / WAN</text>
            <line x1="150" y1="150" x2="220" y2="150" stroke="#38BDF8" strokeWidth="2" marker-end="url(#arrow3)" />
            <line x1="380" y1="150" x2="390" y2="150" stroke="#38BDF8" strokeWidth="2" marker-end="url(#arrow3)" />
          </svg>
        )
      case 'topologies':
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 300" role="img" aria-label="Network topologies diagram">
            <g transform="translate(50, 0)">
              <circle cx="100" cy="150" r="60" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="6,4" />
              <text x="100" y="150" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Battambang', sans-serif">Star</text>
              <circle cx="100" cy="150" r="4" fill="#8B5CF6" />
              <line x1="100" y1="150" x2="160" y2="80" stroke="#38BDF8" strokeWidth="1" />
              <line x1="100" y1="150" x2="160" y2="150" stroke="#38BDF8" strokeWidth="1" />
              <line x1="100" y1="150" x2="160" y2="220" stroke="#38BDF8" strokeWidth="1" />
              <circle cx="160" y="80" r="6" fill="#F8FAFC" />
              <circle cx="160" y="150" r="6" fill="#F8FAFC" />
              <circle cx="160" y="220" r="6" fill="#F8FAFC" />
              <text x="170" y="85" fill="#94A3B8" fontSize="10" fontFamily="'Battambang', sans-serif">PC</text>
            </g>
            <g transform="translate(250, 0)">
              <circle cx="100" cy="150" r="60" fill="#0F1326" stroke="#38BDF8" strokeWidth="2" />
              <text x="100" y="150" textAnchor="middle" fill="#38BDF8" fontSize="10" fontFamily="'Battambang', sans-serif">Mesh</text>
              <circle cx="60" cy="110" r="6" fill="#F8FAFC" />
              <circle cx="140" cy="90" r="6" fill="#F8FAFC" />
              <circle cx="140" cy="210" r="6" fill="#F8FAFC" />
              <circle cx="60" cy="190" r="6" fill="#F8FAFC" />
              <line x1="60" y1="110" x2="140" y2="90" stroke="#38BDF8" strokeWidth="1" />
              <line x1="60" y1="110" x2="140" y2="210" stroke="#38BDF8" strokeWidth="1" />
              <line x1="60" y1="110" x2="60" y2="190" stroke="#38BDF8" strokeWidth="1" />
              <line x1="140" y1="90" x2="140" y2="210" stroke="#38BDF8" strokeWidth="1" />
              <line x1="140" y1="90" x2="60" y2="190" stroke="#38BDF8" strokeWidth="1" />
              <line x1="140" y1="210" x2="60" y2="190" stroke="#38BDF8" strokeWidth="1" />
            </g>
            <g transform="translate(450, 0)">
              <line x1="50" y1="150" x2="150" y2="150" stroke="#8B5CF6" strokeWidth="3" />
              <circle cx="50" cy="150" r="6" fill="#F8FAFC" />
              <circle cx="100" cy="150" r="6" fill="#F8FAFC" />
              <circle cx="150" cy="150" r="6" fill="#F8FAFC" />
              <text x="50" y="170" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Battambang', sans-serif">Bus</text>
              <text x="100" y="170" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Battambang', sans-serif">Shared</text>
              <text x="150" y="170" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Battambang', sans-serif">Line</text>
            </g>
          </svg>
        )
      case 'media':
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 300" role="img" aria-label="Transmission media diagram">
            <rect x="50" y="80" width="80" height="40" rx="4" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="90" y="105" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="'Battambang', sans-serif">Device A</text>
            <rect x="470" y="80" width="80" height="40" rx="4" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="510" y="105" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="'Battambang', sans-serif">Device B</text>
            <line x1="130" y1="100" x2="300" y2="100" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" />
            <text x="215" y="90" fill="#8B5CF6" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">Twisted Pair</text>
            <line x1="130" y1="150" x2="300" y2="150" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" strokeDasharray="8,4" />
            <text x="215" y="160" fill="#38BDF8" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">Fiber Optic</text>
            <path d="M 130 200 Q 215 160 300 200" fill="none" stroke="#c7aaff" strokeWidth="4" strokeLinecap="round" />
            <text x="215" y="210" fill="#c7aaff" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">Wireless</text>
          </svg>
        )
      case 'osi':
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 320" role="img" aria-label="OSI model diagram">
            <g transform="translate(250, 20)">
              <rect x="0" y="0" width="100" height="35" rx="4" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
              <text x="50" y="23" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">7. Application</text>
              <rect x="0" y="45" width="100" height="35" rx="4" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
              <text x="50" y="68" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">6. Presentation</text>
              <rect x="0" y="90" width="100" height="35" rx="4" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
              <text x="50" y="113" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">5. Session</text>
              <rect x="0" y="135" width="100" height="35" rx="4" fill="#0F1326" stroke="#38BDF8" strokeWidth="2" />
              <text x="50" y="158" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">4. Transport</text>
              <rect x="0" y="180" width="100" height="35" rx="4" fill="#0F1326" stroke="#38BDF8" strokeWidth="2" />
              <text x="50" y="203" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">3. Network</text>
              <rect x="0" y="225" width="100" height="35" rx="4" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
              <text x="50" y="248" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">2. Data Link</text>
              <rect x="0" y="270" width="100" height="35" rx="4" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
              <text x="50" y="293" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">1. Physical</text>
            </g>
          </svg>
        )
      case 'ip':
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 250" role="img" aria-label="IP addressing diagram">
            <rect x="50" y="60" width="500" height="60" rx="8" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="300" y="92" textAnchor="middle" fill="#F8FAFC" fontSize="20" fontWeight="800" fontFamily="'Battambang', sans-serif">192.168.1.10</text>
            <line x1="150" y1="120" x2="150" y2="160" stroke="#8B5CF6" strokeWidth="2" />
            <text x="150" y="175" textAnchor="middle" fill="#c7aaff" fontSize="11" fontFamily="'Battambang', sans-serif">Network</text>
            <line x1="300" y1="120" x2="300" y2="160" stroke="#38BDF8" strokeWidth="2" />
            <text x="300" y="175" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">Host</text>
            <line x1="450" y1="120" x2="450" y2="160" stroke="#8B5CF6" strokeWidth="2" />
            <text x="450" y="175" textAnchor="middle" fill="#c7aaff" fontSize="11" fontFamily="'Battambang', sans-serif">Network</text>
            <text x="130" y="200" fill="#94A3B8" fontSize="11" fontFamily="'Battambang', sans-serif">192.168.1</text>
            <text x="370" y="200" fill="#38BDF8" fontSize="11" fontWeight="800" fontFamily="'Battambang', sans-serif">.10</text>
          </svg>
        )
      default:
        return (
          <svg className="edu-lms-diagram-svg" viewBox="0 0 600 250" role="img" aria-label="Practice diagram">
            <rect x="50" y="50" width="500" height="150" rx="12" fill="#0F1326" stroke="#8B5CF6" strokeWidth="2" />
            <text x="300" y="120" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="800" fontFamily="'Battambang', sans-serif">Practice Assessment Area</text>
          </svg>
        )
    }
  }

  return (
    <div className="edu-lms-view">
      {/* LMS Header Bar */}
      <header className="edu-lms-header">
        <div className="edu-lms-breadcrumb">
          <i className="bi bi-diagram-3" aria-hidden="true"></i>
          <span>Networking</span> <span style={{ opacity: 0.5 }}>&gt;</span> <span>Introduction to Networks</span>
        </div>
        <div className="edu-lms-top-actions">
          <div className="edu-lms-search-bar">
            <input type="text" placeholder="Search..." />
          </div>
          <div className="edu-lms-progress-wrap">
            <div className="edu-lms-progress-label">
              <span>ការរីកចម្រើន</span>
              <span>{progress}%</span>
            </div>
            <div className="edu-lms-progress-bar">
              <div className="edu-lms-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <button className="edu-lms-back-btn" onClick={goBack}>
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            ← ត្រឡប់ទៅ University Subject Areas (Back to Subjects)
          </button>
        </div>
      </header>

      {/* Sub-Navigation Tabs */}
      <nav className="edu-lms-tabs">
        <button className={`edu-lms-tab ${currentTab === 'lessons' ? 'is-active' : ''}`} onClick={() => handleTabClick('lessons')}>
          មេរៀន (Lessons)
        </button>
        <button className={`edu-lms-tab ${currentTab === 'lab' ? 'is-active' : ''}`} onClick={() => handleTabClick('lab')}>
          ការអនុវត្ត (Lab Practice)
        </button>
        <button className={`edu-lms-tab ${currentTab === 'quiz' ? 'is-active' : ''}`} onClick={() => handleTabClick('quiz')}>
          តេស្តសាកល្បង (Quiz)
        </button>
        <button className={`edu-lms-tab ${currentTab === 'resources' ? 'is-active' : ''}`} onClick={() => handleTabClick('resources')}>
          ធនធាន (Resources)
        </button>
      </nav>

      {/* Content Area */}
      <div className="edu-lms-content">
        {/* Left Curriculum Sidebar */}
        <aside className="edu-lms-sidebar">
          <div className="edu-lms-sidebar-card">
            <div className="edu-lms-sidebar-header">
              <div className="edu-lms-sidebar-icon">
                <i className="bi bi-diagram-3" aria-hidden="true"></i>
              </div>
              <h3 className="edu-lms-sidebar-title">Networking: Introduction to Networks</h3>
            </div>
            <div className="edu-lms-module-list">
              {networkingLessons.map((mod) => {
                const isActive = mod.id === currentLesson
                const isDone = completedLessons.has(mod.id)
                return (
                  <button
                    key={mod.id}
                    className={`edu-lms-module-item ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}`}
                    onClick={() => handleModuleClick(mod.id)}
                  >
                    <div className="edu-lms-module-number">{mod.id}</div>
                    <div className="edu-lms-module-text">
                      <span className="edu-lms-module-title">{mod.khmer}</span>
                      <span className="edu-lms-module-meta">{mod.english}</span>
                    </div>
                    {isDone ? (
                      <span className="edu-lms-module-check">✓</span>
                    ) : isActive ? (
                      <span className="edu-lms-module-check">➔ ឥឡូវនេះ</span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          </div>
        </aside>

        {/* Main Lesson Content */}
        <main className="edu-lms-main">
          {currentTab === 'lessons' && (
            <>
              <div className="edu-lms-lesson-header">
                <div className="edu-lms-lesson-kicker">មេរៀនទី {currentLesson}</div>
                <h1 className="edu-lms-lesson-title">{lesson.khmer} <span style={{ fontSize: '1rem', opacity: 0.7 }}>({lesson.english})</span></h1>
                <div className="edu-lms-lesson-meta">
                  <span>🏷️ {lesson.level}</span>
                  <span>⏱️ ~15 min</span>
                </div>
              </div>

              <div className="edu-lms-diagram-card">
                <div className="edu-lms-diagram-header">
                  <span>Interactive Network Diagram</span>
                  <span style={{ fontSize: '.7rem', opacity: 0.6 }}>{lesson.desc}</span>
                </div>
                <div className="edu-lms-diagram-wrap">
                  {getDiagramSvg(lesson.diagram)}
                </div>
              </div>

              <div className="edu-lms-tools-row">
                <div className="edu-lms-guide-card">
                  <div className="edu-lms-guide-header">
                    <i className="bi bi-list-task" aria-hidden="true"></i>
                    Step-by-Step Guide
                  </div>
                  {lesson.steps.map((step, i) => (
                    <div key={i} className="edu-lms-step">
                      <div className="edu-lms-step-number">{i + 1}</div>
                      <div className="edu-lms-step-content">
                        <h4>{step.kh}</h4>
                        <p>{step.en}</p>
                      </div>
                    </div>
                  ))}
                  <div className="edu-lms-info-cards">
                    {lesson.infoCards.map((card, i) => (
                      <div key={i} className="edu-lms-info-card">
                        <h4>{card.title}</h4>
                        <p>{card.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="edu-lms-player-card">
                  <div className="edu-lms-player-header">
                    <i className="bi bi-play-circle" aria-hidden="true"></i>
                    Step Audio / Video Walkthrough
                  </div>
                  <div className="edu-lms-player-bar">
                    <button className="edu-lms-play-btn" aria-label="Play">▶</button>
                    <div className="edu-lms-player-progress">
                      <div className="edu-lms-player-progress-fill" />
                    </div>
                    <span className="edu-lms-player-time">2:45 / 5:30</span>
                  </div>
                  <div className="edu-lms-notes-card">
                    <div className="edu-lms-notes-header">
                      <i className="bi bi-pencil-square" aria-hidden="true"></i>
                      Personal Study Notes
                    </div>
                    <textarea
                      className="edu-lms-notes-textarea"
                      placeholder="Take notes in Khmer or English..."
                      value={notes}
                      onChange={(e) => saveNotes(e.target.value)}
                    />
                    <div className="edu-lms-notes-saved">Saved to localStorage</div>
                  </div>
                </div>
              </div>

              <div className="edu-lms-quiz-card">
                <div className="edu-lms-quiz-header">
                  <i className="bi bi-question-circle" aria-hidden="true"></i>
                  Quick Check Quiz
                </div>
                <h2 className="edu-lms-quiz-question">❓ {lesson.quiz.question}</h2>
                <div className="edu-lms-quiz-options">
                  {lesson.quiz.options.map((opt, i) => {
                    const userAnswer = quizAnswers[currentLesson]
                    const isCorrect = i === lesson.quiz.answer
                    const isSelected = userAnswer === i
                    let statusClass = ''
                    if (userAnswer !== undefined) {
                      if (isCorrect) statusClass = 'is-correct'
                      else if (isSelected) statusClass = 'is-wrong'
                    }
                    return (
                      <button
                        key={i}
                        className={`edu-lms-quiz-option ${statusClass}`}
                        onClick={() => handleQuizAnswer(i)}
                        disabled={userAnswer !== undefined}
                      >
                        <span className="edu-lms-quiz-letter">{String.fromCharCode(65 + i)}</span>
                        <span>{opt}</span>
                      </button>
                    )
                  })}
                </div>
                {quizAnswers[currentLesson] !== undefined && (
                  <div className="edu-lms-quiz-explanation">
                    {quizAnswers[currentLesson] === lesson.quiz.answer
                      ? `✅ Correct! ${lesson.quiz.explanation}`
                      : `❌ Incorrect. ${lesson.quiz.explanation}`}
                  </div>
                )}
              </div>

              <div className="edu-lms-footer-nav">
                <button className="edu-lms-prev-btn" onClick={() => setCurrentLesson(Math.max(1, currentLesson - 1))} disabled={currentLesson === 1}>
                  « ថយក្រោយ (Previous)
                </button>
                <button className="edu-lms-next-btn" onClick={handleNext} disabled={isCompleted && currentLesson === networkingLessons.length}>
                  បន្តទៅមុខទៀត (Next Step) {isCompleted ? '✓' : ''}
                </button>
              </div>
            </>
          )}

          {currentTab === 'lab' && (
            <div style={{ padding: 24, color: '#F8FAFC', fontFamily: "'Battambang', sans-serif" }}>
              <h2 style={{ color: '#F8FAFC', fontWeight: 800, marginBottom: 16 }}>ការអនុវត្ត (Lab Practice)</h2>
              <p style={{ color: '#94A3B8', marginBottom: 20 }}>Interactive Cisco IOS CLI terminal and IPv4 Subnet Calculator.</p>
              <div style={{ border: '1px solid rgba(139,92,246,.2)', borderRadius: 12, background: '#0F1326', padding: 20, fontFamily: 'monospace', color: '#38BDF8', fontSize: '0.85rem' }}>
                <div style={{ marginBottom: 8 }}>Router&gt; <span style={{ color: '#F8FAFC' }}>enable</span></div>
                <div style={{ marginBottom: 8 }}>Router# <span style={{ color: '#F8FAFC' }}>show ip interface brief</span></div>
                <div style={{ marginBottom: 8 }}>Interface              IP-Address      OK? Method Status</div>
                <div style={{ marginBottom: 8 }}>GigabitEthernet0/0   192.168.1.1     YES manual up      up</div>
                <div style={{ marginBottom: 8 }}>GigabitEthernet0/1   10.0.0.1        YES manual up      up</div>
                <div style={{ marginTop: 8 }}>Router# <span style={{ color: '#F8FAFC' }}>ping 192.168.1.10</span></div>
                <div style={{ color: '#38BDF8' }}>Sending 5, 100-byte ICMP Echos to 192.168.1.10, timeout is 2 seconds:</div>
                <div style={{ color: '#38BDF8' }}>!!!!!</div>
                <div style={{ color: '#F8FAFC' }}>Success rate is 100 percent (5/5)</div>
              </div>
            </div>
          )}

          {currentTab === 'quiz' && (
            <div style={{ padding: 24, color: '#F8FAFC', fontFamily: "'Battambang', sans-serif" }}>
              <h2 style={{ color: '#F8FAFC', fontWeight: 800, marginBottom: 16 }}>តេស្តសាកល្បង (Quiz)</h2>
              <p style={{ color: '#94A3B8', marginBottom: 20 }}>10-question Networking assessment with instant scoring.</p>
              <div style={{ border: '1px solid rgba(139,92,246,.2)', borderRadius: 12, background: '#0F1326', padding: 20 }}>
                <p style={{ color: '#F8FAFC', fontWeight: 800, marginBottom: 12 }}>1. What is the default subnet mask for a Class C network?</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button style={{ padding: '10px 16px', border: '1px solid rgba(255,255,255,.08)', borderRadius: 8, background: 'transparent', color: '#F8FAFC', cursor: 'pointer', textAlign: 'left' }}>
                    A. 255.0.0.0
                  </button>
                  <button style={{ padding: '10px 16px', border: '1px solid rgba(255,255,255,.08)', borderRadius: 8, background: 'transparent', color: '#F8FAFC', cursor: 'pointer', textAlign: 'left' }}>
                    B. 255.255.0.0
                  </button>
                  <button style={{ padding: '10px 16px', border: '1px solid #8B5CF6', borderRadius: 8, background: 'rgba(139,92,246,.15)', color: '#0B0E1B', cursor: 'pointer', textAlign: 'left', fontWeight: 800 }}>
                    C. 255.255.255.0 ✓
                  </button>
                  <button style={{ padding: '10px 16px', border: '1px solid rgba(255,255,255,.08)', borderRadius: 8, background: 'transparent', color: '#F8FAFC', cursor: 'pointer', textAlign: 'left' }}>
                    D. 255.255.255.255
                  </button>
                </div>
                <p style={{ marginTop: 12, color: '#38BDF8', fontSize: '0.85rem' }}>Class C networks use /24 or 255.255.255.0 by default.</p>
              </div>
            </div>
          )}

          {currentTab === 'resources' && (
            <div style={{ padding: 24, color: '#F8FAFC', fontFamily: "'Battambang', sans-serif" }}>
              <h2 style={{ color: '#F8FAFC', fontWeight: 800, marginBottom: 16 }}>ធនធាន (Resources)</h2>
              <p style={{ color: '#94A3B8', marginBottom: 20 }}>Quick-reference Khmer cheat sheets for networking.</p>
              <div style={{ border: '1px solid rgba(139,92,246,.2)', borderRadius: 12, background: '#0F1326', padding: 20 }}>
                <h3 style={{ color: '#F8FAFC', fontSize: '1rem', marginBottom: 12 }}>OSI 7 Layers Table</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                      <th style={{ textAlign: 'left', padding: '8px', color: '#94A3B8' }}>Layer</th>
                      <th style={{ textAlign: 'left', padding: '8px', color: '#94A3B8' }}>Name</th>
                      <th style={{ textAlign: 'left', padding: '8px', color: '#94A3B8' }}>Key Function</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,.04)' }}>
                      <td style={{ padding: '8px', color: '#F8FAFC', fontWeight: 800 }}>7</td>
                      <td style={{ padding: '8px', color: '#F8FAFC' }}>Application</td>
                      <td style={{ padding: '8px', color: '#94A3B8' }}>HTTP, FTP, SMTP, DNS</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,.04)' }}>
                      <td style={{ padding: '8px', color: '#F8FAFC', fontWeight: 800 }}>4</td>
                      <td style={{ padding: '8px', color: '#F8FAFC' }}>Transport</td>
                      <td style={{ padding: '8px', color: '#94A3B8' }}>TCP, UDP, port numbers</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,.04)' }}>
                      <td style={{ padding: '8px', color: '#F8FAFC', fontWeight: 800 }}>3</td>
                      <td style={{ padding: '8px', color: '#F8FAFC' }}>Network</td>
                      <td style={{ padding: '8px', color: '#94A3B8' }}>IP addressing, routing</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

function Education() {
  const [openModalId, setOpenModalId] = useState(null)
  const [networkingActive, setNetworkingActive] = useState(false)
  const [currentLesson, setCurrentLesson] = useState(1)
  const [completedLessons, setCompletedLessons] = useState(new Set([1]))
  const [currentTab, setCurrentTab] = useState('lessons')
  const [notes, setNotes] = useState(() => localStorage.getItem('edu-networking-notes') || '')
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizScore, setQuizScore] = useState(0)

  const saveNotes = (val) => {
    setNotes(val)
    localStorage.setItem('edu-networking-notes', val)
  }

  const school = education.schoolTimeline.find((s) => s.id === openModalId)

  const knowledgeAreas = [
    { title: 'Programming', icon: 'bi-code-slash', subjects: ['C++', 'Python', 'Java'] },
    { title: 'Web Development', icon: 'bi-globe', subjects: ['HTML', 'CSS', 'JavaScript'] },
    { title: 'Database Systems', icon: 'bi-database', subjects: ['MySQL', 'Database Management'] },
    { title: 'Computer Systems', icon: 'bi-pc-display', subjects: ['Linux', 'Server Administration'] },
    { title: 'Networking', icon: 'bi-diagram-3', subjects: ['Computer Networks'] },
    { title: 'Artificial Intelligence', icon: 'bi-cpu', subjects: ['Introduction to AI'] },
  ]
  const sectionRef = useRef(null)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return
    const revealed = root.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      revealed.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    revealed.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section education-page" id="education" ref={sectionRef}>
      {/* Hero Section */}
      <header className="edu-hero">
        <div className="edu-hero-bg" aria-hidden="true"></div>
        <div className="container edu-hero-content">
          <div className="edu-hero-grid">
            <div className="edu-hero-copy edu-reveal" data-reveal>
              <p className="edu-hero-label">{education.hero.label}</p>
              <h1 className="edu-hero-heading">
                {education.hero.heading.split('Higher Education')[0]}
                <span className="edu-hero-accent">Higher Education</span>
              </h1>
              <p className="edu-hero-desc">{education.hero.description}</p>
              <div className="edu-hero-divider" aria-hidden="true"></div>
            </div>

            <div className="edu-hero-visual edu-reveal" data-reveal aria-hidden="true">
              <div className="edu-hero-art">
                <div className="edu-hero-art-icon">
                  <i className="bi bi-mortarboard-fill"></i>
                </div>
                <p className="edu-hero-art-title">Computer Science</p>
                <p className="edu-hero-art-sub">Norton University · 2024–2027</p>
              </div>
              <span className="edu-hero-chip edu-hero-chip-book">
                <i className="bi bi-book"></i> CS Foundations
              </span>
              <span className="edu-hero-chip edu-hero-chip-code">
                <i className="bi bi-code-slash"></i> Frontend First
              </span>
              <span className="edu-hero-chip edu-hero-chip-award">
                <i className="bi bi-award"></i> Full-Stack Path
              </span>
            </div>
          </div>

          <div className="edu-info-cards edu-reveal" data-reveal>
            {education.hero.infoCards.map((card) => (
              <article
                key={card.label}
                className="edu-info-card"
              >
                <div className="edu-info-icon" aria-hidden="true">
                  <i className={`bi ${card.icon}`}></i>
                </div>
                <div className="edu-info-copy">
                  <span className="edu-info-label">{card.label}</span>
                  <span className="edu-info-value">{card.value}</span>
                  {card.sub && <span className="edu-info-sub">{card.sub}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </header>

      {/* School Timeline */}
      <div className="container edu-school-section edu-reveal" data-reveal>
        <div className="edu-section-header">
          <p className="edu-section-label">Academic Timeline</p>
          <h2 className="edu-section-title">My Educational <span className="edu-journey-accent">Journey</span></h2>
          <p className="edu-section-desc">
            Step by step, I'm building a stronger future.
          </p>
        </div>

        <div className="edu-timeline" aria-label="School education timeline">
          {education.schoolTimeline.map((item, index) => (
            <article
              key={item.id}
              className={`edu-timeline-item edu-reveal ${item.status}${item.id === 'primary' || item.id === 'lower-secondary' || item.id === 'upper-secondary' || item.id === 'bac-ii' ? ' edu-timeline-item--photo' : ''}`}
              data-reveal
              onClick={() => setOpenModalId(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setOpenModalId(item.id)
                }
              }}
            >
              <div className="edu-timeline-meta" aria-hidden="true">
                <span className="edu-timeline-stage">Stage {index + 1}</span>
                <span className="edu-timeline-meta-period">{item.period}</span>
              </div>
              <div className="edu-timeline-marker" aria-hidden="true">
                <i className={`bi ${item.icon}`}></i>
                <span className="edu-timeline-number">{index + 1}</span>
              </div>
              <div className="edu-timeline-card">
              {schoolPhotos[item.id] && (
                <span className="edu-school-photo-wrap" aria-hidden="true">
                  <img
                    className="edu-school-photo"
                    src={schoolPhotos[item.id]}
                    alt=""
                    loading="lazy"
                    onError={(e) => e.currentTarget.parentElement.remove()}
                  />
                </span>
              )}
              <div className="edu-timeline-content">
                <div className="edu-timeline-header">
                  <span className="edu-timeline-level">{item.level}</span>
                  <span className="edu-timeline-period">{item.period}</span>
                </div>
                <h3 className="edu-timeline-institution">{item.institution}</h3>
                <p className="edu-timeline-qualification">{item.qualification}</p>
                <p className="edu-timeline-location"><i className="bi bi-geo-alt" aria-hidden="true"></i> {item.location}</p>
                {item.summary && <p className="edu-timeline-summary">{item.summary}</p>}
                {item.major && (
                  <span className="edu-timeline-major">
                    <i className="bi bi-award" aria-hidden="true"></i> {item.major} — {item.examinationType}
                  </span>
                )}
                {item.equivalent && (
                  <span className="edu-timeline-equivalent">{item.equivalent}</span>
                )}
                <span className="edu-view-details">
                  View Details <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </span>
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* University Featured Section */}
      <div className="container edu-university-section edu-reveal" data-reveal>
        <article className="edu-university-card">
          <div className="edu-university-media">
            <div className="edu-university-media-fallback" aria-hidden="true">
              <i className="bi bi-building"></i>
              <span className="edu-university-media-caption">Norton University</span>
            </div>
            {/* Norton University campus photograph */}
            <img
              src="https://cdn.norton-u.com/nu/public_file/images/about/new%20campus.jpg"
              alt="Norton University campus"
              loading="lazy"
              onError={(e) => e.currentTarget.remove()}
            />
          </div>
          <div className="edu-university-info">
            <div className="edu-university-header">
              <div className="edu-university-icon" aria-hidden="true">
                <i className={`bi ${education.university.icon}`}></i>
              </div>
              <div className="edu-university-status">
                <span className="edu-status-badge">{education.university.statusBadge}</span>
                <span className="edu-status-text">{education.university.status}</span>
              </div>
            </div>
            <h2 className="edu-university-name">{education.university.name}</h2>
            <p className="edu-university-degree">{education.university.degree}</p>
            <p className="edu-university-department">{education.university.department}</p>
            <div className="edu-university-period">
              <i className="bi bi-calendar3" aria-hidden="true"></i>
              {education.university.period}
            </div>
            <p className="edu-university-desc">{education.university.description}</p>
          </div>
          <div className="edu-university-overview">
            <h3 className="edu-university-overview-title">
              <i className="bi bi-mortarboard" aria-hidden="true"></i> Academic Overview
            </h3>
            <dl className="edu-university-facts">
              <div>
                <dt>Department</dt>
                <dd>{education.university.department}</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>{education.university.degree}</dd>
              </div>
              <div>
                <dt>Study Period</dt>
                <dd>{education.university.period}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{education.university.status}</dd>
              </div>
            </dl>
            <a className="edu-university-courses-btn" href="#academic-timeline">
              View All Courses <i className="bi bi-arrow-down" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      </div>

      {/* University Academic Timeline */}
      <div className="container edu-academic-section edu-reveal" data-reveal id="academic-timeline">
        <div className="edu-section-header">
          <p className="edu-section-label">Academic Progress</p>
          <h2 className="edu-section-title">Academic Timeline</h2>
          <p className="edu-section-desc">
            Curriculum organized by academic year and semester. Click any semester to expand to course list.
          </p>
        </div>

        <div className="edu-academic-timeline" aria-label="University academic timeline">
          {education.years.map((year) => (
            <article
              key={year.period}
              className={`edu-academic-year ${year.current ? 'is-current' : ''}`}
            >
              <div className="edu-year-marker" aria-hidden="true">
                <span className="edu-year-number">{year.label.charAt(year.label.length - 1)}</span>
              </div>
              <div className="edu-year-card">
                <header className="edu-year-heading">
                  <div className="edu-year-info">
                    <p className="edu-year-period">{year.period}</p>
                    <h3 className="edu-year-label">{year.label}</h3>
                  </div>
                  {year.current && (
                    <span className="edu-current-badge">
                      <span className="edu-current-dot" aria-hidden="true"></span>
                      Current Academic Year
                    </span>
                  )}
                </header>
                <div className="edu-semesters">
                  {year.semesters.map((semester) => (
                    <details
                      key={semester.name}
                      className={`edu-semester ${semester.current ? 'is-current' : ''}`}
                      open={semester.current}
                    >
                      <summary>
                        <div className="edu-semester-summary">
                          <span className="edu-semester-icon" aria-hidden="true">
                            <i className={`bi ${semester.current ? 'bi-hourglass-split' : 'bi-journal-bookmark'}`}></i>
                          </span>
                          <div className="edu-semester-copy">
                            <strong>{semester.name}</strong>
                            <span>{semester.group}</span>
                            <span className="edu-course-count">
                              {semester.courses.length} course{semester.courses.length !== 1 ? 's' : ''}
                            </span>
                            {semester.current && (
                              <span className="edu-semester-progress-badge">In Progress</span>
                            )}
                          </div>
                          {semester.current && (
                            <span className="edu-semester-current-label">Currently Studying</span>
                          )}
                          <i className="bi bi-chevron-down edu-semester-chevron" aria-hidden="true"></i>
                        </div>
                      </summary>
                      {semester.courses.length ? (
                        <ul className="edu-course-list">
                          {semester.courses.map((course) => {
                            const isNetworkingCourse = course === 'Introduction to Networks'
                            return (
                              <li key={course} className={isNetworkingCourse ? 'edu-networking-subject' : ''} onClick={isNetworkingCourse ? () => setNetworkingActive(true) : undefined} style={{ cursor: isNetworkingCourse ? 'pointer' : 'default' }}>
                                <i className={`bi ${getCourseIcon(course)}`} aria-hidden="true"></i>
                                <span>{course}</span>
                              </li>
                            )
                          })}
                        </ul>
                      ) : (
                        <p className="edu-courses-pending">
                          <i className="bi bi-info-circle" aria-hidden="true"></i>
                          Course list for this semester will be updated as studies progress.
                        </p>
                      )}
                      {semester.status && (
                        <p className="edu-semester-status">{semester.status}</p>
                      )}
                    </details>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* About Me & Professional Journey */}
      <div className="container edu-about-section edu-reveal" data-reveal>
        <div className="edu-section-header">
          <p className="edu-section-label">Frontend First · Full-Stack Path</p>
          <h2 className="edu-section-title">Frontend Foundation to Full-Stack Growth</h2>
          <p className="edu-section-desc">
            Starting my career in frontend development with clean, responsive interfaces while expanding into backend and full-stack engineering.
          </p>
        </div>

        <article className="edu-about-card">
          <div className="edu-about-profile">
            <div className="edu-about-icon" aria-hidden="true">
              <i className="bi bi-mortarboard-fill edu-about-icon-cap"></i>
              <i className="bi bi-code-slash edu-about-icon-code"></i>
            </div>
            <h3 className="edu-about-name">CHHAM SOTHEARY</h3>
            <p className="edu-about-subtitle">Frontend First · Future Full-Stack Computer Science Student</p>
          </div>

          <div className="edu-about-content">
            <h3 className="edu-about-heading">About Me & Professional Journey</h3>
            <p className="edu-about-highlight">
              Dedicated Computer Science student at Norton University, starting with modern frontend engineering while actively growing backend skills toward becoming a Full-Stack Developer.
            </p>
            <p className="edu-about-text">
              I am CHHAM SOTHEARY, currently pursuing a Bachelor's Degree in Computer Science (2024–2027) at Norton University's Computer Studies Department. Having completed foundational schooling in Svay Rieng and Phnom Penh, I have dedicated myself to mastering core computing fundamentals—from object-oriented programming, data structures, and databases to Linux system administration and modern web technologies.
            </p>
            <p className="edu-about-text">
              While establishing a solid frontend foundation, I am systematically growing my backend capabilities in PHP, Laravel, and MySQL alongside core computer science subjects, database systems, and server administration. In the future, my goal is to bridge client-side and server-side engineering, evolving into a skilled Full-Stack Developer creating complete, end-to-end web applications.
            </p>
            <div className="edu-about-badges">
              <span className="edu-about-badge">
                <i className="bi bi-building" aria-hidden="true"></i>
                Norton University (2024–2027)
              </span>
              <span className="edu-about-badge">
                <i className="bi bi-layers" aria-hidden="true"></i>
                Frontend First · Backend Growth
              </span>
              <span className="edu-about-badge">
                <i className="bi bi-code-square" aria-hidden="true"></i>
                Future Full-Stack Goal
              </span>
              <span className="edu-about-badge">
                <i className="bi bi-geo-alt" aria-hidden="true"></i>
                Phnom Penh, Cambodia
              </span>
            </div>
          </div>
        </article>
      </div>

      {/* Knowledge Areas */}
      <div className="container edu-knowledge-section edu-reveal" data-reveal>
        <div className="edu-section-header">
          <p className="edu-section-label">Areas of Study</p>
          <h2 className="edu-section-title">Knowledge Areas</h2>
          <p className="edu-section-desc">
            Through my studies, I have explored various fields in computer science.
          </p>
        </div>
        <div className="edu-knowledge-grid">
          {knowledgeAreas.map((area) => (
            <article key={area.title} className="edu-knowledge-card">
              <div className="edu-knowledge-icon" aria-hidden="true">
                <i className={`bi ${area.icon}`}></i>
              </div>
              <h3 className="edu-knowledge-title">{area.title}</h3>
              <div className="edu-knowledge-tags">
                {area.subjects.map((subject) => (
                  <span key={subject} className="edu-knowledge-tag">{subject}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {networkingActive && (
        <div className="container edu-lms-section">
          <NetworkingLMS
            currentLesson={currentLesson}
            completedLessons={completedLessons}
            currentTab={currentTab}
            setCurrentLesson={setCurrentLesson}
            setCompletedLessons={setCompletedLessons}
            setCurrentTab={setCurrentTab}
            notes={notes}
            _setNotes={setNotes}
            quizAnswers={quizAnswers}
            setQuizAnswers={setQuizAnswers}
            _quizScore={quizScore}
            _setQuizScore={setQuizScore}
            goBack={() => setNetworkingActive(false)}
            saveNotes={saveNotes}
          />
        </div>
      )}

      {/* Modal */}
      {school && (
        <Modal isOpen={!!openModalId} onClose={() => setOpenModalId(null)} title={school.institution}>
          <div className="edu-modal-body">
            {schoolPhotos[school.id] && (
              <div className="edu-modal-photo-wrap">
                <img
                  className="edu-modal-photo"
                  src={schoolPhotos[school.id]}
                  alt={school.institution}
                  loading="lazy"
                  onError={(e) => e.currentTarget.parentElement.remove()}
                />
              </div>
            )}
            <div className="edu-modal-header">
              <div className="edu-modal-icon" aria-hidden="true">
                <i className={`bi ${school.icon}`}></i>
              </div>
              <div className="edu-modal-info">
                <h3 className="edu-modal-school">{school.institution}</h3>
                <p className="edu-modal-level">{school.level}</p>
                <p className="edu-modal-qualification">{school.qualification}</p>
                <p className="edu-modal-equivalent">{school.equivalent}</p>
              </div>
            </div>
            <div className="edu-modal-meta">
              <div className="edu-meta-item">
                <span className="edu-meta-label">Location</span>
                <span className="edu-meta-value">{school.location}</span>
              </div>
              <div className="edu-meta-item">
                <span className="edu-meta-label">Study Period</span>
                <span className="edu-meta-value">{school.period}</span>
              </div>
              {school.major && (
                <div className="edu-meta-item">
                  <span className="edu-meta-label">Major</span>
                  <span className="edu-meta-value">{school.major}</span>
                </div>
              )}
              {school.examinationType && (
                <div className="edu-meta-item">
                  <span className="edu-meta-label">Examination Type</span>
                  <span className="edu-meta-value">{school.examinationType}</span>
                </div>
              )}
              {school.examinationCenter && (
                <div className="edu-meta-item">
                  <span className="edu-meta-label">Examination Center</span>
                  <span className="edu-meta-value">{school.examinationCenter}</span>
                </div>
              )}
              {school.achievement && (
                <div className="edu-meta-item">
                  <span className="edu-meta-label">Achievement</span>
                  <span className="edu-meta-value">{school.achievement}</span>
                </div>
              )}
            </div>
            <div className="edu-modal-description">
              <p>{school.description}</p>
            </div>
            <div className="edu-modal-outcomes">
              <h4>Key Learning Outcomes</h4>
              <ul className="edu-outcomes-list">
                {school.keyOutcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
            {school.details && school.details.bacDecision && (
              <div className="edu-modal-detail-section">
                <h4>Examination Decision</h4>
                <p>{school.details.bacDecision}</p>
              </div>
            )}
            {school.details && school.details.bacExaminationCenter && (
              <div className="edu-modal-detail-section">
                <h4>Examination Center</h4>
                <p>{school.details.bacExaminationCenter}</p>
              </div>
            )}
            {school.details && school.details.bacSkills && (
              <div className="edu-modal-detail-section">
                <h4>Skills Developed</h4>
                <p>{school.details.bacSkills}</p>
              </div>
            )}
            {school.details && school.details.bacAchievement && (
              <div className="edu-modal-detail-section">
                <h4>Achievement Significance</h4>
                <p>{school.details.bacAchievement}</p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </section>
  )
}

export default Education