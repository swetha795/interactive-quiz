import { CategoryId, CategoryInfo, PerformanceFeedback, Question } from '../types/quiz';
import generalKnowledgeImage from '../assets/images/cat_general_knowledge_1797771826913.jpg';
import technologyImage from '../assets/images/cat_technology_1797771826404.jpg';
import scienceImage from '../assets/images/cat_science_1797771829230.jpg';
import programmingImage from '../assets/images/cat_programming_1797771829063.jpg';

export const QUIZ_CATEGORIES: CategoryInfo[] = [
  {
    id: 'general-knowledge',
    name: 'General Knowledge',
    shortDescription:
      'World geography, history landmarks, art, culture, and everyday facts worth knowing.',
    durationSeconds: 300,
    imageUrl: generalKnowledgeImage,
    imageAlt: 'Deep emerald ceramic globe, brushed brass compass, and folded contour map on ivory surface',
    difficultyLabel: 'All levels',
    questions: [
      {
        id: 'gk-1',
        question: 'Which ocean is the largest and deepest on Earth?',
        options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
        correctAnswer: 'Pacific Ocean',
        explanation:
          'The Pacific Ocean covers about one-third of Earth’s surface and contains the Mariana Trench, the deepest known oceanic trench.',
      },
      {
        id: 'gk-2',
        question: 'In which city is the famous Louvre Museum located?',
        options: ['Rome', 'Paris', 'Madrid', 'Vienna'],
        correctAnswer: 'Paris',
        explanation:
          'The Louvre sits on the Right Bank of the Seine in Paris, France, and is the world’s largest art museum.',
      },
      {
        id: 'gk-3',
        question: 'Which country is home to the Great Pyramid of Giza?',
        options: ['Jordan', 'Egypt', 'Morocco', 'Greece'],
        correctAnswer: 'Egypt',
        explanation:
          'Built around 2570 BCE for Pharaoh Khufu, the Great Pyramid stands on the Giza plateau near Cairo, Egypt.',
      },
      {
        id: 'gk-4',
        question: 'What is the capital city of Japan?',
        options: ['Kyoto', 'Osaka', 'Tokyo', 'Hiroshima'],
        correctAnswer: 'Tokyo',
        explanation:
          'Tokyo became Japan’s capital in 1868 when the imperial residence moved there from Kyoto.',
      },
      {
        id: 'gk-5',
        question: 'Which continent has the largest number of countries?',
        options: ['Asia', 'Europe', 'Africa', 'South America'],
        correctAnswer: 'Africa',
        explanation:
          'Africa is home to 54 recognized sovereign nations, more than any other continent.',
      },
      {
        id: 'gk-6',
        question: 'Who wrote the classic novel "Pride and Prejudice"?',
        options: ['Charlotte Brontë', 'Jane Austen', 'Mary Shelley', 'Emily Dickinson'],
        correctAnswer: 'Jane Austen',
        explanation:
          'Published in 1813, "Pride and Prejudice" is Jane Austen’s most celebrated novel exploring manners and relationships.',
      },
      {
        id: 'gk-7',
        question: 'Which river flows through the heart of Egypt?',
        options: ['Amazon River', 'Tigris River', 'Nile River', 'Danube River'],
        correctAnswer: 'Nile River',
        explanation:
          'The Nile flows northward across northeastern Africa into the Mediterranean Sea and shaped ancient Egyptian civilization.',
      },
      {
        id: 'gk-8',
        question: 'How many days are there in a standard leap year?',
        options: ['364', '365', '366', '367'],
        correctAnswer: '366',
        explanation:
          'A leap year adds an extra day—February 29—every four years to keep calendars aligned with Earth’s orbit around the Sun.',
      },
      {
        id: 'gk-9',
        question: 'Which language has the most native speakers worldwide?',
        options: ['English', 'Mandarin Chinese', 'Spanish', 'Hindi'],
        correctAnswer: 'Mandarin Chinese',
        explanation:
          'Mandarin Chinese has over 900 million native speakers, making it the most widely spoken first language globally.',
      },
      {
        id: 'gk-10',
        question: 'What is the tallest mountain peak above sea level on Earth?',
        options: ['K2', 'Mount Kilimanjaro', 'Mount Everest', 'Mont Blanc'],
        correctAnswer: 'Mount Everest',
        explanation:
          'Located in the Himalayas on the border of Nepal and Tibet, Mount Everest rises 8,848.86 meters above sea level.',
      },
      {
        id: 'gk-11',
        question: 'Which instrument is traditionally known as having 88 keys?',
        options: ['Accordion', 'Piano', 'Harpsichord', 'Xylophone'],
        correctAnswer: 'Piano',
        explanation:
          'A standard modern piano has 52 white keys and 36 black keys, totaling 88 keys spanning over seven octaves.',
      },
      {
        id: 'gk-12',
        question: 'What is the official currency of Switzerland?',
        options: ['Euro', 'Swiss Franc', 'Pound Sterling', 'Krone'],
        correctAnswer: 'Swiss Franc',
        explanation:
          'Switzerland uses the Swiss Franc (CHF) rather than the Euro, even though it borders several Eurozone countries.',
      },
    ],
  },
  {
    id: 'technology',
    name: 'Technology',
    shortDescription:
      'Modern computing, networking, web fundamentals, hardware concepts, and digital literacy.',
    durationSeconds: 300,
    imageUrl: technologyImage,
    imageAlt: 'Layered frosted mint glass and emerald anodized aluminum circuit wafers on an ivory plinth',
    difficultyLabel: 'Beginner friendly',
    questions: [
      {
        id: 'tech-1',
        question: 'What does CPU stand for in a computer?',
        options: [
          'Central Processing Unit',
          'Computer Power Utility',
          'Core Program Unit',
          'Central Peripheral Utility',
        ],
        correctAnswer: 'Central Processing Unit',
        explanation:
          'The CPU is the primary component that executes program instructions and coordinates basic computer operations.',
      },
      {
        id: 'tech-2',
        question: 'Which protocol ensures encrypted communication between a browser and a website?',
        options: ['HTTP', 'FTP', 'HTTPS', 'SMTP'],
        correctAnswer: 'HTTPS',
        explanation:
          'HTTPS layers TLS encryption on top of HTTP so data sent between your browser and a server stays private and tamper-resistant.',
      },
      {
        id: 'tech-3',
        question: 'Which type of memory loses its stored data when the power is turned off?',
        options: ['SSD', 'RAM', 'USB Flash Drive', 'Hard Disk Drive'],
        correctAnswer: 'RAM',
        explanation:
          'RAM (Random Access Memory) is volatile memory used for active programs and clears immediately once power stops.',
      },
      {
        id: 'tech-4',
        question: 'What does the acronym "URL" stand for?',
        options: [
          'Universal Reference Link',
          'Uniform Resource Locator',
          'Unified Routing Layer',
          'User Redirect Location',
        ],
        correctAnswer: 'Uniform Resource Locator',
        explanation:
          'A URL specifies the exact address of a resource on the web and the protocol used to retrieve it.',
      },
      {
        id: 'tech-5',
        question: 'Which company originally developed the Android operating system before Google acquired it?',
        options: ['Nokia', 'Android Inc.', 'Samsung', 'Microsoft'],
        correctAnswer: 'Android Inc.',
        explanation:
          'Android Inc. was founded in 2003 by Andy Rubin and colleagues before Google acquired the company in 2005.',
      },
      {
        id: 'tech-6',
        question: 'What is the main purpose of DNS on the internet?',
        options: [
          'Compress images for faster loading',
          'Translate domain names into IP addresses',
          'Scan emails for viruses',
          'Boost Wi-Fi signal strength',
        ],
        correctAnswer: 'Translate domain names into IP addresses',
        explanation:
          'The Domain Name System acts like the internet’s phonebook, turning readable names like example.com into numeric IP addresses.',
      },
      {
        id: 'tech-7',
        question: 'How many bits make up one standard byte?',
        options: ['4 bits', '8 bits', '16 bits', '32 bits'],
        correctAnswer: '8 bits',
        explanation:
          'One byte consists of 8 binary bits, which can represent 256 distinct values from 0 to 255.',
      },
      {
        id: 'tech-8',
        question: 'Which wireless technology is designed for short-range connections like wireless headphones?',
        options: ['Bluetooth', 'GPS', 'Ethernet', 'Fiber Optics'],
        correctAnswer: 'Bluetooth',
        explanation:
          'Bluetooth enables low-power, short-range wireless links between nearby personal devices such as phones and audio gear.',
      },
      {
        id: 'tech-9',
        question: 'What does "cloud storage" allow users to do?',
        options: [
          'Print files without ink',
          'Save and access data on remote servers over the internet',
          'Double a laptop’s battery capacity',
          'Connect monitors without cables',
        ],
        correctAnswer: 'Save and access data on remote servers over the internet',
        explanation:
          'Cloud storage keeps files on maintained remote data centers so you can reach them securely from any connected device.',
      },
      {
        id: 'tech-10',
        question: 'Which hardware device connects multiple networks together and directs internet traffic?',
        options: ['Monitor', 'Router', 'Printer', 'Webcam'],
        correctAnswer: 'Router',
        explanation:
          'A router forwards data packets between your local network and your internet service provider, directing traffic to the right device.',
      },
      {
        id: 'tech-11',
        question: 'What is phishing in cybersecurity?',
        options: [
          'Speeding up database lookups',
          'Backing up important documents weekly',
          'Tricking people into revealing sensitive info via fake messages',
          'Updating device drivers automatically',
        ],
        correctAnswer: 'Tricking people into revealing sensitive info via fake messages',
        explanation:
          'Phishing attacks imitate trusted organizations via email or websites to steal passwords, banking data, or personal details.',
      },
      {
        id: 'tech-12',
        question: 'Which image format supports lossless compression and transparent backgrounds?',
        options: ['JPEG', 'PNG', 'BMP', 'RAW'],
        correctAnswer: 'PNG',
        explanation:
          'PNG preserves exact image quality without compression artifacts and supports alpha transparency for logos and UI graphics.',
      },
    ],
  },
  {
    id: 'science',
    name: 'Science',
    shortDescription:
      'Essential biology, chemistry, physics, earth systems, and astronomy principles.',
    durationSeconds: 300,
    imageUrl: scienceImage,
    imageAlt: 'Clear borosilicate Erlenmeyer flask with soft mint liquid beside a glass prism and emerald mineral',
    difficultyLabel: 'All levels',
    questions: [
      {
        id: 'sci-1',
        question: 'Which planet in our solar system is known as the "Red Planet"?',
        options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
        correctAnswer: 'Mars',
        explanation:
          'Iron oxide (rust) dust across the Martian surface gives Mars its distinctive reddish appearance.',
      },
      {
        id: 'sci-2',
        question: 'What is the chemical symbol for water?',
        options: ['O2', 'CO2', 'H2O', 'NaCl'],
        correctAnswer: 'H2O',
        explanation:
          'Each water molecule consists of two hydrogen atoms covalently bonded to one oxygen atom.',
      },
      {
        id: 'sci-3',
        question: 'Which gas do plants primarily absorb during photosynthesis?',
        options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Helium'],
        correctAnswer: 'Carbon Dioxide',
        explanation:
          'Plants take in carbon dioxide through tiny pores called stomata and use sunlight to convert it with water into glucose and oxygen.',
      },
      {
        id: 'sci-4',
        question: 'What is the hardest naturally occurring mineral on the Mohs scale?',
        options: ['Quartz', 'Topaz', 'Corundum', 'Diamond'],
        correctAnswer: 'Diamond',
        explanation:
          'Diamond ranks 10 on the Mohs hardness scale because its carbon atoms form a remarkably strong tetrahedral lattice.',
      },
      {
        id: 'sci-5',
        question: 'Which part of a cell is often described as its powerhouse because it generates ATP?',
        options: ['Nucleus', 'Mitochondrion', 'Ribosome', 'Cell Wall'],
        correctAnswer: 'Mitochondrion',
        explanation:
          'Mitochondria convert nutrients into ATP (adenosine triphosphate), the usable energy currency for cellular processes.',
      },
      {
        id: 'sci-6',
        question: 'At standard atmospheric pressure, at what temperature does pure water boil?',
        options: ['90°C', '100°C', '110°C', '120°C'],
        correctAnswer: '100°C',
        explanation:
          'Pure water boils at 100°C (212°F) at sea level where atmospheric pressure equals 1 atm.',
      },
      {
        id: 'sci-7',
        question: 'Which force pulls objects toward the center of the Earth?',
        options: ['Magnetism', 'Friction', 'Gravity', 'Inertia'],
        correctAnswer: 'Gravity',
        explanation:
          'Gravity is the fundamental attractive force between objects with mass, keeping us grounded and planets in orbit.',
      },
      {
        id: 'sci-8',
        question: 'Which gas makes up roughly 78% of Earth’s atmosphere?',
        options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'],
        correctAnswer: 'Nitrogen',
        explanation:
          'Dry air is approximately 78% nitrogen, 21% oxygen, and 1% trace gases including argon and carbon dioxide.',
      },
      {
        id: 'sci-9',
        question: 'Which vitamin does human skin naturally synthesize when exposed to sunlight?',
        options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin B12'],
        correctAnswer: 'Vitamin D',
        explanation:
          'UVB rays trigger cholesterol compounds in the skin to produce vitamin D, which supports calcium absorption and bone health.',
      },
      {
        id: 'sci-10',
        question: 'What is the speed of light in a vacuum (approximately)?',
        options: ['30,000 km/s', '300,000 km/s', '3,000 km/s', '3,000,000 km/s'],
        correctAnswer: '300,000 km/s',
        explanation:
          'Light travels at roughly 299,792 kilometers per second in a vacuum—fast enough to circle Earth over seven times in one second.',
      },
      {
        id: 'sci-11',
        question: 'Which organ in the human body pumps blood throughout the circulatory system?',
        options: ['Lungs', 'Liver', 'Heart', 'Kidneys'],
        correctAnswer: 'Heart',
        explanation:
          'The heart is a muscular four-chambered organ that pumps oxygenated blood to tissues and returns oxygen-poor blood to the lungs.',
      },
      {
        id: 'sci-12',
        question: 'Which subatomic particle carries a negative electrical charge?',
        options: ['Proton', 'Neutron', 'Electron', 'Photon'],
        correctAnswer: 'Electron',
        explanation:
          'Electrons carry a negative charge and orbit the positively charged atomic nucleus composed of protons and neutrons.',
      },
    ],
  },
  {
    id: 'programming',
    name: 'Programming',
    shortDescription:
      'Core coding logic, HTML/CSS/JS basics, data structures, and clean software practices.',
    durationSeconds: 300,
    imageUrl: programmingImage,
    imageAlt: 'Interlocking matte emerald, mint, and ivory geometric blocks beside a matte green mechanical keycap',
    difficultyLabel: 'Beginner friendly',
    questions: [
      {
        id: 'prog-1',
        question: 'Which HTML element is used to create a clickable hyperlink?',
        options: ['<link>', '<a>', '<href>', '<url>'],
        correctAnswer: '<a>',
        explanation:
          'The anchor element <a> with an href attribute defines links to other web pages, files, or page sections.',
      },
      {
        id: 'prog-2',
        question: 'In JavaScript, which keyword declares a variable whose binding cannot be reassigned?',
        options: ['var', 'let', 'const', 'static'],
        correctAnswer: 'const',
        explanation:
          'const creates a block-scoped constant binding that cannot be reassigned, helping prevent accidental changes.',
      },
      {
        id: 'prog-3',
        question: 'Which CSS property controls the text color of an element?',
        options: ['font-color', 'text-style', 'color', 'foreground'],
        correctAnswer: 'color',
        explanation:
          'The standard CSS property for setting an element’s text color is simply "color", accepting hex, rgb, or named values.',
      },
      {
        id: 'prog-4',
        question: 'Which data structure follows the First-In, First-Out (FIFO) principle?',
        options: ['Stack', 'Queue', 'Tree', 'Graph'],
        correctAnswer: 'Queue',
        explanation:
          'Like a line at a counter, a queue processes the earliest added item first (FIFO), whereas a stack uses LIFO.',
      },
      {
        id: 'prog-5',
        question: 'What is the index of the first element in a JavaScript array?',
        options: ['1', '-1', '0', '2'],
        correctAnswer: '0',
        explanation:
          'JavaScript arrays are zero-indexed, meaning the first item sits at index 0 and the last item at length - 1.',
      },
      {
        id: 'prog-6',
        question: 'Which operator checks both value AND data type equality in JavaScript?',
        options: ['=', '==', '===', '!='],
        correctAnswer: '===',
        explanation:
          'Strict equality (===) compares values without automatic type conversion, so 5 === "5" evaluates to false.',
      },
      {
        id: 'prog-7',
        question: 'What does "Git" primarily help developers manage?',
        options: [
          'Database backups only',
          'Source code version history and collaboration',
          'Screen brightness settings',
          'Image editing layers',
        ],
        correctAnswer: 'Source code version history and collaboration',
        explanation:
          'Git is a distributed version control system that tracks changes, supports branches, and lets teams safely merge code.',
      },
      {
        id: 'prog-8',
        question: 'In React, what hook is commonly used to store local state inside a functional component?',
        options: ['useLoop', 'useState', 'useClass', 'useStyle'],
        correctAnswer: 'useState',
        explanation:
          'useState returns the current state value and a setter function that triggers a component re-render when updated.',
      },
      {
        id: 'prog-9',
        question: 'Which loop structure checks its condition after executing the loop body at least once?',
        options: ['for loop', 'while loop', 'do...while loop', 'for...of loop'],
        correctAnswer: 'do...while loop',
        explanation:
          'A do...while loop always runs its block once before testing the condition to decide whether to repeat.',
      },
      {
        id: 'prog-10',
        question: 'What does JSON stand for?',
        options: [
          'JavaScript Object Notation',
          'Java Standard Online Network',
          'Joint System Output Node',
          'JavaScript Ordered Numbers',
        ],
        correctAnswer: 'JavaScript Object Notation',
        explanation:
          'JSON is a lightweight, human-readable text format widely used for exchanging structured data across web applications.',
      },
      {
        id: 'prog-11',
        question: 'Which programming concept lets a function call itself to solve smaller subproblems?',
        options: ['Iteration', 'Recursion', 'Compilation', 'Abstraction'],
        correctAnswer: 'Recursion',
        explanation:
          'Recursion breaks a problem into simpler versions of itself and relies on a base case to stop calling further.',
      },
      {
        id: 'prog-12',
        question: 'What is the purpose of writing clear comments and descriptive variable names?',
        options: [
          'Make the file size larger',
          'Bypass browser security',
          'Improve code readability and maintainability',
          'Prevent code from needing tests',
        ],
        correctAnswer: 'Improve code readability and maintainability',
        explanation:
          'Clear naming and concise comments help both teammates and your future self understand intent quickly when maintaining software.',
      },
    ],
  },
];

export const TOTAL_QUESTIONS_COUNT = QUIZ_CATEGORIES.reduce(
  (sum, category) => sum + category.questions.length,
  0
);

export function getCategoryById(id: CategoryId): CategoryInfo {
  return QUIZ_CATEGORIES.find((cat) => cat.id === id) ?? QUIZ_CATEGORIES[0];
}

export function shuffleQuestions(questions: Question[]): Question[] {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getPerformanceFeedback(percentage: number): PerformanceFeedback {
  if (percentage >= 90) {
    return {
      label: 'Excellent performance',
      message:
        'Outstanding mastery. You answered nearly every question accurately and demonstrated strong command of the material.',
      tone: 'excellent',
    };
  }
  if (percentage >= 70) {
    return {
      label: 'Great job',
      message:
        'Well done! You built a solid score. Reviewing the few missed explanations will push you even higher next round.',
      tone: 'great',
    };
  }
  if (percentage >= 50) {
    return {
      label: 'Good effort',
      message:
        'A respectable start with plenty of promising instincts. Take a quick look through the answer review to lock in key concepts.',
      tone: 'good',
    };
  }
  return {
    label: 'Keep practising',
    message:
      'Every strong foundation starts with practice. Read each explanation carefully and try the quiz again whenever you are ready.',
    tone: 'practice',
  };
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
