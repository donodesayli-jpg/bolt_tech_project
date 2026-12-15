export const EVENT = {
  name: 'TechUtsav 2026',
  college: 'Priyadarshini Bhagwati College of Engineering',
  date: '20 December 2026',
  hours: '9 AM – 6 PM',
  venue: 'PBCE Campus, Nagpur',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Events', href: '#events' },
  { label: 'Register', href: '#register' },
  { label: 'FAQ', href: '#faq' },
];

export const HIGHLIGHTS = [
  'CodeStorm coding contest',
  'Robo Wars',
  'Quiz finals on main stage',
  'Group dance heats',
  'Esports brackets',
  'Solo singing',
  'Food stalls all day',
];

export const STATS = [
  { value: '6', label: 'Competitions', note: 'Pick one or enter several.' },
  { value: '9 hrs', label: 'Non-stop', note: 'From inauguration to DJ night.' },
  { value: 'Sample', label: 'Prize pool', note: 'Amounts announced closer to the date.' },
];

export type ScheduleItem = { time: string; title: string; desc: string; location: string };

export const SCHEDULE: ScheduleItem[] = [
  { time: '9:00 AM', title: 'Inauguration', desc: 'Opening address from the principal and student committee.', location: 'Main Auditorium' },
  { time: '10:00 AM', title: 'CodeStorm', desc: 'Two-hour coding contest. Work solo, leaderboard on screen.', location: 'Computer Lab 3' },
  { time: '11:30 AM', title: 'Quiz prelims', desc: 'Written round. Top four teams move to the stage finals.', location: 'Seminar Hall A' },
  { time: '1:00 PM', title: 'Lunch', desc: 'Food stalls open on the ground. Most items under ₹100.', location: 'Open Ground' },
  { time: '2:00 PM', title: 'Robo Wars', desc: 'Combat and line-follower bots. Watch from the railings.', location: 'Sports Complex' },
  { time: '3:30 PM', title: 'Dance and singing heats', desc: 'Group dance and solo singing performances back to back.', location: 'Open Stage' },
  { time: '5:00 PM', title: 'Quiz finals and prizes', desc: 'Stage finals, then prizes for every event.', location: 'Main Auditorium' },
  { time: '6:00 PM', title: 'DJ night', desc: 'Open floor to close the day.', location: 'Open Stage' },
];

export type Competition = { title: string; desc: string; img: string; wide?: boolean };

export const COMPETITIONS: Competition[] = [
  { title: 'Coding', desc: 'CodeStorm. Two hours, six problems, one leaderboard.', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=70&auto=format&fit=crop', wide: true },
  { title: 'Dance', desc: 'Group and solo. Five minutes per team on the open stage.', img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=700&q=70&auto=format&fit=crop' },
  { title: 'Quiz', desc: 'Written prelims in the morning, buzzer finals on stage.', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=70&auto=format&fit=crop' },
  { title: 'Robotics', desc: 'Bring your bot or watch the bouts. Combat and line-follower.', img: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=700&q=70&auto=format&fit=crop', wide: true },
  { title: 'Gaming', desc: 'Esports brackets. Form a squad or join the singles queue.', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=70&auto=format&fit=crop' },
  { title: 'Singing', desc: 'Solo and duet tracks. Karaoke setup provided.', img: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=700&q=70&auto=format&fit=crop' },
];

export const DEPARTMENTS = ['CSE', 'IT', 'EXTC', 'Mechanical', 'Civil', 'Electrical', 'Other'];

export const EVENT_OPTIONS = ['Coding', 'Dance', 'Quiz', 'Robotics', 'Gaming', 'Singing', 'Multiple events'];

export const FAQS = [
  { q: 'Who can take part?', a: 'Any student with a valid college ID, from PBCE or another institution.' },
  { q: 'Does it cost anything?', a: 'Registration is free this year. Food stalls are pay-as-you-go.' },
  { q: 'Can I enter more than one event?', a: 'Yes. Pick "Multiple events" in the form and we will email you a slot plan that avoids clashes.' },
  { q: 'What do I bring?', a: 'Your college ID. Bots and peripherals for Robotics and Gaming if you have them.' },
  { q: 'Do I get a certificate?', a: 'Every participant gets an e-certificate. Winners get printed certificates on stage at 5 PM.' },
];

export const CONTACTS = [
  { name: 'Prof. A. Deshmukh', role: 'Faculty coordinator', phone: '+91 98765 43210' },
  { name: 'Riya Sharma', role: 'Student convenor', phone: '+91 91234 56780' },
  { name: 'Arjun Patel', role: 'Event head', phone: '+91 90909 12121' },
];
