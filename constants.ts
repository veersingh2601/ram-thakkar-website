
import { Service, Testimonial, TeamMember } from './types';

export const services: Service[] = [
  {
    icon: 'domain',
    title: 'Incorporation',
    description: 'Seamless company formation across multiple jurisdictions with expedited processing.',
    features: ['Name reservation', 'Constitution drafting', 'Government filing'],
  },
  {
    icon: 'fact_check',
    title: 'Compliance',
    description: 'Stay audit-ready with our automated annual returns and statutory filing services.',
    features: ['Annual Returns', 'Register maintenance', 'Deadline tracking'],
  },
  {
    icon: 'badge',
    title: 'Insolvency Professional',
    description: 'Expert insolvency and resolution services to guide businesses through financial distress with clarity and compliance.',
    features: ['Corporate Insolvency Resolution', 'Liquidation Services', 'Debt Restructuring'],
  },
  {
    icon: 'pie_chart',
    title: 'Share Capital',
    description: 'Managing complex share structures, transfers, allotments, and capital alterations.',
    features: ['Share transfers', 'Allotment filings', 'Increase in Authorised capital'],
  },
  {
    icon: 'copyright',
    title: 'Intellectual Property',
    description: 'Protect your brand and innovations with our comprehensive IP registration services.',
    features: ['Trademark Filing', 'Patent Registration', 'Litigation'],
  },
  {
    icon: 'gavel',
    title: 'Legal Advisory',
    description: 'General corporate counsel for contracts, employment, and dispute resolution.',
    features: ['Contract review', 'Arbitration', 'Employment law'],
  },
];

export const testimonials: Testimonial[] = [
  {
    stars: 5,
    text: "Ram Thakkar & Associates made our incorporation process incredibly smooth. Their team handled everything while we focused on building our product.",
    author: 'David Chen',
    role: 'CEO, TechStart Inc.',
    image: 'https://picsum.photos/seed/client1/100/100',
  },
  {
    stars: 5,
    text: "The ongoing compliance dashboard is a lifesaver. No more worrying about missed deadlines or penalties.",
    author: 'Sarah Jenkins',
    role: 'Director, Creative Solutions',
    image: 'https://picsum.photos/seed/client2/100/100',
  },
  {
    stars: 5,
    text: "Professional, responsive, and deeply knowledgeable. They act as a true extension of our internal team.",
    author: 'Marcus Johnson',
    role: 'Founder, MJ Logistics',
    image: 'https://picsum.photos/seed/client3/100/100',
  },
];

export const teamMembers: TeamMember[] = [
    {
        name: 'CS Ram Thakkar',
        role: 'Founder & Principal Partner',
        description: 'With over 15 years of experience in Corporate Law, Ram leads the firm with a focus on integrity and strategic foresight. He is a Fellow Member of the ICSI.',
        image: 'https://picsum.photos/seed/ceo/400/300',
        linkedin: '#'
    },
    {
        name: 'Sarah Jenkins',
        role: 'Senior Associate',
        description: 'Specializing in Mergers & Acquisitions, Sarah brings expert knowledge in due diligence and corporate restructuring processes to our key accounts.',
        image: 'https://picsum.photos/seed/associate/400/300',
        linkedin: '#'
    },
    {
        name: 'Amit Patel',
        role: 'Compliance Expert',
        description: 'Amit oversees regulatory filings and government liaison. His meticulous approach ensures our clients remain 100% compliant with evolving laws.',
        image: 'https://picsum.photos/seed/expert/400/300',
        linkedin: '#'
    }
];
