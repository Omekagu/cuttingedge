export type BreakdownItem = {
  title: string
  description: string
  activities: string
  benefits: string
}

export type ServiceData = {
  slug: string
  label: string
  tagline: string
  description: string
  color: 'teal' | 'green' | 'gold' | 'navy'
  engagementFee: string
  breakdown: BreakdownItem[]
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
    engagementFee:
      'Base fee irrespective of service required, plus performance-linked success fee.',
    breakdown: [
      {
        title: 'Operational Efficiency Assessment',
        description:
          'Our Operational Efficiency Assessment gives you a clear, strategic view of how your hotel is running and where performance can be improved. We take a close look at your day-to-day operations, identify inefficiencies, and uncover practical opportunities to save time, reduce costs, and improve service delivery. The result is a more streamlined operation that works better for your team, your guests, and your bottom line.',
        activities:
          'We assess daily operations across all departments, review workflows and standard operating procedures, evaluate staff productivity, analyse operational costs, assess resource utilization, review guest service processes, and identify opportunities to improve efficiency and overall business performance.',
        benefits:
          'Your business gains improved operational efficiency, reduced costs, stronger staff productivity, smoother daily operations, enhanced guest satisfaction, and a clear path for continuous improvement.'
      },
      {
        title: 'Green Energy Integration',
        description:
          'Our Green Energy Integration service helps hospitality businesses reduce energy consumption and operating costs by adopting sustainable and energy-efficient solutions. We assess your current energy usage and recommend practical improvements that support environmental sustainability while increasing long-term savings.',
        activities:
          'We evaluate electricity and water consumption, conduct energy audits, assess renewable energy opportunities such as solar power, recommend energy-efficient equipment, develop sustainability strategies, and provide guidance on implementing smart energy management systems.',
        benefits:
          'Your organisation achieves lower utility costs, reduced environmental impact, improved energy efficiency, better resource management, and long-term operational savings.'
      },
      {
        title: 'Resource Workflow Optimisation',
        description:
          'Our Resource Workflow Optimisation service helps improve the way work is carried out across your organisation. We identify delays, eliminate unnecessary processes, and redesign workflows to ensure staff, resources, and departments work together more efficiently.',
        activities:
          'We review operational processes, map existing workflows, assess staff productivity, evaluate resource allocation, identify process bottlenecks, recommend workflow improvements, and develop strategies that improve coordination and operational performance.',
        benefits:
          'Your organisation experiences faster service delivery, improved staff productivity, reduced operational delays, better coordination between departments, more efficient use of resources, and increased guest satisfaction.'
      },
      {
        title: 'Smart Technology',
        description:
          'Our smart technology solutions improve guest experience through the use of digital tools and automated systems that make operations easier, enhance guest satisfaction, and reduce costs — delivering faster, more convenient, and more personalised services.',
        activities:
          'We implement smart check-in and check-out systems using mobile applications and self-service kiosks to streamline guest arrivals and departures. We install smart room automation systems that enable guests to control lighting, air conditioning, curtains, and entertainment devices through smartphones or voice commands.',
        benefits:
          'Smart technology improves guest satisfaction and comfort by providing faster, more convenient, and personalised services. It speeds up hotel operations through automation, allowing staff to work more efficiently and respond to guest needs more quickly.'
      }
    ],
    why: "High utility costs and poor operational workflows silently erode hotel profitability. CEPSL's structured approach drives measurable bottom-line improvement within the first operating cycle."
  },
  {
    slug: 'hospitality-development',
    label: 'Hospitality Development',
    tagline: 'Restore, revamp, and expand your hospitality asset.',
    color: 'green',
    description:
      'From crumbling infrastructure to outdated FF&E, we manage the full spectrum of physical development interventions to bring your property to a market-competitive standard.',
    engagementFee:
      'Base fee irrespective of service required, plus project-value success fee.',
    breakdown: [
      {
        title: 'Infrastructure Restoration',
        description:
          'Our Infrastructure Restoration service helps hospitality properties restore and improve existing buildings, facilities, and operational areas to ensure they are safe, functional, and ready to meet modern hospitality standards. We focus on bringing ageing or underperforming facilities back to optimal condition while minimising disruption to operations.',
        activities:
          'We assess the condition of existing infrastructure, identify repair and upgrade requirements, plan restoration works, coordinate renovation activities, improve building functionality, address safety and compliance issues, and recommend enhancements that support better guest and operational experiences.',
        benefits:
          'Your property benefits from improved building facilities, well-structured and functional spaces, enhanced safety and aesthetics, a more comfortable and welcoming environment for guests, and increased property value that supports long-term business growth.'
      },
      {
        title: 'FF&E Procurement & Revamp',
        description:
          'Our FF&E Procurement & Revamp service provides end-to-end support for sourcing, upgrading, and refreshing furniture, fixtures, and equipment to improve the appearance, comfort, and functionality of hospitality spaces while maintaining cost efficiency and brand consistency.',
        activities:
          'We assess existing FF&E needs, develop procurement plans, source furniture and equipment, coordinate vendor selection, manage refurbishment and replacement activities, oversee installation, and ensure that all items meet quality, operational, and design requirements.',
        benefits:
          'Your property benefits from modern and attractive interiors, improved guest comfort, functional and well-organised spaces, and an enhanced overall ambiance that encourages guests to relax, enjoy their stay, and return.'
      },
      {
        title: 'Facility Upgrade & Expansion',
        description:
          'Our Facility Upgrade & Expansion service helps hospitality businesses modernise existing facilities and expand operational capacity to support growth, improve guest experience, and increase the long-term value of the property.',
        activities:
          'We evaluate current facility performance, identify upgrade and expansion opportunities, develop improvement plans, coordinate design and construction activities, optimise space utilisation, support regulatory compliance, and oversee implementation to ensure the upgraded facilities align with business objectives and operational needs.',
        benefits:
          "The upgraded and expanded facilities enable your hotel to attract more guests, improve customer satisfaction, and support business growth. By embracing modern approaches, your property becomes more efficient, functional, and equipped to meet the evolving needs of today's hospitality industry."
      }
    ],
    why: 'Many Nigerian hotel projects stall mid-development or fall short of brand standards due to procurement and execution gaps. CEPSL bridges those gaps with end-to-end project delivery capability.'
  },
  {
    slug: 'setup-equipping-management',
    label: 'Set Up and Equipping',
    tagline: 'From brand identity to seamless guest experience.',
    color: 'gold',
    description:
      'We equip your property for market success — from building the right brand identity and empowering your workforce to designing intelligent guest-experience systems and executing your go-to-market revenue strategy.',
    engagementFee:
      'Base fee irrespective of service required, plus management retainer.',
    breakdown: [
      {
        title: 'Workforce Capacity Building',
        description:
          'Our Workforce Capacity Building service helps hospitality businesses establish a strong product and team while developing a skilled and customer-focused workforce. We ensure your team is equipped with the knowledge, skills, and standards needed to consistently deliver exceptional guest experiences that align with your goals and values. It focuses on practical workforce support that improves performance on the floor and how managers run service day to day.',
        activities:
          'We design staff training programmes, conduct customer service and hospitality training, strengthen leadership and management skills, create operational service standards, and provide coaching to improve employee performance and organisational culture. We assess live operations to spot where service slips, review manning guides, align staffing to demand, and establish feedback loops that keep teams organised. On-the-job and online training needs are identified so new habits stick and service becomes more predictable.',
        benefits:
          'You benefit from a strong and consistent team capability, a more skilled and confident workforce, improved service quality, better guest satisfaction, and a team aligned with your hospitality standards and business goals. You can expect smoother operations, improved guest reviews, and a more confident workforce, while reducing avoidable delays, rework, and confusion. Managers gain a steadier service rhythm, and staff benefit from a better day-to-day working environment.'
      },
      {
        title: 'Guest Experience & Sensor Technology Design',
        description:
          'Our Guest Experience & Sensor Technology Design service enhances the comfort, convenience, and satisfaction of guests by integrating smart technologies into hospitality environments. We create seamless guest experiences through innovative solutions that improve service delivery, operational efficiency, and overall guest engagement.',
        activities:
          'We assess guest touchpoints, design guest experience strategies, recommend and integrate smart sensor technologies, improve room automation and environmental controls, optimise guest journey processes, and implement technology solutions that support personalised and efficient service.',
        benefits:
          "Your property benefits from a more seamless and personalised guest experience, improved comfort and convenience, and smarter service delivery through modern technology. This creates a more efficient, engaging, and memorable stay that enhances guest satisfaction and strengthens your hotel's competitive edge."
      },
      {
        title: 'Revenue Management',
        description:
          'Our Revenue Management service helps hospitality businesses maximise income by implementing pricing and sales strategies that increase occupancy, optimise room rates, and improve overall financial performance. We use market insights and performance data to help clients make informed business decisions.',
        activities:
          'We analyse market trends, evaluate pricing strategies, forecast demand, optimise room rates, monitor competitor performance, improve inventory management, develop revenue growth strategies, and provide performance reporting to support informed decision-making.',
        benefits:
          'You achieve improved occupancy, optimised room rates, increased revenue, better financial performance, and stronger decision-making through data-driven pricing and sales strategies.'
      },
      {
        title: 'Training Services',
        description:
          'Our Training Services equip hospitality staff with the practical skills, knowledge, and professional standards needed to perform their roles effectively. These services focus on improving customer service, operational efficiency, communication, leadership, and compliance with industry best practices.',
        activities:
          'We conduct staff assessments to evaluate employee conduct, service delivery, and job performance. We deliver practical training programmes that develop the skills, knowledge, and professional standards required for each role. We strengthen customer service, operational efficiency, teamwork, and workplace professionalism to improve overall hotel performance and guest satisfaction.',
        benefits:
          'Your staff gain the practical skills and knowledge needed to perform their roles effectively. This enhances customer service, strengthens operational efficiency, improves communication and leadership, and enables the hotel to deliver a consistent, high-quality guest experience while increasing overall productivity.'
      }
    ],
    why: 'A well-built hotel can still underperform without the right brand story, team, and revenue engine. CEPSL provides the commercial architecture to drive occupancy from day one.'
  },
  {
    slug: 'corporate-funding-advisory',
    label: 'Corporate Funding & Advisory',
    tagline:
      'Structuring bankable projects that require institutional capital.',
    color: 'navy',
    description:
      'CEPSL navigates the complex landscape of hospitality finance — structuring your project to meet the requirements of development finance institutions, commercial banks, and private equity partners.',
    engagementFee:
      'Base fee irrespective of service required, plus funding success fee.',
    breakdown: [
      {
        title: 'Institutional Funding Package / Brokerage',
        description:
          'Our Institutional Funding Package / Brokerage service helps businesses identify and access funding opportunities from banks, development finance institutions, investment firms, and other financial organisations. We guide clients through the funding process by preparing the required documentation, connecting them with suitable funding partners, and supporting negotiations to improve their chances of securing finance.',
        activities:
          "We assess the client's funding needs, identify suitable funding institutions, prepare business plans and financial documents, facilitate introductions to lenders and investors, coordinate the funding application process, and provide advisory support until the funding process is completed.",
        benefits:
          "This service increases access to reliable funding opportunities, saves time by simplifying the funding process, improves the quality of funding applications, and enhances the client's chances of securing the right financial support for business growth and expansion."
      },
      {
        title: 'Debt and / or Equity Funding Provision',
        description:
          "This service helps businesses raise capital through debt financing, equity investment, or a combination of both. We evaluate the most suitable funding option based on the client's business goals and financial position, while supporting the entire fundraising process from preparation to funding.",
        activities:
          'We conduct funding assessments, develop fundraising strategies, prepare investment documents, connect clients with lenders and investors, support negotiations, and provide advisory services throughout the funding process.',
        benefits:
          'This service provides businesses with the capital needed to expand operations, invest in new opportunities, improve cash flow, and achieve sustainable growth while selecting the most suitable financing structure.'
      },
      {
        title: 'Sweat Equity Funding Provision',
        description:
          'The Sweat Equity Funding Provision service enables businesses to secure investment by exchanging expertise, technical services, intellectual property, or project execution capabilities for equity ownership. This approach is ideal for businesses that require strategic support but have limited financial resources.',
        activities:
          'We evaluate project requirements, determine suitable sweat equity arrangements, assess the value of contributed expertise or services, structure equity agreements, facilitate negotiations between partners, and oversee the implementation of the agreed funding model.',
        benefits:
          'This service allows businesses to access valuable expertise and resources without significant upfront cash investment, reduces financial pressure during project development, attracts strategic partners, and supports long-term business growth through shared commitment and collaboration.'
      }
    ],
    why: "Over 6,000 hotel keys are stalled in Nigeria due to funding gaps. CEPSL's financial advisory service converts stalled projects into fully capitalised, execution-ready developments."
  },
  {
    slug: 'design-technical-support',
    label: 'Design & Technical Support',
    tagline: 'World-class design and engineering for hospitality assets.',
    color: 'teal',
    description:
      'Our in-house and partner design and engineering team covers every technical discipline required to deliver a hotel that meets international brand standards — from concept architecture to smart networks.',
    engagementFee:
      'Base fee irrespective of service required, plus design-value percentage.',
    breakdown: [
      {
        title: 'Architectural Design',
        description:
          'Our Architectural Design service provides creative and functional building designs that reflect your vision while meeting hospitality industry standards. We design spaces that are attractive, practical, safe, and tailored to enhance guest comfort and operational efficiency.',
        activities:
          'We develop architectural concepts, prepare design drawings and layouts, create space plans, coordinate design approvals, ensure compliance with building regulations, and provide technical support throughout the design process.',
        benefits:
          'You receive a well-planned and visually appealing design that improves functionality, enhances the guest experience, supports efficient operations, and increases the long-term value of your property.'
      },
      {
        title: 'MEP & Fire Life Safety (FLS) Engineering',
        description:
          'Our MEP & Fire Life Safety Engineering service ensures your hospitality facility has reliable mechanical, electrical, plumbing, and fire protection systems that meet safety standards while supporting efficient building operations.',
        activities:
          'We design mechanical, electrical, and plumbing systems, develop fire protection and life safety solutions, assess building compliance, coordinate engineering designs, and provide technical support during project implementation.',
        benefits:
          'Your facility operates safely and efficiently with reliable building systems, improved regulatory compliance, lower maintenance risks, and enhanced protection for guests, staff, and assets.'
      },
      {
        title: 'Interior Space Planning',
        description:
          'Our Interior Space Planning service creates comfortable, functional, and visually appealing hospitality spaces that maximise available space while reflecting your brand identity and enhancing the guest experience.',
        activities:
          'We assess space requirements, develop interior layouts, recommend furniture and finishes, optimise space utilisation, coordinate interior design concepts, and ensure designs support both guest comfort and operational efficiency.',
        benefits:
          'You achieve attractive and functional spaces that improve guest satisfaction, increase operational efficiency, strengthen your brand image, and make the best use of available space.'
      },
      {
        title: 'ELV & Smart Network Design',
        description:
          'Our ELV & Smart Network Design service provides modern technology solutions that improve communication, security, connectivity, and automation throughout your hospitality facility. We design systems that support efficient operations and enhance the guest experience.',
        activities:
          'We design low-voltage systems, develop structured network infrastructure, plan CCTV and access control systems, integrate communication technologies, recommend smart building solutions, and coordinate technology implementation.',
        benefits:
          'Your property benefits from reliable communication systems, enhanced security, improved connectivity, smarter building operations, better guest convenience, and technology infrastructure that supports future growth.'
      }
    ],
    why: "Poor technical design is one of the leading causes of project overruns and brand-standard failures. CEPSL's integrated design team ensures every technical decision is aligned with budget, timeline, and brand requirements."
  },
  {
    slug: 'hospitality-360',
    label: 'Hospitality 360° Suite',
    tagline: 'The complete end-to-end hospitality project solution.',
    color: 'gold',
    description:
      "The Hospitality 360° suite is CEPSL's flagship offering — a fully integrated advisory and execution service that takes your hospitality asset from any stage of distress or development through to a fully operational, revenue-generating property.",
    engagementFee:
      'Base fee irrespective of service required, plus comprehensive project success fee.',
    breakdown: [
      {
        title: 'Hospitality Project Advisory',
        description:
          'Our Hospitality Project Advisory service provides expert guidance to help clients successfully plan, develop, and execute hospitality projects. We work closely with stakeholders to ensure every project is strategically aligned with business goals, industry standards, and market demands.',
        activities:
          'We assess project feasibility, provide strategic planning advice, develop project roadmaps, review project requirements, identify potential risks, recommend suitable solutions, coordinate with stakeholders, and offer technical and operational guidance throughout the project lifecycle.',
        benefits:
          'You gain informed decision-making, reduced project risks, improved planning, better resource utilisation, and a higher likelihood of delivering a successful hospitality project on time and within budget.'
      },
      {
        title: 'End-to-End Project Turnaround',
        description:
          'Our End-to-End Project Turnaround service manages every stage of your hospitality project, from initial planning and design to construction, commissioning, and operational readiness. We ensure all aspects of the project are coordinated efficiently to deliver quality results.',
        activities:
          'We manage project planning, coordinate consultants and contractors, oversee project schedules and budgets, monitor construction progress, conduct quality inspections, manage project documentation, and ensure successful project completion and handover.',
        benefits:
          'You receive a well-managed project with improved quality, timely completion, cost control, reduced operational disruptions, and a facility that is ready for successful operations.'
      },
      {
        title: 'Sale & Leaseback Project Recovery',
        description:
          'Our Sale & Leaseback Project Recovery service helps hospitality businesses recover underperforming or financially challenged projects through strategic restructuring, asset optimisation, and operational improvements. We work with clients to restore project value and improve long-term financial performance.',
        activities:
          'We assess project performance, identify operational and financial challenges, develop recovery strategies, evaluate sale and leaseback opportunities, coordinate with investors and financial institutions, optimise asset utilisation, and support the implementation of recovery plans.',
        benefits:
          'You achieve improved cash flow, enhanced asset value, stronger financial stability, renewed investor confidence, and a clear strategy for restoring project performance and long-term business success.'
      }
    ],
    why: 'When a hospitality project faces multiple simultaneous challenges — funding, design, management, and market positioning — piecemeal solutions are not enough. Hospitality 360° Suite is the single point of accountability that ensures your asset reaches its full potential.'
  },
  {
    slug: 'asset-management',
    label: 'Asset Management',
    tagline: 'Protect and grow the long-term value of your hotel investment.',
    color: 'navy',
    description:
      "Our hospitality asset management services are built to protect and grow the long-term value of your hotel investment. From lifecycle planning and capital oversight to physical asset reviews and renovation guidance, CEPSL ensures your property remains competitive, compliant, and financially sound in today's evolving hotel industry.",
    engagementFee:
      'Flat management fee calculated as a percentage of total Assets Under Management (AUM), or a performance-based fee earning a percentage of profits generated.',
    breakdown: [
      {
        title: 'Capital Expenditure Oversight',
        description:
          "Our CAPEX service helps hotels plan, manage, and oversee major investments that improve the property's value and long-term performance. This includes renovations, facility upgrades, equipment replacement, technology improvements, and expansion projects. We ensure that investments are carefully planned, cost-effective, and aligned with the hotel's business objectives, enabling the property to remain competitive, enhance guest satisfaction, and achieve sustainable growth.",
        activities:
          'We review project budgets, monitor project spending, evaluate investment priorities, oversee procurement activities, track project progress, and ensure funds are used efficiently throughout the project lifecycle.',
        benefits:
          'You achieve better financial control, improved return on investment, reduced unnecessary spending, well-managed capital projects, and assets that support long-term business growth.'
      },
      {
        title: 'Asset Monitoring & Maintenance',
        description:
          'Our Asset Monitoring & Maintenance service is focused on protecting and enhancing the financial value of hotel investments. We continuously assess asset performance from an investment perspective, ensuring that all hotel assets contribute to strong cash flow, cost efficiency, and long-term capital appreciation. Through financial performance tracking, investment value analysis, and strategic maintenance planning, we help hotel owners safeguard their capital, optimise returns, and maximise the profitability and market value of their property.',
        activities:
          "We continuously monitor the financial and operational performance of hotel assets to ensure they are delivering strong returns and supporting overall investment goals. We conduct regular asset performance reviews, analyse income and cost efficiency, and assess each asset's contribution to cash flow and long-term value. We also develop strategic maintenance and reinvestment plans that align with financial performance objectives and market conditions.",
        benefits:
          'This service helps hotel owners protect and grow the value of their investment by ensuring assets are performing efficiently and profitably. It improves cash flow stability, reduces unnecessary costs, and supports better financial decision-making. It also enhances long-term capital appreciation, strengthens market competitiveness, and ensures the property remains financially sustainable and attractive to investors.'
      },
      {
        title: 'Design & Development',
        description:
          "Our Design & Development service provides strategic planning and development solutions that maximise the financial value, market appeal, and long-term profitability of hospitality investments. We work with hotel owners, investors, and stakeholders to design, renovate, and develop hospitality assets that align with business objectives, optimise investment, and deliver sustainable returns while enhancing the property's competitive position.",
        activities:
          "We develop investment-focused design and development strategies that align with the owner's financial objectives and market opportunities. We conduct feasibility studies, project planning, and investment evaluations to support informed decision-making. We oversee design, renovation, and development projects to ensure quality, cost efficiency, and timely delivery while protecting stakeholder interests.",
        benefits:
          "This service maximises the return on hospitality investments by ensuring every development project is strategically planned and financially viable. It enhances the property's market value, attracts investors and stakeholders, improves operational efficiency, and supports long-term profitability. It also minimises investment risks, controls development costs, and creates hospitality assets that remain competitive and sustainable in the market."
      }
    ],
    why: "Hospitality assets decline in value without proactive capital planning and operational oversight. CEPSL's asset management service ensures your hotel remains competitive, compliant, and financially sound through every stage of its lifecycle."
  }
]

export function getService (slug: string) {
  return services.find(s => s.slug === slug)
}
