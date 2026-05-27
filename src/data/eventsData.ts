export type EventStatus = 'UPCOMING' | 'COMPLETED' | 'LIVE';

export interface ClubEvent {
  id: string;
  name: string;
  type: string;
  date: string;
  status: EventStatus;
  description: string;
  participants: number;
}

export const events: ClubEvent[] = [
  {
    id: 'code-uncode-2025',
    name: 'Code UnCode 2025',
    type: 'Competitive Programming',
    date: 'March 2025',
    status: 'UPCOMING',
    description:
      'The flagship CP contest — solve, decode, and outlast in a battle of algorithmic supremacy.',
    participants: 280,
  },
  {
    id: 'debug-relay',
    name: 'Debug Relay',
    type: 'Team Debugging',
    date: 'February 2025',
    status: 'COMPLETED',
    description:
      'A relay-format challenge where teams tag in to identify and fix bugs under time pressure.',
    participants: 120,
  },
  {
    id: 'algorush',
    name: 'AlgoRush',
    type: 'Speed Coding',
    date: 'January 2025',
    status: 'COMPLETED',
    description:
      'Think fast, code faster. Rapid-fire problems testing raw speed and pattern recognition.',
    participants: 195,
  },
  {
    id: 'webcraft',
    name: 'WebCraft',
    type: 'Web Development',
    date: 'December 2024',
    status: 'COMPLETED',
    description:
      'Design and deploy a full-stack web application from scratch in under 6 hours.',
    participants: 90,
  },
  {
    id: 'syntax-sprint',
    name: 'Syntax Sprint',
    type: 'Beginner Friendly',
    date: 'April 2025',
    status: 'UPCOMING',
    description:
      'Your first step into competitive programming — guided problems with mentorship and prizes.',
    participants: 150,
  },
  {
    id: 'binary-blitz',
    name: 'Binary Blitz',
    type: 'Data Structures',
    date: 'November 2024',
    status: 'COMPLETED',
    description:
      'Deep-dive into trees, graphs, and advanced data structures through layered challenges.',
    participants: 160,
  },
  {
    id: 'hackmatrix',
    name: 'HackMatrix',
    type: 'Mini Hackathon',
    date: 'May 2025',
    status: 'UPCOMING',
    description:
      'A condensed 12-hour hackathon focused on building developer tools and utilities.',
    participants: 200,
  },
  {
    id: 'neural-nets',
    name: 'Neural Nets',
    type: 'ML Workshop',
    date: 'October 2024',
    status: 'COMPLETED',
    description:
      'Hands-on workshop covering neural network fundamentals, training pipelines, and deployment.',
    participants: 110,
  },
];
