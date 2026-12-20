export interface ScholarProfile {
  fullName: string;
  designation: string;
  fellowshipLine: string;
  department: string;
  institution: string;
  campus: string;
  address: string;
  email: string;
  orcid: string;
  googleScholarUrl: string;
  researchGateUrl: string;
  dblpUrl: string;
  heroHeadline: string;
  heroBio: string;
  researchStatement: string;
  customHeroImage?: string;
}

export interface ScholarMetric {
  value: string;
  label: string;
  context: string;
}

export interface ResearchPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  visualType: 'photo' | 'neural-ode-diagram';
  methodology: string[];
  keyFindings: string[];
  collaborators: string;
  focusDomain: string;
  relatedPubIds: string[];
}

export type PublicationCategory =
  | 'serverless-security'
  | 'distributed-systems'
  | 'algorithms-heuristics';

export interface Publication {
  id: string;
  year: number;
  entryType: 'article' | 'inproceedings';
  title: string;
  authors: string[];
  venue: string;
  publisherSeries: string;
  doi?: string;
  category: PublicationCategory;
  featured?: boolean;
  abstract: string;
  keyTakeaways: string[];
  bibtexKey: string;
  pages?: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  institution: string;
  details: string;
}

export interface CollaboratorEntry {
  name: string;
  role: string;
  affiliation: string;
  location: string;
  focus: string;
}

export interface TechnicalAreaEntry {
  domain: string;
  topics: string;
}

export const IMAGES = {
  workspace: '/src/assets/images/portrait.jpg',
  cloudDatacenter: '/src/assets/images/cse_cloud_datacenter_1797168777056.jpg',
  distributedNodes: '/src/assets/images/cse_distributed_nodes_1797168778406.jpg',
} as const;

export const DEFAULT_PROFILE: ScholarProfile = {
  fullName: 'Deepanjan Mitra',
  designation: 'Senior Research Fellow & Ph.D. Scholar',
  fellowshipLine:
    'Senior Research Fellow · Department of Computer Science and Engineering, University of Calcutta',
  department: 'Department of Computer Science and Engineering',
  institution: 'University of Calcutta',
  campus: 'Technology Campus, Salt Lake',
  address:
    'Acharya Prafulla Chandra Ray Siksha Prangan, JD-2, Sector III, Salt Lake, Kolkata 700106, West Bengal, India',
  email: 'dmcomp_rs@caluniv.ac.in',
  orcid: '0000-0003-4888-7782',
  googleScholarUrl:
    'https://scholar.google.com/scholar?q=%22Deepanjan+Mitra%22+%22University+of+Calcutta%22',
  researchGateUrl: 'https://www.researchgate.net/profile/Deepanjan-Mitra-2',
  dblpUrl: 'https://dblp.org/search?q=Deepanjan+Mitra',
  heroHeadline:
    'Securing serverless cloud architectures and resilient distributed systems.',
  heroBio:
    'I am a Senior Research Fellow and Ph.D. scholar in the Department of Computer Science and Engineering at the University of Calcutta. My research investigates Denial-of-Wallet (DoW) and VSI-DDoS defense in serverless cloud-edge platforms, continuous-time deep learning and lightweight Small Language Models, and consensus resilience in distributed ledger systems.',
  researchStatement:
    'Modern event-driven serverless platforms shift adversarial risk from service outage to stealthy financial exhaustion and autoscaling abuse. My doctoral research bridges systems security, continuous-time neural dynamics, lightweight language models, and formal distributed algorithms—developing frameworks including VSID-BERT, H-NODE, and Neural ODE-LTC alongside privacy-preserving leader election and consensus verification protocols.',
};

export const SCHOLAR_METRICS: ScholarMetric[] = [
  {
    value: '2022–Now',
    label: 'Ph.D. & SRF Tenure',
    context: 'Department of Computer Science and Engineering, University of Calcutta',
  },
  {
    value: '6',
    label: 'Peer-Reviewed Publications',
    context: 'Springer ISSE 2026 · ARES 2026 · IEEE JCC 2025 · ACSS 2026 · Springer LNCS & LNNS',
  },
  {
    value: '3',
    label: 'Partner Universities',
    context: 'University of Calcutta · Umeå University (Sweden) · Ca’ Foscari (Italy)',
  },
  {
    value: '4',
    label: 'Core Research Pillars',
    context: 'Serverless Security · Neural ODEs & SLMs · Cloud-Edge · Distributed Consensus',
  },
];

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: 'serverless-dow-security',
    index: '01',
    title: 'Serverless Cloud-Edge Security (DoW & VSI-DDoS)',
    subtitle: 'Mitigating economic exhaustion and autoscaling abuse across FaaS platforms',
    summary:
      'Characterizing how stealthy Denial-of-Wallet (DoW) and Very Short Intermittent DDoS (VSI-DDoS) attacks exploit serverless autoscaling mechanisms across cloud-edge continuums while evading conventional volumetric thresholds.',
    image: IMAGES.cloudDatacenter,
    imageAlt:
      'Modern cloud computing server rack aisle and structured fiber-optic patch panels in a systems research center',
    visualType: 'photo',
    methodology: [
      'Modeling economic and autoscaling attack surfaces in Function-as-a-Service (FaaS) cloud-edge execution pipelines.',
      'Analyzing fine-grained function state logs, cold-start loops, and execution-duration telemetry under bursty traffic.',
      'Deploying edge-optimized Small Language Models (VSID-BERT) and continuous-time neural detectors with low false-positive rates.',
    ],
    keyFindings: [
      'Introduced VSID-BERT (Springer ISSE 2026), a 14.5M-parameter pre-distilled SLM achieving a ~78% parameter reduction over DistilBERT while improving VSI-DDoS F1-score by up to 3.9 percentage points.',
      'Demonstrated how low-rate DoW and VSI-DDoS patterns bypass traditional DDoS mitigations and degrade QoS.',
    ],
    collaborators:
      'Prof. Nabendu Chaki (University of Calcutta), Dr. Monowar Bhuyan, Prof. Erik Elmroth & Dr. Chanh Nguyen (Umeå University, Sweden)',
    focusDomain: 'Cloud-Edge & Serverless Security',
    relatedPubIds: ['pub-2026-isse', 'pub-2026-ares', 'pub-2025-jcc'],
  },
  {
    id: 'continuous-time-ml',
    index: '02',
    title: 'Continuous-Time Deep Learning & Edge SLMs',
    subtitle: 'Neural ODEs, Liquid Time-Constant networks, and lightweight transformers for telemetry',
    summary:
      'Designing Hierarchical Neural Ordinary Differential Equations (H-NODE), Liquid Time-Constant (LTC) models, and compact pre-distilled language models tailored for irregular cloud telemetry and resource-constrained edge devices.',
    visualType: 'neural-ode-diagram',
    methodology: [
      'Formulating continuous-time hidden state evolution via Neural ODEs to handle asynchronous serverless invocation timestamps.',
      'Decoupling multi-scale latent spaces into slow context drift and fast transient anomaly states (H-NODE).',
      'Fine-tuning compact transformer architectures directly on parallel serverless function state logs for edge inference.',
    ],
    keyFindings: [
      'Introduced H-NODE (ARES 2026), explicitly decoupling slow baseline context from fast transient states to detect multi-scale DoW attacks.',
      'Combined Neural ODEs with Liquid Time-Constant dynamics (IEEE JCC 2025) and compact self-attention log modeling (VSID-BERT, 2026).',
    ],
    collaborators:
      'Prof. Erik Elmroth, Dr. Monowar Bhuyan & Dr. Chanh Nguyen (Umeå University, Sweden), Prof. Nabendu Chaki (University of Calcutta)',
    focusDomain: 'Machine Learning & Deep Learning for Systems',
    relatedPubIds: ['pub-2026-isse', 'pub-2026-ares', 'pub-2025-jcc'],
  },
  {
    id: 'distributed-consensus',
    index: '03',
    title: 'Distributed Systems & Ledger Consensus Resilience',
    subtitle: 'Anonymous leader election and berserk-node detection in probabilistic consensus',
    summary:
      'Designing formally verified distributed protocols that preserve node anonymity during leader election and detect erratic or adversarial consensus behavior via local neighborhood analysis.',
    image: IMAGES.distributedNodes,
    imageAlt:
      'Minimalist machined graphite and steel polyhedral nodes linked by fine silver filaments representing distributed network topology',
    visualType: 'photo',
    methodology: [
      'Formal correctness proofs establishing uniqueness, agreement, and guaranteed termination in synchronous distributed rounds.',
      'Two-hop neighborhood message auditing to isolate erratic ("berserk") participants in probabilistic distributed ledger consensus.',
      'Message complexity analysis and discrete-event simulation across varying network scales and fault densities.',
    ],
    keyFindings: [
      'Designed ALEA (Springer LNNS, CORES 2021), an anonymous leader election protocol requiring no peer-identity knowledge with O(n²) message complexity.',
      'Proposed a two-hop neighborhood berserk detection algorithm (Springer LNCS, ICCCI 2023) for probabilistic consensus in distributed ledgers.',
    ],
    collaborators:
      'Prof. Agostino Cortesi (Ca’ Foscari University of Venice, Italy) & Prof. Nabendu Chaki (University of Calcutta)',
    focusDomain: 'Distributed Systems & Distributed Ledgers',
    relatedPubIds: ['pub-2023-iccci', 'pub-2021-cores'],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-2026-isse',
    year: 2026,
    entryType: 'article',
    title:
      'VSID-BERT: A Lightweight SLM Framework for Unmasking VSI-DDoS Attacks in Serverless Cloud-Edge Continuum',
    authors: ['Deepanjan Mitra', 'Chanh Nguyen', 'Monowar Bhuyan'],
    venue: 'Innovations in Systems and Software Engineering',
    publisherSeries: 'Springer · Journal Article',
    doi: '10.1007/s11334-026-00660-6',
    category: 'serverless-security',
    featured: true,
    abstract:
      'The serverless cloud-edge continuum unifies compute planes for Function-as-a-Service (FaaS) deployments, but its granular, event-driven autoscaling expands the attack surface to low-volume Very Short Intermittent DDoS (VSI-DDoS) attacks that induce wasteful function creation-and-destruction loops and degrade Quality of Service. We propose VSID-BERT, a lightweight VSI-DDoS detection framework built by fine-tuning a compact, pre-distilled Small Language Model (SLM) directly on serverless function state logs. Designed for resource-constrained edge nodes, VSID-BERT uses self-attention to preserve sequential causal context across thousands of parallel log entries, achieving a ~78% parameter reduction (14.5M parameters) relative to DistilBERT while improving F1-score over baseline SLMs by up to 3.9 percentage points.',
    keyTakeaways: [
      'Lightweight 14.5M-parameter Small Language Model (~78% smaller than DistilBERT) tailored for edge deployment.',
      'Operates directly on serverless function state logs to capture causal patterns missed by numeric-feature baselines.',
      'Improves F1-score by up to 3.9 percentage points (4.3% relative gain) on complex VSI-DDoS scenarios.',
    ],
    bibtexKey: 'mitra2026vsidbert',
  },
  {
    id: 'pub-2026-ares',
    year: 2026,
    entryType: 'inproceedings',
    title:
      'H-NODE: Learning Multi-scale Dynamics for Detecting Denial-of-Wallet Attacks in Serverless Systems',
    authors: ['Deepanjan Mitra', 'Erik Elmroth', 'Nabendu Chaki', 'Monowar Bhuyan'],
    venue: '21st International Conference on Availability, Reliability and Security (ARES 2026)',
    publisherSeries: 'International Conference Proceedings · Cloud & Serverless Security',
    category: 'serverless-security',
    featured: true,
    abstract:
      'Event-driven serverless architectures exhibit highly irregular, multi-scale traffic fluctuations that challenge discrete-time anomaly detectors. This paper introduces H-NODE (Hierarchical Neural ODE), a continuous-time machine learning framework for detecting Denial-of-Wallet (DoW) attacks in serverless systems. By explicitly decoupling latent state evolution into a slow context state tracking long-horizon baseline drift and a fast transient state capturing short-lived deviations, H-NODE uncovers stealthy multi-scale financial exhaustion attacks while substantially reducing false positives under legitimate bursty workloads.',
    keyTakeaways: [
      'Decouples continuous-time latent trajectories into slow baseline context and fast transient anomaly streams.',
      'Handles asynchronous, irregularly sampled Function-as-a-Service (FaaS) telemetry natively.',
      'Developed in collaboration between the University of Calcutta and Umeå University, Sweden.',
    ],
    bibtexKey: 'mitra2026hnode',
  },
  {
    id: 'pub-2026-acss',
    year: 2026,
    entryType: 'inproceedings',
    title:
      'An Analysis of a Frequency-Based Heuristic Algorithm for Solving the Wordle Puzzle',
    authors: ['Utteya Prasad Pal', 'Rishov Nag', 'Deepanjan Mitra'],
    venue:
      'Applied Computing for Software and Smart Systems (13th International Symposium, ACSS 2026)',
    publisherSeries: 'Springer Nature · pp. 147–158',
    doi: '10.1007/978-3-032-47006-5_9',
    pages: '147–158',
    category: 'algorithms-heuristics',
    featured: true,
    abstract:
      'Wordle is a word-guessing puzzle where each attempt produces colored feedback—green, yellow, or gray—that progressively narrows the candidate space. This paper analyzes a lightweight solver built around letter-frequency statistics within a formal state-based framework covering constraint extraction, dictionary pruning, and scoring. Rather than running costly feedback-partition simulations as in entropy-based solvers, the algorithm selects each next guess by maximizing the cumulative frequency of its distinct letters among remaining plausible words. Evaluated on a 5,345-word benchmark from a 5,758-word dictionary, the heuristic averages 4.046 guesses per solved game with a 93.5% win rate within six attempts while running orders of magnitude faster per turn than entropy-based approaches.',
    keyTakeaways: [
      'Formulates constraint extraction, dictionary pruning, and letter-frequency scoring in a clean state-based framework.',
      'Averages 4.046 guesses per solved game with a 93.5% success rate across a 5,345-word benchmark.',
      'Operates orders of magnitude faster per turn than feedback-partition entropy solvers and motivates hybrid designs.',
    ],
    bibtexKey: 'pal2026analysis',
  },
  {
    id: 'pub-2025-jcc',
    year: 2025,
    entryType: 'inproceedings',
    title:
      'Detecting Denial of Wallet Attacks in Serverless Computing: A Neural ODE-LTC Approach',
    authors: ['Deepanjan Mitra', 'Nabendu Chaki', 'Monowar Bhuyan'],
    venue: '2025 IEEE International Conference on Joint Cloud Computing (JCC)',
    publisherSeries: 'IEEE · pp. 125–130',
    doi: '10.1109/JCC67032.2025.00021',
    pages: '125–130',
    category: 'serverless-security',
    featured: true,
    abstract:
      'Pay-per-use serverless computing introduces Denial-of-Wallet (DoW) threats, wherein adversaries craft invocation patterns designed to force financial exhaustion rather than immediate service unavailability. We propose a continuous-time detection methodology combining Neural Ordinary Differential Equations (Neural ODEs) with Liquid Time-Constant (LTC) networks to model adaptive temporal dependencies in FaaS execution traces, enabling timely identification of stealthy DoW attacks across dynamic cloud workloads.',
    keyTakeaways: [
      'Integrates Neural ODEs with Liquid Time-Constant (LTC) dynamics for serverless threat detection.',
      'Targets forced financial exhaustion patterns that evade conventional volumetric DDoS defenses.',
      'Published in IEEE JCC 2025 (DOI: 10.1109/JCC67032.2025.00021).',
    ],
    bibtexKey: 'mitra2025detecting',
  },
  {
    id: 'pub-2023-iccci',
    year: 2023,
    entryType: 'inproceedings',
    title:
      'A Two-Hop Neighborhood Based Berserk Detection Algorithm for Probabilistic Model of Consensus in Distributed Ledger Systems',
    authors: ['Deepanjan Mitra', 'Agostino Cortesi', 'Nabendu Chaki'],
    venue: '15th International Conference on Computational Collective Intelligence (ICCCI 2023)',
    publisherSeries: 'Springer · Lecture Notes in Computer Science (LNCS), Vol. 14162, pp. 379–391',
    doi: '10.1007/978-3-031-41456-5_29',
    pages: '379–391',
    category: 'distributed-systems',
    featured: true,
    abstract:
      'Probabilistic consensus mechanisms in distributed ledger systems are vulnerable to erratic or malicious participants ("berserk" nodes) that disrupt agreement convergence. We present a two-hop neighborhood based berserk detection algorithm that leverages localized peer observations across two-hop overlays to detect anomalous voting and propagation behavior without imposing global coordination bottlenecks.',
    keyTakeaways: [
      'Uses localized two-hop neighborhood verification to isolate erratic consensus nodes.',
      'Strengthens convergence reliability for probabilistic consensus in distributed ledgers.',
      'Joint work with Ca’ Foscari University of Venice and the University of Calcutta (Springer LNCS 14162).',
    ],
    bibtexKey: 'mitra2023twohop',
  },
  {
    id: 'pub-2021-cores',
    year: 2021,
    entryType: 'inproceedings',
    title:
      'ALEA: An Anonymous Leader Election Algorithm for Synchronous Distributed Systems',
    authors: ['Deepanjan Mitra', 'Agostino Cortesi', 'Nabendu Chaki'],
    venue:
      'International Conference on Computer Recognition Systems (CORES 2021) — Progress in Image Processing, Pattern Recognition and Communication Systems',
    publisherSeries: 'Springer · Lecture Notes in Networks and Systems (LNNS), pp. 46–58',
    doi: '10.1007/978-3-030-81523-3_5',
    pages: '46–58',
    category: 'distributed-systems',
    abstract:
      'Leader election is a foundational coordination primitive in distributed networks, yet classical protocols frequently expose node identities during selection. This work introduces ALEA, an anonymous leader election algorithm for synchronous distributed systems that designates a unique leader without requiring participating nodes to know the identities of other nodes in the network. We provide formal proofs of uniqueness, agreement, and termination, establish O(n²) message complexity for n nodes, and evaluate protocol behavior experimentally.',
    keyTakeaways: [
      'Preserves node anonymity throughout synchronous leader election without global identity tables.',
      'Provides formal proofs of uniqueness, agreement, and termination.',
      'Achieves O(n²) total message complexity with experimental performance validation.',
    ],
    bibtexKey: 'mitra2021alea',
  },
];

export const EDUCATION_AND_APPOINTMENTS: TimelineEntry[] = [
  {
    period: 'Dec 2022 – Present',
    role: 'Ph.D. Scholar & Senior Research Fellow',
    institution: 'Department of Computer Science and Engineering, University of Calcutta',
    details:
      'Doctoral research in serverless cloud-edge security (Denial-of-Wallet and VSI-DDoS detection), continuous-time deep learning (Neural ODEs & LTCs), lightweight Small Language Models, and resilient distributed systems.',
  },
  {
    period: '2020 – 2022',
    role: 'M.Tech. in Computer Science & Engineering',
    institution: 'University of Calcutta, Kolkata',
    details:
      'Postgraduate engineering degree focused on distributed systems, consensus protocols, and formal algorithm analysis.',
  },
  {
    period: '2018 – 2020',
    role: 'M.Sc. in Computer Science & Engineering',
    institution: 'University of Calcutta, Kolkata',
    details:
      'Graduate study in computer science theory, distributed computing, and machine learning.',
  },
  {
    period: '2015 – 2018',
    role: 'B.Sc. (Honours) in Computer Science',
    institution: 'University of Calcutta, Kolkata',
    details:
      'Undergraduate honours training in algorithms, data structures, operating systems, computer networks, and mathematical foundations of computing.',
  },
];

export const COLLABORATORS: CollaboratorEntry[] = [
  {
    name: 'Prof. Nabendu Chaki',
    role: 'Professor & Former Head of Department · Founding Chair, ACM Professional Chapter, Kolkata',
    affiliation: 'Department of Computer Science and Engineering, University of Calcutta',
    location: 'Kolkata, India',
    focus:
      'Distributed systems, software engineering, cloud computing & security, IoT and cyber-physical systems, blockchain & smart contracts, and image processing.',
  },
  {
    name: 'Dr. Monowar Bhuyan',
    role: 'Associate Professor & Docent · WASP Fellow · Leader, Cyber Analytics and Learning Group & Research Leader, ADS Lab',
    affiliation: 'Department of Computing Science, Umeå University',
    location: 'Umeå, Sweden',
    focus:
      'Machine learning and edge AI, network & telemetry anomaly detection, systems and AI security/privacy, and autonomous distributed systems.',
  },
  {
    name: 'Prof. Erik Elmroth',
    role: 'Professor of Computing Science · Head, Autonomous Distributed Systems Lab (ADS Lab) · Co-Founder & Chief Scientist, Elastisys AB',
    affiliation: 'Department of Computing Science, Umeå University',
    location: 'Umeå, Sweden',
    focus:
      'Cloud and edge computing architectures, autonomic computing and feedback control, QoS and eco-efficient resource allocation, and microservice anomaly detection.',
  },
  {
    name: 'Prof. Agostino Cortesi',
    role: 'Professor of Computer Science · Coordinator, Ph.D. Programme in Computer Science',
    affiliation: 'Department of Environmental Sciences, Informatics and Statistics (DAIS), Ca’ Foscari University of Venice',
    location: 'Venice, Italy',
    focus:
      'Static program analysis, abstract interpretation, software engineering, non-functional requirements, database watermarking, and program verification & vulnerability discovery.',
  },
  {
    name: 'Dr. Chanh Nguyen',
    role: 'Researcher (Ph.D., WASP), Distributed Systems Research Group',
    affiliation: 'Department of Computing Science, Umeå University',
    location: 'Umeå, Sweden',
    focus:
      'Distributed systems, mobile edge clouds (MECs), serverless computing & proactive cold-start scheduling, cloud robotics, and resource management middleware.',
  },
];

export const TECHNICAL_AREAS: TechnicalAreaEntry[] = [
  {
    domain: 'Serverless & Cloud-Edge Security',
    topics:
      'Function-as-a-Service (FaaS), Denial-of-Wallet (DoW) & VSI-DDoS threat modeling, autoscaling abuse mitigation, cloud-edge telemetry',
  },
  {
    domain: 'Deep Learning & Edge SLMs',
    topics:
      'Neural Ordinary Differential Equations (Neural ODEs), Hierarchical Neural ODE (H-NODE), Liquid Time-Constant (LTC) networks, lightweight Small Language Models (VSID-BERT)',
  },
  {
    domain: 'Distributed Systems & Ledgers',
    topics:
      'Synchronous anonymous leader election (ALEA), probabilistic consensus, two-hop neighborhood fault and berserk-node detection',
  },
  {
    domain: 'Formal Analysis & Systems Prototyping',
    topics:
      'Uniqueness, agreement & termination proofs, message complexity analysis, edge log-stream evaluation & testbed experimentation',
  },
];

export function formatBibtex(pub: Publication): string {
  const authorStr = pub.authors.join(' and ');
  const venueField = pub.entryType === 'article' ? 'journal  ' : 'booktitle';
  const lines = [
    `@${pub.entryType}{${pub.bibtexKey},`,
    `  title     = {${pub.title}},`,
    `  author    = {${authorStr}},`,
    `  ${venueField} = {${pub.venue}},`,
  ];
  if (pub.pages) {
    lines.push(`  pages     = {${pub.pages}},`);
  }
  lines.push(`  year      = {${pub.year}},`);
  if (pub.doi) {
    lines.push(`  doi       = {${pub.doi}}`);
  } else {
    lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, '');
  }
  lines.push('}');
  return lines.join('\n');
}

export function formatApa(pub: Publication): string {
  const authors = pub.authors.join(', ');
  const doiPart = pub.doi ? ` https://doi.org/${pub.doi}` : '';
  if (pub.entryType === 'article') {
    return `${authors} (${pub.year}). ${pub.title}. ${pub.venue}.${doiPart}`;
  }
  return `${authors} (${pub.year}). ${pub.title}. In ${pub.venue} (${pub.publisherSeries}).${doiPart}`;
}

export function formatIeee(pub: Publication): string {
  const authors = pub.authors.join(', ');
  const pagesPart = pub.pages ? `, pp. ${pub.pages}` : '';
  const doiPart = pub.doi ? ` doi: ${pub.doi}.` : '';
  if (pub.entryType === 'article') {
    return `${authors}, "${pub.title}," ${pub.venue}${pagesPart}, ${pub.year}.${doiPart}`;
  }
  return `${authors}, "${pub.title}," in ${pub.venue}${pagesPart}, ${pub.year}.${doiPart}`;
}

