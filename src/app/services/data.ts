export type ServiceData = {
  slug: string
  label: string
  tagline: string
  description: string
  color: 'teal' | 'green' | 'gold' | 'navy'
  engagementFee: string
  breakdown: { title: string; items: string[] }[]
  why: string
}

export const services: ServiceData[] = [
  {
    slug: 'operational-efficiency',
    label: 'Operational Efficiency',
    tagline: 'Optimise every layer of your hospitality operation.',
    color: 'teal',
    description:
      'Our Operational Efficiency service delivers targeted assessments and transformation programmes that reduce waste, cut costs, and unlock the hidden revenue potential within your property.',
    engagementFee: 'Base fee irrespective of service required, plus performance-linked success fee.',
    breakdown: [
      {
        title: 'Operational Efficiency Assessment',
        items: [
          'Full-property operational audit and gap analysis',
          'KPI benchmarking against industry best practice',
          'Actionable optimisation roadmap',
        ],
      },
      {
        title: 'Green Energy Integration',
        items: [
          'Renewable energy opportunity assessment',
          'Solar, backup power & utilities advisory',
          'Carbon footprint reduction strategy',
        ],
      },
      {
        title: 'Resource Workflow Efficiency',
        items: [
          'Staff productivity and scheduling analysis',
          'Procurement and supply chain streamlining',
          'SOP development and implementation support',
        ],
      },
      {
        title: 'Smart Utility Management',
        items: [
          'IoT-enabled utility monitoring setup',
          'Water, power, and gas usage optimisation',
          'Preventive maintenance programme design',
        ],
      },
    ],
    why: "High utility costs and poor operational workflows silently erode hotel profitability. CEPSL's structured approach drives measurable bottom-line improvement within the first operating cycle.",
  },
  {
    slug: 'hospitality-development',
    label: 'Hospitality Development',
    tagline: 'Restore, revamp, and expand your hospitality asset.',
    color: 'green',
    description:
      'From crumbling infrastructure to outdated FF&E, we manage the full spectrum of physical development interventions to bring your property to a market-competitive standard.',
    engagementFee: 'Base fee irrespective of service required, plus project-value success fee.',
    breakdown: [
      {
        title: 'Infrastructure Restoration',
        items: [
          'Structural integrity assessment and remediation',
          'Civil and building works project management',
          'MEP & FLS systems overhaul coordination',
        ],
      },
      {
        title: 'FF&E Procurement and Revamp',
        items: [
          'Global FF&E and OE sourcing at cost-efficient rates',
          'Quality control and customs clearance management',
          'Installation scheduling and supervision',
        ],
      },
      {
        title: 'Facility Upgrade & Expansion',
        items: [
          'Master-planning for phased expansions',
          'Concept development and feasibility studies',
          'Contractor tendering and contract management',
        ],
      },
    ],
    why: 'Many Nigerian hotel projects stall mid-development or fall short of brand standards due to procurement and execution gaps. CEPSL bridges those gaps with end-to-end project delivery capability.',
  },
  {
    slug: 'setup-equipping-management',
    label: 'Set Up, Equipping & Management',
    tagline: 'From brand identity to seamless guest experience.',
    color: 'gold',
    description:
      'We equip your property for market success — from building the right brand identity and empowering your workforce to designing intelligent guest-experience systems and executing your go-to-market revenue strategy.',
    engagementFee: 'Base fee irrespective of service required, plus management retainer.',
    breakdown: [
      {
        title: 'Branding & Workforce Capacity Building',
        items: [
          'Brand standards alignment and identity rollout',
          'Recruitment support for key management roles',
          'Staff training and hospitality skills development',
        ],
      },
      {
        title: 'Sensor & Guest Experience Design',
        items: [
          'Smart room and IoT guest-experience systems',
          'Guest journey mapping and touchpoint optimisation',
          'Loyalty and CRM programme setup',
        ],
      },
      {
        title: 'Revenue & PR / Marketing Execution',
        items: [
          'Revenue management strategy and rate positioning',
          'Digital marketing and OTA channel activation',
          'PR, media, and brand communication campaigns',
        ],
      },
    ],
    why: 'A well-built hotel can still underperform without the right brand story, team, and revenue engine. CEPSL provides the commercial architecture to drive occupancy from day one.',
  },
  {
    slug: 'corporate-funding-advisory',
    label: 'Corporate Funding & Financial Advisory',
    tagline: 'Structuring bankable projects that attract institutional capital.',
    color: 'navy',
    description:
      'CEPSL navigates the complex landscape of hospitality finance — structuring your project to meet the requirements of development finance institutions, commercial banks, and private equity partners.',
    engagementFee: 'Base fee irrespective of service required, plus funding success fee.',
    breakdown: [
      {
        title: 'Institutional Funding Package / Brokerage',
        items: [
          'Bankable project information memorandum',
          'DFI and commercial bank engagement',
          'Term-sheet negotiation and financial close support',
        ],
      },
      {
        title: 'Debt & Equity Funding Provision',
        items: [
          'Debt structuring and refinancing advisory',
          'Private equity introduction and deal structuring',
          'Joint-venture and co-investment facilitation',
        ],
      },
      {
        title: 'Sweat Equity Funding Provision',
        items: [
          'Sweat equity valuation and structuring',
          'Investor agreement and governance frameworks',
          'Milestone-based drawdown planning',
        ],
      },
    ],
    why: "Over 6,000 hotel keys are stalled in Nigeria due to funding gaps. CEPSL's financial advisory service converts stalled projects into fully capitalised, execution-ready developments.",
  },
  {
    slug: 'design-technical-support',
    label: 'Design & Technical Support',
    tagline: 'World-class design and engineering for hospitality assets.',
    color: 'teal',
    description:
      'Our in-house and partner design and engineering team covers every technical discipline required to deliver a hotel that meets international brand standards — from concept architecture to smart networks.',
    engagementFee: 'Base fee irrespective of service required, plus design-value percentage.',
    breakdown: [
      {
        title: 'Architectural Design',
        items: [
          'Concept design and schematic drawings',
          'Planning and approval submission management',
          'Construction drawings and tender packages',
        ],
      },
      {
        title: 'MEP – FLS Engineering',
        items: [
          'Mechanical, electrical, and plumbing systems design',
          'Fire, life safety systems specification',
          'Energy modelling and sustainability integration',
        ],
      },
      {
        title: 'Interior Spatial Planning',
        items: [
          'Interior concept and FF&E specification',
          'Space planning and room-count optimisation',
          'Brand-standard compliance review',
        ],
      },
      {
        title: 'ELV & Smart Network Designs',
        items: [
          'Extra-low voltage system design (CCTV, access control)',
          'Structured cabling and Wi-Fi network planning',
          'Building management system (BMS) integration',
        ],
      },
    ],
    why: "Poor technical design is one of the leading causes of project overruns and brand-standard failures. CEPSL's integrated design team ensures every technical decision is aligned with budget, timeline, and brand requirements.",
  },
  {
    slug: 'hospitality-360',
    label: 'Hospitality 360°',
    tagline: 'The complete end-to-end hospitality project solution.',
    color: 'gold',
    description:
      "The Hospitality 360° suite is CEPSL's flagship offering — a fully integrated advisory and execution service that takes your hospitality asset from any stage of distress or development through to a fully operational, revenue-generating property.",
    engagementFee: 'Base fee irrespective of service required, plus comprehensive project success fee.',
    breakdown: [
      {
        title: 'Hospitality Project Advisory',
        items: [
          'Full-project feasibility and viability assessment',
          'Development programme and phasing strategy',
          'Stakeholder management and board reporting',
        ],
      },
      {
        title: 'End-to-End Project Turnaround',
        items: [
          'Distressed or stalled asset recovery planning',
          'Multi-disciplinary project management office (PMO)',
          'Brand alignment and flag introduction',
        ],
      },
      {
        title: 'Sale and Lease Back Project Recovery',
        items: [
          'Asset valuation and structuring for sale-leaseback',
          'Investor identification and negotiation',
          'Lease terms and operating agreement framework',
        ],
      },
    ],
    why: 'When a hospitality project faces multiple simultaneous challenges — funding, design, management, and market positioning — piecemeal solutions are not enough. Hospitality 360° is the single point of accountability that ensures your asset reaches its full potential.',
  },
  {
    slug: 'asset-management',
    label: 'Asset Management',
    tagline: 'Protect and grow the long-term value of your hotel investment.',
    color: 'navy',
    description:
      'Our hospitality asset management services are built to protect and grow the long-term value of your hotel investment. From lifecycle planning and capital oversight to physical asset reviews and renovation guidance, CEPSL ensures your property remains competitive, compliant, and financially sound in today\'s evolving hotel industry.',
    engagementFee: 'Flat management fee calculated as a percentage of total Assets Under Management (AUM), or a performance-based fee earning a percentage of profits generated.',
    breakdown: [
      {
        title: 'Capital Expenditure Oversight',
        items: [
          'Develop long-term capital expenditure strategies tailored to your hotel business',
          'Review annual budgets for alignment with asset goals and impact on profitability',
          'Access to our supplier database and pricing',
        ],
      },
      {
        title: 'Asset Monitoring and Maintenance',
        items: [
          'Assess physical condition and future capital needs including SLAs for all critical equipment',
          'Evaluate IT and operational systems for competitiveness',
          'Insurance policy review',
          'Identify and mitigate operational and structural risks tied to your hotel asset',
        ],
      },
      {
        title: 'Design and Development',
        items: [
          'Tailored advice on design and development for renovations, repositioning, or new builds',
          'Access to our preferred partner network of designers, project managers, and engineers',
          'Guide execution of Property Improvement Plans (PIPs) in line with brand or market positioning',
          'Expert technical services that support every stage of hotel development',
        ],
      },
    ],
    why: 'Hospitality assets decline in value without proactive capital planning and operational oversight. CEPSL\'s asset management service ensures your hotel remains competitive, compliant, and financially sound through every stage of its lifecycle.',
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
