import React, { useState } from 'react';
import { Home, CreditCard, MessageSquare, Calendar, Bell, User, ChevronRight, Plus, HelpCircle, ThumbsUp, CheckCircle2, Clock, AlertCircle, Menu, Settings, LogOut, MapPin, Info, X, ChevronDown, Phone, Mail, Send, Wrench, Zap, Droplets, ShieldCheck, WifiOff, Package, Star, Car, Camera, ToggleLeft, ToggleRight, Globe, Lock, Trash2, Dumbbell, Waves, PartyPopper, Bike, QrCode, Truck, FileText, Receipt, Wifi, Flame, Lightbulb, Download, Eye, Upload, FileBadge, FileCheck, FileX, Moon, Sun, Building2, Layers, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
type Tab = 'home' | 'payments' | 'requests' | 'community' | 'profile';
type ModalType = 'events' | 'help' | 'new-request' | 'chat' | 'personal-info' | 'address-parking' | 'app-settings' | 'logout-confirm' | 'amenities' | 'visitor-pass' | 'delivery' | 'utility-bills' | 'documents' | 'notices' | 'notifications' | 'make-payment' | 'property-listings' | 'request-detail' | 'payment-detail' | 'notice-detail' | null;
type PaymentMethod = 'card' | 'apple-pay' | 'samsung-pay';
type PropertyStatus = 'Active' | 'Pending' | 'Expiring Soon' | 'Available';
interface Property {
  id: string;
  name: string;
  unit: string;
  address: string;
  city: string;
  type: string;
  status: PropertyStatus;
  rent: string;
  dueDate: string;
  leaseEnd: string;
  floor: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  isCurrent: boolean;
}
interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Urgent' | 'General' | 'Event';
  description: string;
  body: string;
  author: string;
  authorRole: string;
  readTime: string;
  pinned: boolean;
  tags: string[];
  actionLabel?: string;
  actionType?: 'acknowledge' | 'rsvp' | 'none';
}
interface Request {
  id: string;
  type: string;
  category: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  date: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  unit: string;
  ticketNo: string;
  scheduledDate?: string;
  scheduledTime?: string;
  technicianName?: string;
  technicianPhone?: string;
  technicianAvatar?: string;
  rating?: number;
  resolvedDate?: string;
  timeline: {
    id: string;
    label: string;
    time: string;
    done: boolean;
    active: boolean;
  }[];
  notes?: string;
  images?: string[];
}
interface Poll {
  id: string;
  question: string;
  options: string[];
}
interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Social' | 'Fitness' | 'Meeting' | 'Maintenance';
  attendees: number;
  joined: boolean;
}
interface HelpTopic {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}
interface RequestCategory {
  id: string;
  icon: React.ReactNode;
  label: string;
  color: string;
  border: string;
}
interface ChatMessage {
  id: string;
  sender: 'user' | 'admin';
  text: string;
  time: string;
}
interface ProfileMenuItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  danger: boolean;
  modal: ModalType;
}
interface Amenity {
  id: string;
  icon: React.ReactNode;
  name: string;
  hours: string;
  status: 'Available' | 'Busy' | 'Closed';
  iconColor: string;
  iconBg: string;
  darkIconBg: string;
}
interface VisitorPass {
  id: string;
  guestName: string;
  date: string;
  validUntil: string;
  status: 'Active' | 'Expired' | 'Pending';
}
interface Delivery {
  id: string;
  courier: string;
  description: string;
  arrivalDate: string;
  status: 'Delivered' | 'In Transit' | 'Awaiting Pickup';
  location: string;
}
interface UtilityBill {
  id: string;
  icon: React.ReactNode;
  name: string;
  amount: string;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  iconColor: string;
  iconBg: string;
  darkIconBg: string;
}
interface Document {
  id: string;
  icon: React.ReactNode;
  name: string;
  date: string;
  size: string;
  category: 'Lease' | 'Receipt' | 'Notice' | 'Other';
}
interface AppNotification {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  time: string;
  category: 'payment' | 'maintenance' | 'community' | 'delivery' | 'alert';
  read: boolean;
  iconColor: string;
  iconBg: string;
  darkIconBg: string;
}
interface PaymentRecord {
  id: string;
  month: string;
  year: string;
  amount: string;
  baseRent: string;
  maintenanceFee: string;
  lateCharge?: string;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Processing';
  paidDate?: string;
  dueDate: string;
  method?: string;
  methodLast4?: string;
  receiptNo?: string;
  unit: string;
  property: string;
  transactionId?: string;
}
const LIGHT = {
  bg: '#FAF7F4',
  card: '#FFFFFF',
  elevated: '#F5EDD8',
  border: 'rgba(180,100,40,0.30)',
  borderLight: 'rgba(180,100,40,0.18)',
  gold: '#B46428',
  goldLight: '#D4842E',
  goldBg: 'rgba(180,100,40,0.10)',
  goldBorder: 'rgba(180,100,40,0.30)',
  sienna: '#8B6914',
  umber: '#2C1810',
  espresso: '#1A0E09',
  white: '#FFFFFF',
  roseText: '#9B4F4F',
  roseBg: '#FDF0EF',
  roseBorder: '#EECACA',
  skyText: '#3A6B8A',
  skyBg: '#EFF6FB',
  skyBorder: '#C2DAE8',
  violetText: '#6B4F8A',
  violetBg: '#F4F0FB',
  violetBorder: '#D4C5E8',
  emeraldText: '#2D6B57',
  emeraldBg: '#EEF8F4',
  emeraldBorder: '#B8DECE',
  amberText: '#8B6914',
  amberBg: '#FAF7F4',
  amberBorder: 'rgba(180,100,40,0.30)',
  orangeText: '#B46428',
  orangeBg: '#FAF0E8',
  orangeBorder: 'rgba(180,100,40,0.28)',
  heroGrad: 'linear-gradient(145deg, #F5EDD8 0%, #FAF0E0 55%, #F0E4CA 100%)',
  cardShadow: '0 2px 16px rgba(44,24,16,0.10), 0 1px 3px rgba(44,24,16,0.06)',
  navBg: '#2C1810',
  headerBg: 'rgba(255,255,255,0.97)',
  sheetBg: '#FAF7F4',
  overlayBg: 'rgba(26,14,9,0.55)',
  menuBg: '#FFFFFF'
};
const DARK = {
  bg: '#1A0E09',
  card: '#2C1810',
  elevated: '#3A1E0C',
  border: 'rgba(180,100,40,0.35)',
  borderLight: 'rgba(180,100,40,0.20)',
  gold: '#D4842E',
  goldLight: '#E8A050',
  goldBg: 'rgba(180,100,40,0.14)',
  goldBorder: 'rgba(180,100,40,0.38)',
  sienna: '#8B6914',
  umber: '#D4842E',
  espresso: '#FFFFFF',
  white: '#2C1810',
  roseText: '#E07878',
  roseBg: '#3D1A1A',
  roseBorder: '#6B2E2E',
  skyText: '#6AAED4',
  skyBg: '#12253A',
  skyBorder: '#264860',
  violetText: '#A888D4',
  violetBg: '#221430',
  violetBorder: '#3E2458',
  emeraldText: '#5AB892',
  emeraldBg: '#0E2820',
  emeraldBorder: '#1E5038',
  amberText: '#D4842E',
  amberBg: '#2C1810',
  amberBorder: 'rgba(180,100,40,0.40)',
  orangeText: '#D4842E',
  orangeBg: '#2C1810',
  orangeBorder: 'rgba(180,100,40,0.35)',
  heroGrad: 'linear-gradient(145deg, #2C1810 0%, #3A1E0C 55%, #2C1810 100%)',
  cardShadow: '0 2px 16px rgba(0,0,0,0.45), 0 1px 3px rgba(0,0,0,0.30)',
  navBg: '#1A0E09',
  headerBg: 'rgba(26,14,9,0.97)',
  sheetBg: '#1A0E09',
  overlayBg: 'rgba(0,0,0,0.72)',
  menuBg: '#2C1810'
};
const goldGrad = 'linear-gradient(135deg, #B46428 0%, #D4842E 50%, #9A4E1A 100%)';
const SERIF = "'Cinzel', 'Cormorant Garamond', Georgia, serif";
const SANS = "'Josefin Sans', 'DM Sans', system-ui, sans-serif";
const PROPERTIES: Property[] = [{
  id: 'prop-1',
  name: 'Skyline Heights',
  unit: 'Penthouse 402',
  address: '1284 Skyline Boulevard',
  city: 'Los Angeles, CA 90028',
  type: 'Penthouse',
  status: 'Active',
  rent: 'AED 1,850.00',
  dueDate: 'Oct 27, 2023',
  leaseEnd: 'May 31, 2024',
  floor: '4th Floor',
  beds: 2,
  baths: 2,
  sqft: '1,240',
  image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80',
  isCurrent: true
}, {
  id: 'prop-2',
  name: 'Marble Crest Residences',
  unit: 'Suite 18B',
  address: '880 Grand Promenade Ave',
  city: 'Beverly Hills, CA 90210',
  type: 'Luxury Suite',
  status: 'Expiring Soon',
  rent: 'AED 3,400.00',
  dueDate: 'Nov 1, 2023',
  leaseEnd: 'Dec 15, 2023',
  floor: '18th Floor',
  beds: 3,
  baths: 3,
  sqft: '2,100',
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80',
  isCurrent: false
}, {
  id: 'prop-3',
  name: 'The Meridian Tower',
  unit: 'Unit 6A',
  address: '2200 West Sunset Strip',
  city: 'West Hollywood, CA 90046',
  type: 'Studio Deluxe',
  status: 'Pending',
  rent: 'AED 1,200.00',
  dueDate: 'Nov 15, 2023',
  leaseEnd: 'Nov 14, 2024',
  floor: '6th Floor',
  beds: 1,
  baths: 1,
  sqft: '620',
  image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80',
  isCurrent: false
}, {
  id: 'prop-4',
  name: 'Azure Palms Estate',
  unit: 'Villa 3',
  address: '450 Pacific Coast Highway',
  city: 'Malibu, CA 90265',
  type: 'Private Villa',
  status: 'Available',
  rent: 'AED 6,500.00',
  dueDate: '—',
  leaseEnd: '—',
  floor: 'Ground',
  beds: 4,
  baths: 4,
  sqft: '3,800',
  image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80',
  isCurrent: false
}];
const NOTIFICATIONS_DATA: AppNotification[] = [{
  id: 'notif-1',
  icon: <CreditCard size={16} />,
  title: 'Rent Due in 3 Days',
  description: 'Your October rent of AED 1,850.00 is due on Oct 27, 2023.',
  time: 'Just now',
  category: 'payment',
  read: false,
  iconColor: LIGHT.roseText,
  iconBg: LIGHT.roseBg,
  darkIconBg: DARK.roseBg
}, {
  id: 'notif-2',
  icon: <Wrench size={16} />,
  title: 'Maintenance Update',
  description: 'Your AC repair request is now In Progress. Technician arrives tomorrow 10–12 PM.',
  time: '1h ago',
  category: 'maintenance',
  read: false,
  iconColor: LIGHT.skyText,
  iconBg: LIGHT.skyBg,
  darkIconBg: DARK.skyBg
}, {
  id: 'notif-3',
  icon: <Package size={16} />,
  title: 'Package Arrived',
  description: 'An Amazon package is waiting for you at Parcel Room · Locker #14.',
  time: '3h ago',
  category: 'delivery',
  read: false,
  iconColor: LIGHT.amberText,
  iconBg: LIGHT.amberBg,
  darkIconBg: DARK.amberBg
}, {
  id: 'notif-4',
  icon: <AlertCircle size={16} />,
  title: 'Water Maintenance Alert',
  description: 'Water supply will be suspended from 10 AM to 2 PM tomorrow.',
  time: '5h ago',
  category: 'alert',
  read: true,
  iconColor: LIGHT.orangeText,
  iconBg: LIGHT.orangeBg,
  darkIconBg: DARK.orangeBg
}, {
  id: 'notif-5',
  icon: <Calendar size={16} />,
  title: 'Event Reminder',
  description: 'Rooftop Halloween Party starts in 2 days at 7 PM.',
  time: 'Yesterday',
  category: 'community',
  read: true,
  iconColor: LIGHT.violetText,
  iconBg: LIGHT.violetBg,
  darkIconBg: DARK.violetBg
}, {
  id: 'notif-6',
  icon: <CheckCircle2 size={16} />,
  title: 'Payment Confirmed',
  description: 'September rent payment of AED 1,850.00 was successfully processed via VISA.',
  time: 'Oct 1',
  category: 'payment',
  read: true,
  iconColor: LIGHT.emeraldText,
  iconBg: LIGHT.emeraldBg,
  darkIconBg: DARK.emeraldBg
}];
const NOTICES: Notice[] = [{
  id: '1',
  title: 'Water Maintenance',
  date: 'Oct 24, 2023',
  category: 'Urgent',
  description: 'Water supply will be suspended from 10 AM to 2 PM for routine maintenance.',
  body: 'Dear Residents,\n\nPlease be informed that the building\'s main water supply will be temporarily suspended on Wednesday, October 25th, from 10:00 AM to 2:00 PM. This is required to carry out essential maintenance on the primary water pumping system in Level B3.\n\nWe strongly advise all residents to:\n\n• Store adequate water beforehand for drinking and personal use\n• Avoid scheduling laundry, dishwashing, or other water-intensive tasks during this window\n• Report any post-maintenance issues (low pressure, discoloration) to concierge immediately\n\nOur maintenance crew will be on-site during the full duration. We sincerely apologize for any inconvenience and appreciate your patience and cooperation.\n\nFor urgent queries, please contact the front desk at ext. 100.',
  author: 'Facilities Management',
  authorRole: 'Building Operations',
  readTime: '2 min read',
  pinned: true,
  tags: ['Maintenance', 'Water', 'Level B3'],
  actionLabel: 'Acknowledge',
  actionType: 'acknowledge'
}, {
  id: '2',
  title: 'Halloween Party',
  date: 'Oct 31, 2023',
  category: 'Event',
  description: 'Join us at the rooftop garden for treats and drinks starting at 7 PM!',
  body: 'Dear Residents,\n\nYou\'re invited to Skyline Heights\' Annual Halloween Celebration! 🎃\n\nJoin your neighbors for an evening of fun, costumes, and community on the Rooftop Garden — Floor 18.\n\nEvent Details:\n• Date: Tuesday, October 31st\n• Time: 7:00 PM – 11:00 PM\n• Location: Rooftop Garden, Floor 18\n• Dress Code: Costumes encouraged!\n\nWe\'ll have themed cocktails, mocktails, a DJ set, and a costume contest with prizes for the top three looks.\n\nLight canapés and finger foods will be provided. Please notify the concierge of any dietary requirements by October 28th.\n\nAll residents and their registered guests are welcome. Visitor passes can be generated via the app.',
  author: 'Community Team',
  authorRole: 'Resident Experience',
  readTime: '1 min read',
  pinned: false,
  tags: ['Event', 'Rooftop', 'Social'],
  actionLabel: 'RSVP Now',
  actionType: 'rsvp'
}, {
  id: '3',
  title: 'Trash Schedule Update',
  date: 'Oct 20, 2023',
  category: 'General',
  description: 'New recycling bins have been placed in the basement level B2.',
  body: 'Dear Residents,\n\nAs part of our ongoing commitment to sustainability and clean living, we have made the following updates to the building\'s waste disposal arrangements:\n\n• New color-coded recycling bins have been installed in Level B2 near the parking entry\n• Paper & Cardboard: Blue bin\n• Plastics & Glass: Green bin\n• General Waste: Grey bin\n• Organic Waste: Brown bin\n\nGeneral trash collection remains on the usual schedule: Sunday, Tuesday, and Thursday evenings. Recycling is collected every Saturday morning.\n\nPlease ensure all waste is properly sorted before disposal. Failure to comply may result in fines per the Building Rules & Regulations, Section 2.4.\n\nThank you for helping us maintain a clean and sustainable community.',
  author: 'Building Administration',
  authorRole: 'Property Management',
  readTime: '1 min read',
  pinned: false,
  tags: ['Sustainability', 'Waste', 'Level B2'],
  actionType: 'none'
}, {
  id: '4',
  title: 'Elevator Maintenance',
  date: 'Nov 12, 2023',
  category: 'Urgent',
  description: 'Elevator 2 (East Wing) will be out of service for annual certification.',
  body: 'Dear Residents,\n\nPlease note that Elevator 2 in the East Wing will be taken offline on Sunday, November 12th, from 9:00 AM to 5:00 PM for its mandatory annual safety certification and servicing.\n\nDuring this period:\n• Elevator 1 (West Wing) and Elevator 3 (Central) will remain fully operational\n• Staff will be stationed at Level B1 and the lobby to assist with luggage, prams, and mobility needs\n• Deliveries requiring the service elevator should be rescheduled to November 13th\n\nWe have coordinated with the elevator service contractor to complete all work within the scheduled window. The elevator will undergo full load testing before being returned to service.\n\nWe apologize for the inconvenience and appreciate your understanding.',
  author: 'Facilities Management',
  authorRole: 'Building Operations',
  readTime: '2 min read',
  pinned: true,
  tags: ['Maintenance', 'Elevator', 'East Wing'],
  actionLabel: 'Acknowledge',
  actionType: 'acknowledge'
}, {
  id: '5',
  title: 'Residents Town Hall',
  date: 'Nov 10, 2023',
  category: 'Event',
  description: 'Monthly town hall meeting — agenda includes parking, gym hours, and lease renewals.',
  body: 'Dear Residents,\n\nYou are warmly invited to the November Residents\' Town Hall Meeting.\n\nThis is your opportunity to engage directly with the building management team, share feedback, and stay informed on upcoming changes affecting our community.\n\nAgenda:\n1. Parking allocation updates & new EV charging installation\n2. Extended gym hours proposal (survey results)\n3. Lease renewal packages for 2024\n4. Rooftop garden refurbishment timeline\n5. Open Q&A with Building Manager\n\nEvent Details:\n• Date: Friday, November 10th\n• Time: 6:00 PM – 8:00 PM\n• Location: Community Room B1, Basement Level\n\nLight refreshments will be served. All residents are encouraged to attend. Proxy representation is accepted — please notify the office in advance.',
  author: 'Community Team',
  authorRole: 'Resident Experience',
  readTime: '2 min read',
  pinned: false,
  tags: ['Meeting', 'Community', 'Room B1'],
  actionLabel: 'RSVP Now',
  actionType: 'rsvp'
}, {
  id: '6',
  title: 'Lease Renewal Reminder',
  date: 'Oct 18, 2023',
  category: 'General',
  description: 'Your lease expires May 31, 2024. Review the renewal offer before Nov 30.',
  body: 'Dear Sarah,\n\nThis is a friendly reminder that your current lease for Unit 402 at Skyline Heights is set to expire on May 31, 2024.\n\nWe value you as a long-standing resident and are pleased to offer you an early renewal package with the following terms:\n\n• New Monthly Rent: AED 1,950.00 (increase of AED 100.00)\n• Renewal Term: June 1, 2024 – May 31, 2026 (24 months)\n• Early Bird Discount: 0.5% off first month if signed before November 30, 2023\n• Free professional cleaning service upon renewal signing\n\nYou can review the full renewal agreement in the Documents section of this app or request a physical copy from the office.\n\nPlease submit your decision no later than November 30, 2023 to secure your current unit at preferential terms. After this date, the unit will be made available to prospective tenants.\n\nFor questions or to arrange a meeting with our leasing team, please contact us at leasing@skylinesync.com.',
  author: 'Leasing Department',
  authorRole: 'Property Management',
  readTime: '2 min read',
  pinned: false,
  tags: ['Lease', 'Renewal', 'Important'],
  actionLabel: 'View Offer',
  actionType: 'acknowledge'
}];
const REQUESTS: Request[] = [{
  id: 'req-1',
  type: 'AC Not Cooling',
  category: 'Electrical',
  status: 'In Progress',
  date: 'Oct 18, 2023',
  description: 'The bedroom AC unit is running but not producing cold air. Temperature set to 18°C but the room feels warm. Issue started two days ago.',
  priority: 'High',
  unit: 'Unit 402',
  ticketNo: 'TKT-2023-0418',
  scheduledDate: 'Oct 26, 2023',
  scheduledTime: '10:00 AM – 12:00 PM',
  technicianName: 'Hassan Al-Rashid',
  technicianPhone: '+971 50 234 5678',
  technicianAvatar: 'H',
  timeline: [{
    id: 'tl-1-1',
    label: 'Request Submitted',
    time: 'Oct 18 · 9:14 AM',
    done: true,
    active: false
  }, {
    id: 'tl-1-2',
    label: 'Under Review',
    time: 'Oct 18 · 11:30 AM',
    done: true,
    active: false
  }, {
    id: 'tl-1-3',
    label: 'Technician Assigned',
    time: 'Oct 20 · 2:05 PM',
    done: true,
    active: false
  }, {
    id: 'tl-1-4',
    label: 'Scheduled for Visit',
    time: 'Oct 26 · 10:00 AM',
    done: false,
    active: true
  }, {
    id: 'tl-1-5',
    label: 'Resolved & Closed',
    time: 'Pending',
    done: false,
    active: false
  }]
}, {
  id: 'req-2',
  type: 'Leaking Kitchen Tap',
  category: 'Plumbing',
  status: 'Completed',
  date: 'Oct 12, 2023',
  description: 'The kitchen tap has been dripping continuously. A small pool of water forms under the sink cabinet.',
  priority: 'Medium',
  unit: 'Unit 402',
  ticketNo: 'TKT-2023-0412',
  resolvedDate: 'Oct 15, 2023',
  technicianName: 'Yusuf Al-Mansoori',
  technicianPhone: '+971 55 876 4321',
  technicianAvatar: 'Y',
  rating: 5,
  timeline: [{
    id: 'tl-2-1',
    label: 'Request Submitted',
    time: 'Oct 12 · 8:00 AM',
    done: true,
    active: false
  }, {
    id: 'tl-2-2',
    label: 'Under Review',
    time: 'Oct 12 · 10:22 AM',
    done: true,
    active: false
  }, {
    id: 'tl-2-3',
    label: 'Technician Assigned',
    time: 'Oct 13 · 9:00 AM',
    done: true,
    active: false
  }, {
    id: 'tl-2-4',
    label: 'Visit Completed',
    time: 'Oct 15 · 11:40 AM',
    done: true,
    active: false
  }, {
    id: 'tl-2-5',
    label: 'Resolved & Closed',
    time: 'Oct 15 · 2:30 PM',
    done: true,
    active: false
  }],
  notes: 'Tap washer replaced. Verified no leaks. Tenant confirmed resolution.'
}, {
  id: 'req-3',
  type: 'Broken Door Lock',
  category: 'Security',
  status: 'Pending',
  date: 'Oct 22, 2023',
  description: 'The electronic lock on the main entrance door is intermittently failing to respond to key card. Sometimes requires multiple swipes.',
  priority: 'High',
  unit: 'Unit 402',
  ticketNo: 'TKT-2023-0422',
  timeline: [{
    id: 'tl-3-1',
    label: 'Request Submitted',
    time: 'Oct 22 · 6:45 PM',
    done: true,
    active: false
  }, {
    id: 'tl-3-2',
    label: 'Under Review',
    time: 'Pending',
    done: false,
    active: true
  }, {
    id: 'tl-3-3',
    label: 'Technician Assigned',
    time: 'Pending',
    done: false,
    active: false
  }, {
    id: 'tl-3-4',
    label: 'Scheduled for Visit',
    time: 'Pending',
    done: false,
    active: false
  }, {
    id: 'tl-3-5',
    label: 'Resolved & Closed',
    time: 'Pending',
    done: false,
    active: false
  }]
}, {
  id: 'req-4',
  type: 'WiFi Connectivity Issues',
  category: 'Internet',
  status: 'Pending',
  date: 'Oct 24, 2023',
  description: 'Internet speeds are significantly lower than contracted 1Gbps. Running at approximately 12Mbps download in the evenings.',
  priority: 'Low',
  unit: 'Unit 402',
  ticketNo: 'TKT-2023-0424',
  timeline: [{
    id: 'tl-4-1',
    label: 'Request Submitted',
    time: 'Oct 24 · 8:22 PM',
    done: true,
    active: false
  }, {
    id: 'tl-4-2',
    label: 'Under Review',
    time: 'Pending',
    done: false,
    active: true
  }, {
    id: 'tl-4-3',
    label: 'Technician Assigned',
    time: 'Pending',
    done: false,
    active: false
  }, {
    id: 'tl-4-4',
    label: 'Scheduled for Visit',
    time: 'Pending',
    done: false,
    active: false
  }, {
    id: 'tl-4-5',
    label: 'Resolved & Closed',
    time: 'Pending',
    done: false,
    active: false
  }]
}];
const POLLS: Poll[] = [{
  id: 'poll-1',
  question: 'Should we add more gym equipment?',
  options: ['Yes', 'No', 'Indifferent']
}];
const EVENTS: Event[] = [{
  id: 'evt-1',
  title: 'Rooftop Halloween Party',
  date: 'Oct 31',
  time: '7:00 PM',
  location: 'Rooftop Garden',
  category: 'Social',
  attendees: 34,
  joined: false
}, {
  id: 'evt-2',
  title: 'Morning Yoga Session',
  date: 'Nov 4',
  time: '7:30 AM',
  location: 'Rooftop Deck',
  category: 'Fitness',
  attendees: 12,
  joined: true
}, {
  id: 'evt-3',
  title: 'Residents Town Hall',
  date: 'Nov 10',
  time: '6:00 PM',
  location: 'Community Room B1',
  category: 'Meeting',
  attendees: 58,
  joined: false
}, {
  id: 'evt-4',
  title: 'Elevator Maintenance',
  date: 'Nov 12',
  time: '9:00 AM',
  location: 'All Floors',
  category: 'Maintenance',
  attendees: 0,
  joined: false
}];
const HELP_TOPICS: HelpTopic[] = [{
  id: 'h1',
  icon: <CreditCard size={17} />,
  title: 'Payment Issues',
  description: 'Help with rent, fees & receipts'
}, {
  id: 'h2',
  icon: <Wrench size={17} />,
  title: 'Maintenance FAQ',
  description: 'Common repair questions answered'
}, {
  id: 'h3',
  icon: <ShieldCheck size={17} />,
  title: 'Building Rules',
  description: 'Policies, noise & guest guidelines'
}, {
  id: 'h4',
  icon: <Package size={17} />,
  title: 'Package & Delivery',
  description: 'Parcel room & mail collection'
}, {
  id: 'h5',
  icon: <WifiOff size={17} />,
  title: 'Internet & Utilities',
  description: 'ISP contacts & service details'
}, {
  id: 'h6',
  icon: <Star size={17} />,
  title: 'Amenity Booking',
  description: 'Reserve gym, pool & party room'
}];
const REQUEST_CATEGORIES: RequestCategory[] = [{
  id: 'rc-1',
  icon: <Zap size={18} />,
  label: 'Electrical',
  color: LIGHT.amberText,
  border: LIGHT.amberBorder
}, {
  id: 'rc-2',
  icon: <Droplets size={18} />,
  label: 'Plumbing',
  color: LIGHT.skyText,
  border: LIGHT.skyBorder
}, {
  id: 'rc-3',
  icon: <Wrench size={18} />,
  label: 'General Repair',
  color: LIGHT.umber,
  border: LIGHT.border
}, {
  id: 'rc-4',
  icon: <WifiOff size={18} />,
  label: 'Internet',
  color: LIGHT.violetText,
  border: LIGHT.violetBorder
}, {
  id: 'rc-5',
  icon: <ShieldCheck size={18} />,
  label: 'Security',
  color: LIGHT.roseText,
  border: LIGHT.roseBorder
}, {
  id: 'rc-6',
  icon: <Package size={18} />,
  label: 'Other',
  color: LIGHT.emeraldText,
  border: LIGHT.emeraldBorder
}];
const INITIAL_CHAT: ChatMessage[] = [{
  id: 'cm-1',
  sender: 'admin',
  text: 'Good evening, Sarah. How may we assist you today?',
  time: '10:02 AM'
}, {
  id: 'cm-2',
  sender: 'user',
  text: 'Hi! Just checking on my AC repair request.',
  time: '10:04 AM'
}, {
  id: 'cm-3',
  sender: 'admin',
  text: 'Your request is in progress. A technician is scheduled for tomorrow between 10–12 PM.',
  time: '10:05 AM'
}];
const PROFILE_MENU_ITEMS: ProfileMenuItem[] = [{
  id: 'pi-1',
  icon: <User size={17} />,
  label: 'Personal Information',
  danger: false,
  modal: 'personal-info'
}, {
  id: 'pi-2',
  icon: <MapPin size={17} />,
  label: 'Address & Parking',
  danger: false,
  modal: 'address-parking'
}, {
  id: 'pi-3',
  icon: <Settings size={17} />,
  label: 'App Settings',
  danger: false,
  modal: 'app-settings'
}, {
  id: 'pi-4',
  icon: <HelpCircle size={17} />,
  label: 'Help & Support',
  danger: false,
  modal: 'help'
}, {
  id: 'pi-5',
  icon: <LogOut size={17} />,
  label: 'Sign Out',
  danger: true,
  modal: 'logout-confirm'
}];
const PROFILE_STATS = [{
  id: 'st-1',
  value: '28',
  label: 'Months',
  sub: 'as resident'
}, {
  id: 'st-2',
  value: '7',
  label: 'Requests',
  sub: 'submitted'
}, {
  id: 'st-3',
  value: '4.9',
  label: 'Rating',
  sub: 'tenant score'
}];
const LEASE_DETAILS = [{
  id: 'ld-1',
  label: 'Unit Number',
  value: '402'
}, {
  id: 'ld-2',
  label: 'Floor',
  value: '4th Floor'
}, {
  id: 'ld-3',
  label: 'Lease Start',
  value: 'June 1, 2021'
}, {
  id: 'ld-4',
  label: 'Lease End',
  value: 'May 31, 2024'
}, {
  id: 'ld-5',
  label: 'Monthly Rent',
  value: 'AED 1,850.00'
}];
const PAYMENT_HISTORY: PaymentRecord[] = [{
  id: 'ph-1',
  month: 'October',
  year: '2023',
  amount: 'AED 1,850.00',
  baseRent: 'AED 1,700.00',
  maintenanceFee: 'AED 150.00',
  status: 'Pending',
  dueDate: 'Oct 27, 2023',
  unit: 'Unit 402',
  property: 'Skyline Heights'
}, {
  id: 'ph-2',
  month: 'September',
  year: '2023',
  amount: 'AED 1,850.00',
  baseRent: 'AED 1,700.00',
  maintenanceFee: 'AED 150.00',
  status: 'Paid',
  paidDate: 'Sep 1, 2023',
  dueDate: 'Sep 27, 2023',
  method: 'VISA',
  methodLast4: '4242',
  receiptNo: 'REC-2023-0901',
  transactionId: 'TXN-98234710',
  unit: 'Unit 402',
  property: 'Skyline Heights'
}, {
  id: 'ph-3',
  month: 'August',
  year: '2023',
  amount: 'AED 1,850.00',
  baseRent: 'AED 1,700.00',
  maintenanceFee: 'AED 150.00',
  status: 'Paid',
  paidDate: 'Aug 1, 2023',
  dueDate: 'Aug 27, 2023',
  method: 'Apple Pay',
  receiptNo: 'REC-2023-0801',
  transactionId: 'TXN-76543219',
  unit: 'Unit 402',
  property: 'Skyline Heights'
}, {
  id: 'ph-4',
  month: 'July',
  year: '2023',
  amount: 'AED 1,875.00',
  baseRent: 'AED 1,700.00',
  maintenanceFee: 'AED 150.00',
  lateCharge: 'AED 25.00',
  status: 'Paid',
  paidDate: 'Jul 5, 2023',
  dueDate: 'Jul 27, 2023',
  method: 'VISA',
  methodLast4: '4242',
  receiptNo: 'REC-2023-0701',
  transactionId: 'TXN-65432108',
  unit: 'Unit 402',
  property: 'Skyline Heights'
}, {
  id: 'ph-5',
  month: 'June',
  year: '2023',
  amount: 'AED 1,850.00',
  baseRent: 'AED 1,700.00',
  maintenanceFee: 'AED 150.00',
  status: 'Paid',
  paidDate: 'Jun 1, 2023',
  dueDate: 'Jun 27, 2023',
  method: 'VISA',
  methodLast4: '4242',
  receiptNo: 'REC-2023-0601',
  transactionId: 'TXN-54321097',
  unit: 'Unit 402',
  property: 'Skyline Heights'
}, {
  id: 'ph-6',
  month: 'May',
  year: '2023',
  amount: 'AED 1,850.00',
  baseRent: 'AED 1,700.00',
  maintenanceFee: 'AED 150.00',
  status: 'Paid',
  paidDate: 'May 1, 2023',
  dueDate: 'May 27, 2023',
  method: 'Apple Pay',
  receiptNo: 'REC-2023-0501',
  transactionId: 'TXN-43210986',
  unit: 'Unit 402',
  property: 'Skyline Heights'
}];
const COMMUNITY_POSTS = [{
  id: 'post-1',
  user: 'Mark (Unit 201)',
  time: '2h ago',
  content: 'Anyone has a good recommendation for a pet sitter nearby?',
  likes: 12
}, {
  id: 'post-2',
  user: 'Building Admin',
  time: '5h ago',
  content: "Yoga session this Saturday at the rooftop! Don't forget to bring your mats.",
  likes: 24
}];
const AMENITIES: Amenity[] = [{
  id: 'am-1',
  icon: <Dumbbell size={19} />,
  name: 'Fitness Center',
  hours: '5 AM – 11 PM',
  status: 'Available',
  iconColor: LIGHT.skyText,
  iconBg: LIGHT.skyBg,
  darkIconBg: DARK.skyBg
}, {
  id: 'am-2',
  icon: <Waves size={19} />,
  name: 'Rooftop Pool',
  hours: '7 AM – 9 PM',
  status: 'Busy',
  iconColor: '#2D7A8A',
  iconBg: '#EEF7F8',
  darkIconBg: '#102428'
}, {
  id: 'am-3',
  icon: <PartyPopper size={19} />,
  name: 'Private Lounge',
  hours: '10 AM – 10 PM',
  status: 'Available',
  iconColor: LIGHT.violetText,
  iconBg: LIGHT.violetBg,
  darkIconBg: DARK.violetBg
}, {
  id: 'am-4',
  icon: <Bike size={19} />,
  name: 'Bike Storage',
  hours: '24 Hours',
  status: 'Available',
  iconColor: LIGHT.emeraldText,
  iconBg: LIGHT.emeraldBg,
  darkIconBg: DARK.emeraldBg
}, {
  id: 'am-5',
  icon: <Car size={19} />,
  name: 'Valet Parking',
  hours: '24 Hours',
  status: 'Busy',
  iconColor: LIGHT.amberText,
  iconBg: LIGHT.amberBg,
  darkIconBg: DARK.amberBg
}, {
  id: 'am-6',
  icon: <Globe size={19} />,
  name: 'Coworking Suite',
  hours: '7 AM – 10 PM',
  status: 'Closed',
  iconColor: LIGHT.sienna,
  iconBg: LIGHT.elevated,
  darkIconBg: DARK.elevated
}];
const AMENITY_DETAIL_DATA: Record<string, {
  description: string;
  capacity: number;
  floor: string;
  features: string[];
  rules: string[];
  slots: string[];
  rating: string;
  reviews: number;
}> = {
  'am-1': {
    description: 'A fully-equipped state-of-the-art fitness center featuring premium cardio machines, free weights, resistance cables, and stretching zones — all with panoramic city views.',
    capacity: 20,
    floor: 'Level B1',
    features: ['Cardio Zone', 'Free Weights', 'Resistance Cables', 'Stretching Area', 'Locker Rooms', 'Towel Service'],
    rules: ['Gym attire required at all times', 'Wipe down equipment after use', 'Max 2-hour sessions during peak hours', 'No photography without consent'],
    slots: ['6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'],
    rating: '4.9',
    reviews: 148
  },
  'am-2': {
    description: 'An infinity rooftop pool suspended 18 floors above the city, featuring heated lanes, a shallow lounge zone, and poolside cabanas with butler service on weekends.',
    capacity: 30,
    floor: 'Rooftop · Floor 18',
    features: ['Heated Pool', 'Infinity Edge', 'Loungers & Cabanas', 'Towel Service', 'Weekend Butler', 'Jacuzzi'],
    rules: ['No glass containers near pool deck', 'Children under 12 must be supervised', 'Swimwear only in pool area', 'Shower before entering'],
    slots: ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'],
    rating: '4.8',
    reviews: 204
  },
  'am-3': {
    description: 'An intimate residents-only lounge perfect for private gatherings, dinners, and movie nights. Fully catered events can be arranged with 48-hour advance notice.',
    capacity: 40,
    floor: 'Floor 17',
    features: ['Full AV System', 'Bar & Catering Ready', 'Private Dining Area', 'Movie Projection', 'Outdoor Terrace', 'Premium Sound'],
    rules: ['Advance booking required (min 24h)', 'Noise curfew at 10 PM on weekdays', 'No outside catering without approval', 'Security deposit required for events'],
    slots: ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'],
    rating: '4.7',
    reviews: 87
  },
  'am-4': {
    description: 'Secure climate-controlled bike storage with electric charging stations, maintenance tools, and a dedicated wash bay. Accommodates all bike types including e-bikes.',
    capacity: 50,
    floor: 'Level B2',
    features: ['Electric Charging', 'Tool Station', 'Wash Bay', 'CCTV Security', 'Pump & Repair Kit', '24/7 Access'],
    rules: ['Register your bike with reception', 'One parking spot per unit', 'Lock bikes at all times', 'Report damage immediately'],
    slots: ['Open Access — No Booking Required'],
    rating: '4.6',
    reviews: 43
  },
  'am-5': {
    description: 'Premium valet parking service available around the clock. Our uniformed valets handle your vehicle with the utmost care in our climate-controlled underground garage.',
    capacity: 120,
    floor: 'Levels B1–B3',
    features: ['24/7 Valet Service', 'Climate-Controlled', 'EV Charging', 'Car Wash on Request', 'Concierge Notified', 'Real-Time Tracking'],
    rules: ['Minimum 15-minute retrieval notice via app', 'Valuables must be removed', 'Damage claims within 2 hours', 'One vehicle per unit included'],
    slots: ['On-Demand — Request via Concierge'],
    rating: '4.5',
    reviews: 311
  },
  'am-6': {
    description: 'A premium co-working suite with private pods, high-speed fiber internet, video-conference booths, and a fully stocked pantry. Currently under renovation.',
    capacity: 24,
    floor: 'Floor 2',
    features: ['Private Work Pods', '1Gb Fiber WiFi', 'Video Booths', 'Standing Desks', 'Pantry & Coffee', 'Printing Station'],
    rules: ['Maintain quiet focus environment', 'Book pods in 2-hour blocks', 'Clean desk policy enforced', 'No external clients without approval'],
    slots: [],
    rating: '4.8',
    reviews: 62
  }
};
const VISITOR_PASSES: VisitorPass[] = [{
  id: 'vp-1',
  guestName: 'David Jenkins',
  date: 'Oct 22, 2023',
  validUntil: 'Oct 22, 2023 · 11:59 PM',
  status: 'Expired'
}, {
  id: 'vp-2',
  guestName: 'Amanda Lee',
  date: 'Nov 2, 2023',
  validUntil: 'Nov 2, 2023 · 11:59 PM',
  status: 'Active'
}];
const DELIVERIES: Delivery[] = [{
  id: 'del-1',
  courier: 'Amazon',
  description: 'Package · 2 items',
  arrivalDate: 'Oct 24, 2023',
  status: 'Awaiting Pickup',
  location: 'Parcel Room · Locker #14'
}, {
  id: 'del-2',
  courier: 'FedEx',
  description: 'Express Envelope',
  arrivalDate: 'Oct 23, 2023',
  status: 'Delivered',
  location: 'Left at door'
}, {
  id: 'del-3',
  courier: 'UPS',
  description: 'Large Box · Fragile',
  arrivalDate: 'Oct 26, 2023',
  status: 'In Transit',
  location: 'Expected by 8 PM'
}];
const UTILITY_BILLS: UtilityBill[] = [{
  id: 'ub-1',
  icon: <Zap size={17} />,
  name: 'Electricity',
  amount: 'AED 84.50',
  dueDate: 'Nov 1, 2023',
  status: 'Unpaid',
  iconColor: LIGHT.amberText,
  iconBg: LIGHT.amberBg,
  darkIconBg: DARK.amberBg
}, {
  id: 'ub-2',
  icon: <Droplets size={17} />,
  name: 'Water & Sewage',
  amount: 'AED 32.00',
  dueDate: 'Nov 1, 2023',
  status: 'Unpaid',
  iconColor: LIGHT.skyText,
  iconBg: LIGHT.skyBg,
  darkIconBg: DARK.skyBg
}, {
  id: 'ub-3',
  icon: <Flame size={17} />,
  name: 'Gas',
  amount: 'AED 41.20',
  dueDate: 'Oct 15, 2023',
  status: 'Paid',
  iconColor: LIGHT.orangeText,
  iconBg: LIGHT.orangeBg,
  darkIconBg: DARK.orangeBg
}, {
  id: 'ub-4',
  icon: <Wifi size={17} />,
  name: 'Internet',
  amount: 'AED 59.99',
  dueDate: 'Oct 10, 2023',
  status: 'Paid',
  iconColor: LIGHT.violetText,
  iconBg: LIGHT.violetBg,
  darkIconBg: DARK.violetBg
}, {
  id: 'ub-5',
  icon: <Lightbulb size={17} />,
  name: 'Common Area',
  amount: 'AED 18.75',
  dueDate: 'Sep 30, 2023',
  status: 'Overdue',
  iconColor: LIGHT.roseText,
  iconBg: LIGHT.roseBg,
  darkIconBg: DARK.roseBg
}];
const DOCUMENTS: Document[] = [{
  id: 'doc-1',
  icon: <FileCheck size={17} />,
  name: 'Lease Agreement 2021–2024',
  date: 'Jun 1, 2021',
  size: '2.4 MB',
  category: 'Lease'
}, {
  id: 'doc-2',
  icon: <FileBadge size={17} />,
  name: 'Lease Renewal Offer 2024',
  date: 'Sep 15, 2023',
  size: '1.8 MB',
  category: 'Lease'
}, {
  id: 'doc-3',
  icon: <Receipt size={17} />,
  name: 'October 2023 Receipt',
  date: 'Oct 1, 2023',
  size: '124 KB',
  category: 'Receipt'
}, {
  id: 'doc-4',
  icon: <Receipt size={17} />,
  name: 'September 2023 Receipt',
  date: 'Sep 1, 2023',
  size: '118 KB',
  category: 'Receipt'
}, {
  id: 'doc-5',
  icon: <FileText size={17} />,
  name: 'Building Rules & Regulations',
  date: 'Jun 1, 2021',
  size: '560 KB',
  category: 'Notice'
}, {
  id: 'doc-6',
  icon: <FileX size={17} />,
  name: 'Move-Out Checklist',
  date: 'Oct 10, 2023',
  size: '340 KB',
  category: 'Other'
}];
const DOC_PREVIEW_LINES: Record<string, string[]> = {
  'doc-1': ['RESIDENTIAL LEASE AGREEMENT', '', 'Skyline Heights Properties LLC ("Landlord") and Sarah Jenkins ("Tenant").', '', 'PROPERTY: Unit 402, 1284 Skyline Boulevard, Los Angeles, CA 90028', 'TERM: June 1, 2021 – May 31, 2024 (36 months)', 'MONTHLY RENT: AED 1,850.00 due on the 1st of each month', '', 'SECURITY DEPOSIT: AED 3,700.00 (two months rent)'],
  'doc-2': ['LEASE RENEWAL OFFER', '', 'Dear Sarah Jenkins,', '', 'We are pleased to offer a renewal of your tenancy at Unit 402, Skyline Heights.', '', 'RENEWAL TERM: June 1, 2024 – May 31, 2026', 'NEW MONTHLY RENT: AED 1,950.00', 'RENEWAL DEADLINE: November 30, 2023'],
  'doc-3': ['PAYMENT RECEIPT', '', 'Receipt No: REC-2023-1001', 'Date: October 1, 2023', '', 'Received From: Sarah Jenkins — Unit 402', '', 'TOTAL PAID: AED 1,850.00', 'Payment Method: VISA •••• 4242', 'Status: CONFIRMED'],
  'doc-4': ['PAYMENT RECEIPT', '', 'Receipt No: REC-2023-0901', 'Date: September 1, 2023', '', 'TOTAL PAID: AED 1,850.00', 'Payment Method: VISA •••• 4242', 'Status: CONFIRMED'],
  'doc-5': ['BUILDING RULES & REGULATIONS', '', 'Skyline Heights — Resident Code of Conduct', '', '1. NOISE POLICY: Quiet hours strictly 10 PM to 8 AM.', '', '2. COMMON AREAS: Keep all shared spaces clean.', '', '3. GUESTS & VISITORS: Overnight guests up to 7 consecutive nights.', '', '4. PETS: Maximum 2 pets per unit. Weight limit: 30 lbs.'],
  'doc-6': ['MOVE-OUT CHECKLIST', '', 'Unit 402 — Sarah Jenkins', '', '☐ Clean all appliances', '☐ Patch and paint any wall holes', '☐ Return all keys, fobs, and parking passes', '☐ Remove all personal belongings', '☐ Schedule final walk-through inspection']
};
const SIDE_MENU_ITEMS = [{
  id: 'sm-1',
  label: 'My Properties',
  modal: 'property-listings' as ModalType,
  icon: <Building2 size={16} />
}, {
  id: 'sm-2',
  label: 'Amenities',
  modal: 'amenities' as ModalType,
  icon: <Dumbbell size={16} />
}, {
  id: 'sm-3',
  label: 'Visitor Pass',
  modal: 'visitor-pass' as ModalType,
  icon: <QrCode size={16} />
}, {
  id: 'sm-4',
  label: 'Deliveries',
  modal: 'delivery' as ModalType,
  icon: <Truck size={16} />
}, {
  id: 'sm-5',
  label: 'Utility Bills',
  modal: 'utility-bills' as ModalType,
  icon: <Receipt size={16} />
}, {
  id: 'sm-6',
  label: 'Documents',
  modal: 'documents' as ModalType,
  icon: <FileText size={16} />
}];
const PAYMENT_METHODS_DATA = [{
  id: 'card' as PaymentMethod,
  label: 'Card',
  sub: 'Credit or Debit',
  icon: <CreditCard size={18} />
}, {
  id: 'apple-pay' as PaymentMethod,
  label: 'Apple Pay',
  sub: 'Touch ID',
  icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.82-1.31.05-2.3-1.32-2.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.47.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg>
}, {
  id: 'samsung-pay' as PaymentMethod,
  label: 'Samsung Pay',
  sub: 'NFC / MST',
  icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M16.5 3h-9A4.5 4.5 0 003 7.5v9A4.5 4.5 0 007.5 21h9a4.5 4.5 0 004.5-4.5v-9A4.5 4.5 0 0016.5 3zm-4.25 13.25a.75.75 0 01-1.5 0v-5.5a.75.75 0 011.5 0v.75z" /></svg>
}];
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 16
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      delay: i * 0.07,
      ease: [0.22, 1, 0.36, 1]
    }
  }),
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.2
    }
  }
};
const fadeIn = {
  hidden: {
    opacity: 0,
    y: 10
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: {
      duration: 0.18
    }
  }
};
const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.92
  },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.35,
      delay: i * 0.06,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};
const slideInLeft = {
  hidden: {
    opacity: 0,
    x: -18
  },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.34,
      delay: i * 0.065,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};
const DarkModeToggle = ({
  isDark,
  onToggle
}: {
  isDark: boolean;
  onToggle: () => void;
}) => {
  const C = isDark ? DARK : LIGHT;
  return <motion.button onClick={onToggle} className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full overflow-hidden" style={{
    border: `1px solid ${C.goldBorder}`,
    background: isDark ? C.elevated : C.bg
  }} whileTap={{
    scale: 0.92
  }} transition={{
    duration: 0.15
  }}>
    <motion.div className="absolute inset-0" animate={{
      background: isDark ? 'rgba(212,175,106,0.12)' : 'rgba(184,146,74,0.05)'
    }} transition={{
      duration: 0.4
    }} />
    <motion.div animate={{
      rotate: isDark ? 0 : 180,
      scale: isDark ? 1 : 0.8,
      opacity: isDark ? 1 : 0
    }} transition={{
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1]
    }} className="relative z-10" style={{
      color: C.gold
    }}><Moon size={13} strokeWidth={1.8} /></motion.div>
    <motion.div animate={{
      rotate: isDark ? -180 : 0,
      scale: isDark ? 0.8 : 1,
      opacity: isDark ? 0 : 1
    }} transition={{
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1]
    }} className="relative z-10" style={{
      color: C.gold
    }}><Sun size={13} strokeWidth={1.8} /></motion.div>
    <motion.span className="relative z-10 text-[10px] font-semibold tracking-wider" style={{
      fontFamily: SANS,
      color: C.gold
    }}>{isDark ? 'Dark' : 'Light'}</motion.span>
  </motion.button>;
};
const PollOption = ({
  opt,
  pollId,
  voted,
  onVote,
  index,
  C
}: {
  opt: string;
  pollId: string;
  voted: string | undefined;
  onVote: (pollId: string, opt: string) => void;
  index: number;
  C: typeof LIGHT;
}) => {
  const isSelected = voted === opt;
  const votePercent = voted ? isSelected ? 62 : index === 0 ? 28 : 10 : 0;
  return <motion.button onClick={() => onVote(pollId, opt)} className="w-full py-3 px-4 rounded-xl text-sm font-medium text-left relative overflow-hidden" style={{
    border: `1px solid ${isSelected ? C.goldBorder : C.border}`,
    color: isSelected ? C.gold : C.umber,
    fontFamily: SANS,
    background: C.bg
  }} whileTap={{
    scale: 0.985
  }} animate={{
    borderColor: isSelected ? C.goldBorder : C.border,
    color: isSelected ? C.gold : C.umber,
    background: C.bg
  }} transition={{
    duration: 0.3
  }}>
    {voted && <motion.div className="absolute inset-y-0 left-0 rounded-xl" initial={{
      width: 0
    }} animate={{
      width: `${votePercent}%`
    }} transition={{
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.05
    }} style={{
      background: isSelected ? C.goldBg : C.elevated,
      zIndex: 0
    }} />}
    <span className="relative z-10 flex justify-between items-center w-full">
      <span>{opt}</span>
      <span className="flex items-center gap-2">
        {voted && <motion.span initial={{
          opacity: 0,
          x: 8
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.3,
          delay: 0.2
        }} className="text-[11px] font-semibold" style={{
          color: isSelected ? C.gold : C.sienna
        }}>{votePercent}%</motion.span>}
        {isSelected && <motion.span initial={{
          scale: 0
        }} animate={{
          scale: 1
        }} transition={{
          type: 'spring',
          stiffness: 300,
          damping: 18
        }}><CheckCircle2 size={15} style={{
            color: C.gold
          }} /></motion.span>}
      </span>
    </span>
  </motion.button>;
};
export const PropertyManagementApp = () => {
  const [isDark, setIsDark] = useState(false);
  const C = isDark ? DARK : LIGHT;
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [votedPolls, setVotedPolls] = useState<Record<string, string>>({});
  const [joinedEvents, setJoinedEvents] = useState<Record<string, boolean>>({
    'evt-2': true
  });
  const [selectedRequestCategory, setSelectedRequestCategory] = useState<string | null>(null);
  const [requestDesc, setRequestDesc] = useState('');
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState('');
  const [expandedHelp, setExpandedHelp] = useState<string | null>(null);
  const [bookedAmenities, setBookedAmenities] = useState<Record<string, boolean>>({});
  const [selectedAmenity, setSelectedAmenity] = useState<Amenity | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorDate, setVisitorDate] = useState('');
  const [passCreated, setPassCreated] = useState(false);
  const [selectedDocCategory, setSelectedDocCategory] = useState<string>('All');
  const [viewingDocument, setViewingDocument] = useState<Document | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>(NOTIFICATIONS_DATA);
  const [profileName, setProfileName] = useState('Sarah Jenkins');
  const [profileEmail, setProfileEmail] = useState('sarah.jenkins@email.com');
  const [profilePhone, setProfilePhone] = useState('+1 (555) 234-7890');
  const [profileDob, setProfileDob] = useState('1992-06-14');
  const [profileEmergencyName, setProfileEmergencyName] = useState('David Jenkins');
  const [profileEmergencyPhone, setProfileEmergencyPhone] = useState('+1 (555) 987-6543');
  const [editingPersonal, setEditingPersonal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(false);
  const [parkingSpot, setParkingSpot] = useState('P-24 (Level B1)');
  const [vehiclePlate, setVehiclePlate] = useState('CA-7842-XZ');
  const [vehicleModel, setVehicleModel] = useState('Tesla Model 3 (White)');
  const [notifRent, setNotifRent] = useState(true);
  const [notifMaintenance, setNotifMaintenance] = useState(true);
  const [notifCommunity, setNotifCommunity] = useState(false);
  const [notifEvents, setNotifEvents] = useState(true);
  const [biometricLogin, setBiometricLogin] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [activePropertyId, setActivePropertyId] = useState<string>('prop-1');
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [requestFilterTab, setRequestFilterTab] = useState<'All' | 'In Progress' | 'Pending' | 'Completed'>('All');
  const [selectedPayment, setSelectedPayment] = useState<PaymentRecord | null>(null);
  const [paymentHistoryFilter, setPaymentHistoryFilter] = useState<'All' | 'Paid' | 'Pending'>('All');
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [noticeFilter, setNoticeFilter] = useState<'All' | 'Urgent' | 'General' | 'Event'>('All');
  const activeProperty = properties.find(p => p.id === activePropertyId) ?? properties[0];
  const handleSwitchProperty = (propId: string) => {
    setActivePropertyId(propId);
    setProperties(prev => prev.map(p => ({
      ...p,
      isCurrent: p.id === propId
    })));
    setActiveModal(null);
  };
  const handleVote = (pollId: string, option: string) => setVotedPolls(prev => ({
    ...prev,
    [pollId]: option
  }));
  const handleJoinEvent = (eventId: string) => setJoinedEvents(prev => ({
    ...prev,
    [eventId]: !prev[eventId]
  }));
  const handleSubmitRequest = () => {
    if (selectedRequestCategory) setRequestSubmitted(true);
  };
  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg: ChatMessage = {
      id: `cm-${Date.now()}`,
      sender: 'user',
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');
    setTimeout(() => {
      const reply: ChatMessage = {
        id: `cm-reply-${Date.now()}`,
        sender: 'admin',
        text: 'Thank you for reaching out. Our concierge team will follow up shortly.',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      setChatMessages(prev => [...prev, reply]);
    }, 1200);
  };
  const openModal = (modal: ModalType) => {
    setIsMenuOpen(false);
    setActiveModal(modal);
  };
  const closeModal = () => {
    setActiveModal(null);
    setRequestSubmitted(false);
    setSelectedRequestCategory(null);
    setRequestDesc('');
    setEditingPersonal(false);
    setEditingAddress(false);
    setPassCreated(false);
    setVisitorName('');
    setVisitorDate('');
    setPaymentMethod('card');
    setCardNumber('');
    setCardName('');
    setCardExpiry('');
    setCardCvv('');
    setPaymentProcessing(false);
    setPaymentSuccess(false);
    setViewingDocument(null);
    setSelectedAmenity(null);
    setSelectedSlot(null);
    setBookingConfirmed(false);
    setSelectedRequest(null);
    setSelectedPayment(null);
    setSelectedNotice(null);
  };
  const unreadCount = notifications.filter(n => !n.read).length;
  const handleMarkAllRead = () => setNotifications(prev => prev.map(n => ({
    ...n,
    read: true
  })));
  const handleMarkRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? {
    ...n,
    read: true
  } : n));
  const inputStyle: React.CSSProperties = {
    background: C.bg,
    border: `1px solid ${C.border}`,
    fontFamily: SANS,
    color: C.espresso,
    borderRadius: '12px',
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    outline: 'none',
    transition: 'background 0.4s, border-color 0.4s, color 0.4s'
  };
  const cardStyle: React.CSSProperties = {
    background: C.card,
    border: `1px solid ${C.border}`,
    boxShadow: C.cardShadow,
    transition: 'background 0.4s, border-color 0.4s'
  };
  const eventCategoryInfo: Record<string, {
    bg: string;
    color: string;
    border: string;
  }> = {
    Social: {
      bg: C.violetBg,
      color: C.violetText,
      border: C.violetBorder
    },
    Fitness: {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    },
    Meeting: {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    },
    Maintenance: {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    }
  };
  const QUICK_ACTIONS = [{
    id: 'qa-chat',
    icon: <MessageSquare size={19} />,
    label: 'Chat',
    bg: C.skyBg,
    color: C.skyText,
    border: C.skyBorder,
    action: () => openModal('chat')
  }, {
    id: 'qa-events',
    icon: <Calendar size={19} />,
    label: 'Events',
    bg: C.violetBg,
    color: C.violetText,
    border: C.violetBorder,
    action: () => openModal('events')
  }, {
    id: 'qa-help',
    icon: <HelpCircle size={19} />,
    label: 'Help',
    bg: C.amberBg,
    color: C.amberText,
    border: C.amberBorder,
    action: () => openModal('help')
  }, {
    id: 'qa-request',
    icon: <Plus size={19} />,
    label: 'Request',
    bg: C.emeraldBg,
    color: C.emeraldText,
    border: C.emeraldBorder,
    action: () => openModal('new-request')
  }] as {
    id: string;
    icon: React.ReactNode;
    label: string;
    bg: string;
    color: string;
    border: string;
    action: () => void;
  }[];
  const PBadge = ({
    variant,
    children
  }: {
    variant: 'urgent' | 'general' | 'event' | 'pending' | 'completed' | 'inprogress';
    children: React.ReactNode;
  }) => {
    const styles: Record<string, {
      bg: string;
      color: string;
      border: string;
    }> = {
      urgent: {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      },
      general: {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      },
      event: {
        bg: C.violetBg,
        color: C.violetText,
        border: C.violetBorder
      },
      pending: {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      },
      completed: {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      },
      inprogress: {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      }
    };
    const s = styles[variant];
    return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border" style={{
      background: s.bg,
      color: s.color,
      borderColor: s.border,
      fontFamily: SANS,
      transition: 'background 0.4s, color 0.4s, border-color 0.4s'
    }}>{children}</span>;
  };
  const GoldBtn = ({
    children,
    onClick,
    className,
    style,
    disabled
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    style?: React.CSSProperties;
    disabled?: boolean;
  }) => <button onClick={onClick} disabled={disabled} className={cn('px-5 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all active:scale-[0.97]', className)} style={{
    background: goldGrad,
    color: '#FAF7F2',
    fontFamily: SANS,
    letterSpacing: '0.03em',
    ...style
  }}>{children}</button>;
  const OutlineBtn = ({
    children,
    onClick
  }: {
    children: React.ReactNode;
    onClick?: () => void;
  }) => <button onClick={onClick} className="px-5 py-2.5 rounded-xl text-xs font-semibold tracking-widest uppercase transition-all active:scale-[0.97]" style={{
    border: `1px solid ${C.gold}`,
    color: C.gold,
    background: 'transparent',
    letterSpacing: '0.08em',
    fontFamily: SANS
  }}>{children}</button>;
  const Divider = () => <div className="h-px w-full" style={{
    background: C.border,
    transition: 'background 0.4s'
  }} />;
  const BottomSheet = ({
    open,
    onClose,
    title,
    children
  }: {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
  }) => <AnimatePresence>
      {open && <div className="fixed inset-0 z-50 flex items-end justify-center max-w-md mx-auto">
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} className="absolute inset-0 backdrop-blur-sm" style={{
        background: C.overlayBg
      }} />
        <motion.div initial={{
        y: '100%'
      }} animate={{
        y: 0
      }} exit={{
        y: '100%'
      }} transition={{
        type: 'spring',
        damping: 32,
        stiffness: 300
      }} className="relative w-full rounded-t-3xl max-h-[92vh] flex flex-col overflow-hidden" style={{
        background: C.sheetBg,
        borderTop: `1px solid ${C.border}`,
        boxShadow: isDark ? '0 -8px 40px rgba(0,0,0,0.5)' : '0 -8px 40px rgba(44,36,32,0.12)',
        transition: 'background 0.4s, border-color 0.4s'
      }}>
          <div className="flex justify-center pt-3 pb-1 flex-shrink-0"><div className="w-10 h-1 rounded-full" style={{
            background: C.border
          }} /></div>
          {title && <div className="flex items-center justify-between px-6 pt-3 pb-4 flex-shrink-0" style={{
          borderBottom: `1px solid ${C.borderLight}`
        }}>
            <h2 className="text-lg font-semibold" style={{
            fontFamily: SERIF,
            color: C.espresso,
            letterSpacing: '-0.01em',
            transition: 'color 0.4s'
          }}>{title}</h2>
            <button onClick={onClose} className="p-2 rounded-full transition-colors" style={{
            background: C.elevated,
            color: C.umber
          }}><X size={16} /></button>
          </div>}
          <div className="overflow-y-auto flex-1">{children}</div>
        </motion.div>
      </div>}
    </AnimatePresence>;
  const getPropertyStatusStyle = (status: PropertyStatus) => {
    if (status === 'Active') return {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    };
    if (status === 'Expiring Soon') return {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    };
    if (status === 'Pending') return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
    return {
      bg: C.violetBg,
      color: C.violetText,
      border: C.violetBorder
    };
  };
  const renderPropertyListingsModal = () => {
    const totalRent = properties.filter(p => p.status === 'Active' || p.status === 'Expiring Soon').reduce((acc, p) => acc + parseFloat(p.rent.replace(/[AED ,]/g, '')), 0);
    const summaryStats = [{
      id: 'ps-1',
      label: 'Total Properties',
      value: `${properties.length}`,
      icon: <Building2 size={15} />,
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    }, {
      id: 'ps-2',
      label: 'Active Leases',
      value: `${properties.filter(p => p.status === 'Active').length}`,
      icon: <CheckCircle2 size={15} />,
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    }, {
      id: 'ps-3',
      label: 'Monthly Outflow',
      value: `AED ${(totalRent / 1000).toFixed(1)}k`,
      icon: <CreditCard size={15} />,
      bg: C.goldBg,
      color: C.gold,
      border: C.goldBorder
    }];
    return <BottomSheet open={activeModal === 'property-listings'} onClose={closeModal} title="My Properties">
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-3 gap-2.5">
          {summaryStats.map(stat => <div key={stat.id} className="rounded-2xl p-3.5 text-center border" style={{
            background: stat.bg,
            borderColor: stat.border,
            transition: 'background 0.4s'
          }}>
            <div className="flex justify-center mb-1" style={{
              color: stat.color
            }}>{stat.icon}</div>
            <p className="text-lg font-bold" style={{
              fontFamily: SERIF,
              color: stat.color
            }}>{stat.value}</p>
            <p className="text-[10px] font-medium leading-tight mt-0.5" style={{
              color: stat.color,
              fontFamily: SANS
            }}>{stat.label}</p>
          </div>)}
        </div>
        <div className="space-y-4">
          {properties.map((prop, i) => {
            const st = getPropertyStatusStyle(prop.status);
            const isCurrent = prop.id === activePropertyId;
            return <motion.div key={prop.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl overflow-hidden" style={isCurrent ? {
              border: `1.5px solid ${C.gold}`,
              boxShadow: `0 4px 20px ${isDark ? 'rgba(212,175,106,0.12)' : 'rgba(184,146,74,0.18)'}`,
              transition: 'all 0.4s'
            } : {
              ...cardStyle
            }}>
              <div className="relative h-36 overflow-hidden">
                <img src={prop.image} alt={`${prop.name} property`} className="w-full h-full object-cover" style={{
                  transition: 'transform 0.4s'
                }} />
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.55) 100%)'
                }} />
                {isCurrent && <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide" style={{
                  background: goldGrad,
                  color: '#FAF7F2',
                  fontFamily: SANS
                }}><span>● Active</span></div>}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold border" style={{
                  background: st.bg,
                  color: st.color,
                  borderColor: st.border,
                  fontFamily: SANS,
                  backdropFilter: 'blur(8px)'
                }}>{prop.status}</div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white font-bold text-base leading-tight" style={{
                    fontFamily: SERIF,
                    textShadow: '0 1px 4px rgba(0,0,0,0.4)'
                  }}>{prop.name}</p>
                  <p className="text-white/80 text-xs mt-0.5" style={{
                    fontFamily: SANS
                  }}>{prop.unit} · {prop.type}</p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1.5 mb-3" style={{
                  color: C.sienna
                }}><MapPin size={11} /><span className="text-xs" style={{
                    fontFamily: SANS
                  }}>{prop.address}, {prop.city}</span></div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[{
                    id: `pd-${prop.id}-1`,
                    label: 'Rent',
                    value: prop.rent
                  }, {
                    id: `pd-${prop.id}-2`,
                    label: 'Sqft',
                    value: prop.sqft
                  }, {
                    id: `pd-${prop.id}-3`,
                    label: 'Lease Ends',
                    value: prop.leaseEnd === '—' ? 'Available' : prop.leaseEnd.split(',')[0]
                  }].map(detail => <div key={detail.id} className="rounded-xl p-2.5 text-center" style={{
                    background: C.elevated,
                    transition: 'background 0.4s'
                  }}>
                    <p className="text-base font-bold" style={{
                      fontFamily: SERIF,
                      color: C.gold
                    }}>{detail.value}</p>
                    <p className="text-[11px] font-medium mt-0.5" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>{detail.label}</p>
                  </div>)}
                </div>
                <div className="flex items-center gap-2 mb-4">
                  {[{
                    id: `feat-${prop.id}-1`,
                    val: `${prop.beds} Bed`
                  }, {
                    id: `feat-${prop.id}-2`,
                    val: `${prop.baths} Bath`
                  }, {
                    id: `feat-${prop.id}-3`,
                    val: prop.floor
                  }].map(feat => <span key={feat.id} className="text-[10px] font-medium px-2.5 py-1 rounded-full" style={{
                    background: C.elevated,
                    color: C.umber,
                    border: `1px solid ${C.border}`,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{feat.val}</span>)}
                </div>
                {isCurrent ? <div className="flex items-center justify-center gap-2 py-2.5 rounded-xl" style={{
                  background: C.emeraldBg,
                  border: `1px solid ${C.emeraldBorder}`
                }}>
                  <CheckCircle2 size={14} style={{
                    color: C.emeraldText
                  }} />
                  <span className="text-xs font-semibold" style={{
                    color: C.emeraldText,
                    fontFamily: SANS
                  }}>Currently Managing This Property</span>
                </div> : prop.status === 'Available' ? <button onClick={() => handleSwitchProperty(prop.id)} className="w-full py-2.5 rounded-xl text-sm font-semibold tracking-wide" style={{
                  background: goldGrad,
                  color: '#FAF7F2',
                  fontFamily: SANS
                }}>Activate & Manage</button> : <button onClick={() => handleSwitchProperty(prop.id)} className="w-full py-2.5 rounded-xl text-sm font-semibold" style={{
                  border: `1px solid ${C.gold}`,
                  color: C.gold,
                  background: 'transparent',
                  fontFamily: SANS,
                  transition: 'all 0.3s'
                }}>Switch to This Property</button>}
              </div>
            </motion.div>;
          })}
        </div>
        <button className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl border-2 border-dashed transition-all" style={{
          borderColor: C.goldBorder,
          color: C.gold,
          background: C.goldBg,
          fontFamily: SANS
        }}>
          <Plus size={16} /><span className="text-sm font-semibold tracking-wide">Add New Property</span>
        </button>
      </div>
    </BottomSheet>;
  };
  const renderHome = () => <motion.div key="home" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-6 pb-28">
    <section className="px-5 pt-7">
      <motion.div initial={{
        opacity: 0,
        y: 12
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1]
      }}>
        <p className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-1" style={{
          color: C.gold,
          fontFamily: SANS
        }}>Welcome back</p>
        <h1 className="text-[28px] font-bold leading-tight" style={{
          fontFamily: SERIF,
          color: C.espresso,
          letterSpacing: '-0.01em',
          transition: 'color 0.4s'
        }}>Sarah Jenkins</h1>
        <motion.button onClick={() => openModal('property-listings')} className="flex items-center gap-1.5 mt-1.5 px-3 py-1.5 rounded-full" style={{
          background: C.goldBg,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }} whileTap={{
          scale: 0.95
        }}>
          <Building2 size={11} style={{
            color: C.gold
          }} />
          <span className="text-[11px] font-semibold" style={{
            color: C.gold,
            fontFamily: SANS
          }}>{activeProperty.unit} · {activeProperty.name}</span>
          <ChevronDown size={10} style={{
            color: C.gold
          }} />
        </motion.button>
      </motion.div>
    </section>
    <section className="px-5">
      <motion.div className="rounded-3xl p-6 relative overflow-hidden" style={{
        background: C.heroGrad,
        border: `1px solid ${C.goldBorder}`,
        boxShadow: isDark ? '0 4px 20px rgba(0,0,0,0.4)' : '0 4px 20px rgba(184,146,74,0.15)',
        transition: 'background 0.4s, border-color 0.4s'
      }} initial={{
        opacity: 0,
        y: 20,
        scale: 0.97
      }} animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }} transition={{
        duration: 0.45,
        delay: 0.08,
        ease: [0.22, 1, 0.36, 1]
      }}>
        <div className="absolute top-0 left-8 right-8 h-px" style={{
          background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.4), transparent)'
        }} />
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full" style={{
          background: 'radial-gradient(circle, rgba(212,175,106,0.10) 0%, transparent 70%)'
        }} />
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-5">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-0.5" style={{
                color: C.umber,
                fontFamily: SANS
              }}>Outstanding Balance</p>
              <motion.p className="text-xs font-medium" style={{
                color: C.gold,
                fontFamily: SANS
              }} animate={{
                opacity: [0.7, 1, 0.7]
              }} transition={{
                duration: 2.4,
                repeat: Infinity
              }}>Due in 3 days</motion.p>
            </div>
            <div className="p-2.5 rounded-xl" style={{
              background: 'rgba(212,175,106,0.1)',
              border: 'rgba(212,175,106,0.2)'
            }}><CreditCard size={17} style={{
                color: C.gold
              }} /></div>
          </div>
          <motion.h2 className="text-5xl font-bold mb-1 tracking-tight" style={{
            fontFamily: SERIF,
            color: C.espresso,
            transition: 'color 0.4s'
          }} initial={{
            opacity: 0,
            x: -12
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.42,
            delay: 0.18,
            ease: [0.22, 1, 0.36, 1]
          }}>
            {activeProperty.rent.split('.')[0]}<span className="text-2xl font-medium" style={{
              color: C.umber
            }}>.00</span>
          </motion.h2>
          <p className="text-xs mb-6" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>October 2023 · {activeProperty.unit}</p>
          <motion.button onClick={() => setActiveTab('payments')} className="w-full font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm" style={{
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS,
            letterSpacing: '0.05em'
          }} whileTap={{
            scale: 0.97
          }} whileHover={{
            scale: 1.01,
            boxShadow: '0 4px 20px rgba(184,146,74,0.35)'
          }} transition={{
            duration: 0.15
          }}>
            <span>Pay Rent Now</span>
            <motion.span animate={{
              x: [0, 3, 0]
            }} transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 1
            }}><ChevronRight size={15} strokeWidth={2.5} /></motion.span>
          </motion.button>
        </div>
      </motion.div>
    </section>
    <section className="px-5">
      <motion.div className="rounded-2xl overflow-hidden" style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        boxShadow: C.cardShadow,
        transition: 'background 0.4s, border-color 0.4s'
      }} initial={{
        opacity: 0,
        y: 14
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.38,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1]
      }}>
        <div className="px-4 pt-4 pb-3" style={{
          borderBottom: `1px solid ${C.borderLight}`
        }}>
          <div className="flex items-center gap-2.5">
            <div className="w-1 h-5 rounded-full flex-shrink-0" style={{
              background: goldGrad
            }} />
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase" style={{
              fontFamily: SANS,
              color: C.espresso,
              letterSpacing: '0.18em',
              transition: 'color 0.4s'
            }}>Quick Access</h3>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-1 p-4">
          {QUICK_ACTIONS.map((action, i) => <motion.button key={action.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" onClick={action.action} className="flex flex-col items-center gap-2" whileTap={{
            scale: 0.88
          }} whileHover={{
            scale: 1.06
          }}>
            <motion.div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{
              background: action.bg,
              border: `1px solid ${action.border}`,
              color: action.color,
              transition: 'background 0.4s, color 0.4s'
            }} whileHover={{
              boxShadow: `0 4px 16px ${action.color}30`
            }} transition={{
              duration: 0.2
            }}>{action.icon}</motion.div>
            <span className="text-[10px] font-medium text-center leading-tight tracking-wide uppercase" style={{
              color: C.umber,
              fontFamily: SANS,
              transition: 'color 0.4s'
            }}>{action.label}</span>
          </motion.button>)}
        </div>
      </motion.div>
    </section>
    <section className="px-5">
      <motion.div className="rounded-2xl overflow-hidden" style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        boxShadow: C.cardShadow,
        transition: 'background 0.4s, border-color 0.4s'
      }} initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.3,
        delay: 0.28
      }}>
        <div className="px-4 pt-4 pb-3 flex items-center justify-between" style={{
          borderBottom: `1px solid ${C.borderLight}`
        }}>
          <div className="flex items-center gap-2.5">
            <div className="w-1 h-5 rounded-full flex-shrink-0" style={{
              background: goldGrad
            }} />
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase" style={{
              fontFamily: SANS,
              color: C.espresso,
              letterSpacing: '0.18em',
              transition: 'color 0.4s'
            }}>Recent Notices</h3>
          </div>
          <motion.button onClick={() => openModal('notices')} className="text-[10px] font-semibold tracking-[0.12em] uppercase" style={{
            color: C.gold,
            fontFamily: SANS
          }} whileTap={{
            scale: 0.93
          }} whileHover={{
            opacity: 0.75
          }}>View All</motion.button>
        </div>
        <div className="divide-y" style={{
          borderColor: C.borderLight
        }}>
          {NOTICES.map((notice, i) => <motion.div key={notice.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" exit="exit" className="px-4 py-3.5 flex gap-3.5" style={{
            borderBottom: i < NOTICES.length - 1 ? `1px solid ${C.borderLight}` : 'none'
          }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{
              background: notice.category === 'Urgent' ? C.roseBg : notice.category === 'Event' ? C.violetBg : C.skyBg,
              color: notice.category === 'Urgent' ? C.roseText : notice.category === 'Event' ? C.violetText : C.skyText,
              border: `1px solid ${notice.category === 'Urgent' ? C.roseBorder : notice.category === 'Event' ? C.violetBorder : C.skyBorder}`,
              transition: 'background 0.4s, color 0.4s'
            }}>
              {notice.category === 'Urgent' ? <AlertCircle size={17} /> : notice.category === 'Event' ? <Calendar size={17} /> : <Info size={17} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-0.5">
                <h4 className="font-semibold truncate pr-2 text-sm" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>{notice.title}</h4>
                <PBadge variant={notice.category.toLowerCase() as 'urgent' | 'general' | 'event'}>{notice.category}</PBadge>
              </div>
              <p className="text-xs line-clamp-1" style={{
                color: C.sienna,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{notice.description}</p>
              <p className="text-[10px] mt-1 opacity-60 text-right">{notice.date}</p>
            </div>
          </motion.div>)}
        </div>
      </motion.div>
    </section>
    <section className="px-5">
      <motion.div className="flex items-center justify-between mb-4" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.3,
        delay: 0.28
      }}>
        <p className="text-[10px] font-semibold tracking-[0.25em] uppercase" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Community Poll</p>
        <motion.button onClick={() => openModal('notices')} className="text-[11px] font-semibold tracking-wide uppercase" style={{
          color: C.gold,
          fontFamily: SANS,
          letterSpacing: '0.1em'
        }} whileTap={{
          scale: 0.93
        }} whileHover={{
          opacity: 0.75
        }}>View All</motion.button>
      </motion.div>
      <div className="space-y-2">
        {POLLS.map((poll, i) => <PollOption key={poll.id} opt={poll.question} pollId={poll.id} voted={votedPolls[poll.id]} onVote={handleVote} index={i} C={C} />)}
      </div>
    </section>
  </motion.div>;
  const renderPayments = () => {
    const filteredPayments = paymentHistoryFilter === 'All' ? PAYMENT_HISTORY : PAYMENT_HISTORY.filter(p => p.status === paymentHistoryFilter || paymentHistoryFilter === 'Pending' && p.status === 'Overdue');
    const paidCount = PAYMENT_HISTORY.filter(p => p.status === 'Paid').length;
    const pendingCount = PAYMENT_HISTORY.filter(p => p.status === 'Pending' || p.status === 'Overdue').length;
    const totalPaid = PAYMENT_HISTORY.filter(p => p.status === 'Paid').reduce((acc, p) => acc + parseFloat(p.amount.replace(/[AED ,]/g, '')), 0);
    const getPaymentStatusStyle = (status: PaymentRecord['status']) => {
      if (status === 'Paid') return {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      };
      if (status === 'Overdue') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      if (status === 'Processing') return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
      return {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      };
    };
    const getMethodIcon = (method?: string) => {
      if (method === 'Apple Pay') return <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.82-1.31.05-2.3-1.32-2.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.47.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg>;
      return <CreditCard size={14} />;
    };
    const payHistoryFilterTabs: Array<'All' | 'Paid' | 'Pending'> = ['All', 'Paid', 'Pending'];
    return <motion.div key="payments" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
      {/* Header */}
      <div className="px-5 pt-7 pb-5">
        <motion.h2 className="text-[28px] font-bold" style={{
          fontFamily: SERIF,
          color: C.espresso,
          letterSpacing: '-0.01em',
          transition: 'color 0.4s'
        }} initial={{
          opacity: 0,
          x: -10
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1]
        }}>
          Payments
        </motion.h2>
        <p className="text-xs mt-1" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>
          <span>Skyline Heights · Unit 402</span>
        </p>
      </div>

      {/* Outstanding balance hero card */}
      <div className="px-5 mb-5">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="rounded-3xl p-6 relative overflow-hidden" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.4)' : '0 4px 24px rgba(184,146,74,0.15)',
          transition: 'background 0.4s'
        }}>
          <div className="absolute top-0 left-8 right-8 h-px" style={{
            background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.4), transparent)'
          }} />
          <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(212,175,106,0.10) 0%, transparent 70%)'
          }} />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-0.5" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>Outstanding Balance</p>
                <motion.p className="text-xs font-medium" style={{
                  color: C.gold,
                  fontFamily: SANS
                }} animate={{
                  opacity: [0.7, 1, 0.7]
                }} transition={{
                  duration: 2.4,
                  repeat: Infinity
                }}>Due Oct 27, 2023 · 3 days left</motion.p>
              </div>
              <div className="p-2.5 rounded-xl" style={{
                background: 'rgba(212,175,106,0.12)',
                border: '1px solid rgba(212,175,106,0.2)'
              }}>
                <CreditCard size={17} style={{
                  color: C.gold
                }} />
              </div>
            </div>
            <p className="text-5xl font-bold mb-1 tracking-tight" style={{
              fontFamily: SERIF,
              color: C.espresso,
              transition: 'color 0.4s'
            }}>
              <span>AED 1,850</span><span className="text-2xl font-medium" style={{
                color: C.umber
              }}>.00</span>
            </p>
            <p className="text-xs mb-5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>October 2023 · Base AED 1,700 + Maintenance AED 150</p>
            <motion.button onClick={() => openModal('make-payment')} className="w-full font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS,
              letterSpacing: '0.05em'
            }} whileTap={{
              scale: 0.97
            }} whileHover={{
              scale: 1.01,
              boxShadow: '0 4px 20px rgba(184,146,74,0.35)'
            }} transition={{
              duration: 0.15
            }}>
              <span>Pay Now</span>
              <motion.span animate={{
                x: [0, 3, 0]
              }} transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 1
              }}><ChevronRight size={15} strokeWidth={2.5} /></motion.span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Summary stats row */}
      <div className="px-5 mb-5">
        <div className="grid grid-cols-3 gap-2.5">
          {[{
            id: 'psum-1',
            label: 'Paid',
            value: `${paidCount}`,
            sub: 'on time',
            bg: C.emeraldBg,
            color: C.emeraldText,
            border: C.emeraldBorder
          }, {
            id: 'psum-2',
            label: 'Pending',
            value: `${pendingCount}`,
            sub: 'this month',
            bg: C.amberBg,
            color: C.amberText,
            border: C.amberBorder
          }, {
            id: 'psum-3',
            label: 'Total Paid',
            value: `${(totalPaid / 1000).toFixed(1)}k`,
            sub: 'AED this year',
            bg: C.goldBg,
            color: C.gold,
            border: C.goldBorder
          }].map((stat, i) => <motion.div key={stat.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" className="rounded-2xl p-3.5 text-center border" style={{
            background: stat.bg,
            borderColor: stat.border,
            transition: 'background 0.4s'
          }}>
            <p className="text-xl font-bold" style={{
              fontFamily: SERIF,
              color: stat.color
            }}>{stat.value}</p>
            <p className="text-[11px] font-semibold mt-0.5 tracking-wide uppercase" style={{
              color: stat.color,
              fontFamily: SANS
            }}>{stat.label}</p>
            <p className="text-[10px] mt-0.5" style={{
              color: stat.color,
              fontFamily: SANS,
              opacity: 0.7
            }}>{stat.sub}</p>
          </motion.div>)}
        </div>
      </div>

      {/* History section header + filter tabs */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Payment History</p>
          <span className="text-[10px] font-medium" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>{PAYMENT_HISTORY.length} transactions</span>
        </div>
        <div className="flex gap-2">
          {payHistoryFilterTabs.map(tab => <button key={tab} onClick={() => setPaymentHistoryFilter(tab)} className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all tracking-wide" style={paymentHistoryFilter === tab ? {
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          } : {
            background: C.card,
            color: C.umber,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'background 0.4s'
          }}>{tab}</button>)}
        </div>
      </div>

      {/* Payment history list */}
      <div className="px-5 space-y-3">
        {filteredPayments.map((payment, i) => {
          const st = getPaymentStatusStyle(payment.status);
          const isPending = payment.status === 'Pending' || payment.status === 'Overdue';
          return <motion.button key={payment.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
            setSelectedPayment(payment);
            openModal('payment-detail');
          }} className="w-full text-left rounded-2xl overflow-hidden" style={cardStyle} whileTap={{
            scale: 0.985
          }}>
            <div className="p-4">
              <div className="flex items-start gap-3.5">
                {/* Left icon */}
                <div className="p-2.5 rounded-xl flex-shrink-0" style={{
                  background: isPending ? C.amberBg : C.emeraldBg,
                  color: isPending ? C.amberText : C.emeraldText,
                  border: `1px solid ${isPending ? C.amberBorder : C.emeraldBorder}`,
                  transition: 'background 0.4s'
                }}>
                  {isPending ? <Clock size={16} /> : <CheckCircle2 size={16} />}
                </div>
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm" style={{
                        color: C.espresso,
                        fontFamily: SERIF,
                        transition: 'color 0.4s'
                      }}>
                        <span>{payment.month}</span><span> {payment.year}</span>
                      </h4>
                      <p className="text-[10px] font-medium mt-0.5" style={{
                        color: C.sienna,
                        fontFamily: SANS
                      }}>
                        <span>{payment.property}</span><span> · </span><span>{payment.unit}</span>
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold" style={{
                        color: C.espresso,
                        fontFamily: SANS,
                        transition: 'color 0.4s'
                      }}>{payment.amount}</p>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border inline-block mt-0.5" style={{
                        background: st.bg,
                        color: st.color,
                        borderColor: st.border,
                        fontFamily: SANS
                      }}>{payment.status}</span>
                    </div>
                  </div>
                  {/* Footer meta */}
                  <div className="flex items-center justify-between pt-2.5" style={{
                    borderTop: `1px solid ${C.borderLight}`
                  }}>
                    <div className="flex items-center gap-1.5">
                      {payment.method ? <div className="flex items-center gap-1.5 px-2 py-1 rounded-full" style={{
                        background: C.elevated,
                        color: C.umber,
                        border: `1px solid ${C.border}`,
                        transition: 'background 0.4s'
                      }}>
                        <span style={{
                          color: C.gold
                        }}>{getMethodIcon(payment.method)}</span>
                        <span className="text-[10px] font-semibold" style={{
                          fontFamily: SANS
                        }}>
                          {payment.method === 'Apple Pay' ? 'Apple Pay' : <span>{payment.method}<span> ••{payment.methodLast4?.slice(-2)}</span></span>}
                        </span>
                      </div> : <div className="flex items-center gap-1.5" style={{
                        color: C.sienna
                      }}>
                        <AlertCircle size={10} />
                        <span className="text-[10px]" style={{
                          fontFamily: SANS
                        }}>Due {payment.dueDate}</span>
                      </div>}
                    </div>
                    <div className="flex items-center gap-1.5">
                      {payment.paidDate && <div className="flex items-center gap-1" style={{
                        color: C.sienna
                      }}>
                        <Clock size={9} />
                        <span className="text-[10px]" style={{
                          fontFamily: SANS
                        }}>{payment.paidDate}</span>
                      </div>}
                      <ChevronRight size={13} style={{
                        color: C.sienna,
                        opacity: 0.4
                      }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.button>;
        })}
      </div>

      {/* Pay on time reminder banner */}
      <div className="px-5 mt-6">
        <motion.div className="rounded-2xl p-4 flex items-center gap-3" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }} initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          duration: 0.35,
          delay: 0.3
        }}>
          <div className="p-2 rounded-xl flex-shrink-0" style={{
            background: C.goldBg,
            color: C.gold,
            border: `1px solid ${C.goldBorder}`
          }}>
            <Star size={14} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>Excellent payment record</p>
            <p className="text-xs mt-0.5" style={{
              color: C.umber,
              fontFamily: SANS
            }}>
              <span style={{
                color: C.gold,
                fontWeight: 600
              }}>{paidCount} months</span><span> paid on time · Tenant score </span><span style={{
                color: C.gold,
                fontWeight: 600
              }}>4.9★</span>
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>;
  };
  const renderRequests = () => {
    const filterTabs: Array<'All' | 'In Progress' | 'Pending' | 'Completed'> = ['All', 'In Progress', 'Pending', 'Completed'];
    const filteredRequests = requestFilterTab === 'All' ? REQUESTS : REQUESTS.filter(r => r.status === requestFilterTab);
    const reqStats = [{
      id: 'rs-1',
      label: 'Active',
      count: REQUESTS.filter(r => r.status === 'In Progress').length,
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    }, {
      id: 'rs-2',
      label: 'Pending',
      count: REQUESTS.filter(r => r.status === 'Pending').length,
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    }, {
      id: 'rs-3',
      label: 'Done',
      count: REQUESTS.filter(r => r.status === 'Completed').length,
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    }];
    const getCategoryIcon = (cat: string) => {
      if (cat === 'Electrical') return <Zap size={16} />;
      if (cat === 'Plumbing') return <Droplets size={16} />;
      if (cat === 'Security') return <ShieldCheck size={16} />;
      if (cat === 'Internet') return <WifiOff size={16} />;
      return <Wrench size={16} />;
    };
    const getCategoryColors = (cat: string) => {
      if (cat === 'Electrical') return {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      };
      if (cat === 'Plumbing') return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
      if (cat === 'Security') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      if (cat === 'Internet') return {
        bg: C.violetBg,
        color: C.violetText,
        border: C.violetBorder
      };
      return {
        bg: C.goldBg,
        color: C.gold,
        border: C.goldBorder
      };
    };
    const getStatusStyle = (status: Request['status']) => {
      if (status === 'In Progress') return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
      if (status === 'Completed') return {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      };
      if (status === 'Cancelled') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      return {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      };
    };
    const getPriorityDot = (priority: Request['priority']) => {
      if (priority === 'High') return C.roseText;
      if (priority === 'Medium') return C.amberText;
      return C.emeraldText;
    };
    const getProgress = (req: Request) => {
      const done = req.timeline.filter(t => t.done).length;
      return Math.round(done / req.timeline.length * 100);
    };
    return <motion.div key="requests" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
        {/* Header */}
        <div className="px-5 pt-7 pb-5">
          <div className="flex items-center justify-between mb-1">
            <motion.h2 className="text-[28px] font-bold" style={{
            fontFamily: SERIF,
            color: C.espresso,
            letterSpacing: '-0.01em',
            transition: 'color 0.4s'
          }} initial={{
            opacity: 0,
            x: -10
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1]
          }}>
              Service Requests
            </motion.h2>
            <motion.button onClick={() => openModal('new-request')} className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide" style={{
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          }} whileTap={{
            scale: 0.88
          }} whileHover={{
            scale: 1.04
          }}>
              <Plus size={14} strokeWidth={2.5} />
              <span>New</span>
            </motion.button>
          </div>
          <p className="text-xs" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>
            <span>{REQUESTS.length} total requests</span>
            <span> · </span>
            <span style={{
            color: C.skyText
          }}>1 active</span>
          </p>
        </div>

        {/* Stats row */}
        <div className="px-5 mb-5">
          <div className="grid grid-cols-3 gap-2.5">
            {reqStats.map((stat, i) => <motion.button key={stat.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" onClick={() => setRequestFilterTab(stat.label === 'Done' ? 'Completed' : stat.label as 'In Progress' | 'Pending')} className="rounded-2xl p-4 text-center border" style={{
            background: stat.bg,
            borderColor: stat.border,
            transition: 'background 0.4s, box-shadow 0.2s',
            boxShadow: requestFilterTab === (stat.label === 'Done' ? 'Completed' : stat.label) ? `0 4px 16px ${stat.color}28` : 'none'
          }} whileTap={{
            scale: 0.96
          }}>
                <p className="text-2xl font-bold" style={{
              fontFamily: SERIF,
              color: stat.color
            }}>{stat.count}</p>
                <p className="text-[11px] font-semibold mt-0.5 tracking-wide uppercase" style={{
              color: stat.color,
              fontFamily: SANS
            }}>{stat.label}</p>
              </motion.button>)}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="px-5 mb-5">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filterTabs.map(tab => <button key={tab} onClick={() => setRequestFilterTab(tab)} className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all tracking-wide" style={requestFilterTab === tab ? {
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          } : {
            background: C.card,
            color: C.umber,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'background 0.4s'
          }}>{tab}</button>)}
          </div>
        </div>

        {/* Requests list */}
        <div className="px-5 space-y-4">
          {filteredRequests.length === 0 && <div className="flex flex-col items-center py-16 gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{
            background: C.elevated,
            color: C.sienna
          }}>
                <CheckCircle2 size={28} />
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm" style={{
              color: C.espresso,
              fontFamily: SERIF
            }}>No requests found</p>
                <p className="text-xs mt-1" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>No {requestFilterTab.toLowerCase()} requests at this time.</p>
              </div>
            </div>}
          {filteredRequests.map((req, i) => {
          const catColors = getCategoryColors(req.category);
          const statusStyle = getStatusStyle(req.status);
          const progress = getProgress(req);
          const priorityColor = getPriorityDot(req.priority);
          const nextStep = req.timeline.find(t => t.active);
          return <motion.button key={req.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
            setSelectedRequest(req);
            openModal('request-detail');
          }} className="w-full text-left rounded-3xl overflow-hidden" style={{
            ...cardStyle
          }} whileTap={{
            scale: 0.985
          }}>
                {/* Card top: category stripe + status */}
                <div className="px-4 pt-4 pb-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="p-2.5 rounded-xl flex-shrink-0" style={{
                  background: catColors.bg,
                  color: catColors.color,
                  border: `1px solid ${catColors.border}`,
                  transition: 'background 0.4s'
                }}>
                      {getCategoryIcon(req.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{
                      background: priorityColor
                    }} />
                        <h4 className="font-bold text-sm leading-snug truncate" style={{
                      color: C.espresso,
                      fontFamily: SERIF,
                      transition: 'color 0.4s'
                    }}>{req.type}</h4>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{
                      background: catColors.bg,
                      color: catColors.color,
                      borderColor: catColors.border,
                      fontFamily: SANS
                    }}>{req.category}</span>
                        <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: SANS,
                      opacity: 0.6
                    }}>·</span>
                        <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>{req.priority} Priority</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border tracking-wide" style={{
                  background: statusStyle.bg,
                  color: statusStyle.color,
                  borderColor: statusStyle.border,
                  fontFamily: SANS
                }}>
                      {req.status === 'In Progress' ? '● In Progress' : req.status}
                    </span>
                  </div>
                </div>

                {/* Description preview */}
                <div className="px-4 pb-3">
                  <p className="text-xs leading-relaxed line-clamp-2" style={{
                color: C.umber,
                fontFamily: SANS
              }}>{req.description}</p>
                </div>

                {/* Progress bar */}
                <div className="px-4 pb-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wide" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Progress</span>
                    <span className="text-[10px] font-bold" style={{
                  color: req.status === 'Completed' ? C.emeraldText : C.gold,
                  fontFamily: SANS
                }}>{progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{
                background: C.elevated
              }}>
                    <motion.div className="h-full rounded-full" initial={{
                  width: 0
                }} animate={{
                  width: `${progress}%`
                }} transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }} style={{
                  background: req.status === 'Completed' ? `linear-gradient(90deg, ${C.emeraldText}, #4CAF82)` : goldGrad
                }} />
                  </div>
                </div>

                {/* Footer row */}
                <div className="px-4 pb-4 pt-2 flex items-center justify-between" style={{
              borderTop: `1px solid ${C.borderLight}`
            }}>
                  <div className="flex items-center gap-2">
                    {req.technicianName ? <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0" style={{
                    background: goldGrad,
                    color: '#FAF7F2',
                    fontFamily: SERIF
                  }}>
                          {req.technicianAvatar}
                        </div>
                        <span className="text-xs font-medium" style={{
                    color: C.umber,
                    fontFamily: SANS
                  }}>{req.technicianName.split(' ')[0]}</span>
                      </div> : <div className="flex items-center gap-1.5" style={{
                  color: C.sienna
                }}>
                        <Clock size={10} />
                        <span className="text-xs" style={{
                    fontFamily: SANS
                  }}>{req.date}</span>
                      </div>}
                  </div>
                  <div className="flex items-center gap-2">
                    {nextStep && req.status !== 'Completed' && <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{
                  background: C.elevated,
                  color: C.sienna,
                  fontFamily: SANS
                }}>
                        {nextStep.label}
                      </span>}
                    {req.status === 'Completed' && req.rating && <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} fill={s <= req.rating! ? C.gold : 'none'} style={{
                    color: C.gold
                  }} />)}
                      </div>}
                    <ChevronRight size={14} style={{
                  color: C.sienna,
                  opacity: 0.4
                }} />
                  </div>
                </div>
              </motion.button>;
        })}
        </div>

        {/* Help banner */}
        <div className="px-5 mt-6">
          <motion.button onClick={() => openModal('help')} className="w-full flex items-center justify-between px-5 py-4 rounded-2xl" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }} whileTap={{
          scale: 0.98
        }}>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl" style={{
              background: C.goldBg,
              color: C.gold,
              border: `1px solid ${C.goldBorder}`
            }}>
                <HelpCircle size={15} />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold" style={{
                color: C.espresso,
                fontFamily: SERIF,
                transition: 'color 0.4s'
              }}>Need urgent help?</p>
                <p className="text-xs mt-0.5" style={{
                color: C.umber,
                fontFamily: SANS
              }}>Contact concierge or browse FAQ</p>
              </div>
            </div>
            <ChevronRight size={14} style={{
            color: C.gold
          }} />
          </motion.button>
        </div>
      </motion.div>;
  };
  const renderRequestDetailModal = () => {
    if (!selectedRequest) return null;
    const req = selectedRequest;
    const getCategoryIcon = (cat: string) => {
      if (cat === 'Electrical') return <Zap size={20} />;
      if (cat === 'Plumbing') return <Droplets size={20} />;
      if (cat === 'Security') return <ShieldCheck size={20} />;
      if (cat === 'Internet') return <WifiOff size={20} />;
      return <Wrench size={20} />;
    };
    const getCategoryColors = (cat: string) => {
      if (cat === 'Electrical') return {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      };
      if (cat === 'Plumbing') return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
      if (cat === 'Security') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      if (cat === 'Internet') return {
        bg: C.violetBg,
        color: C.violetText,
        border: C.violetBorder
      };
      return {
        bg: C.goldBg,
        color: C.gold,
        border: C.goldBorder
      };
    };
    const getStatusStyle = (status: Request['status']) => {
      if (status === 'In Progress') return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
      if (status === 'Completed') return {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      };
      if (status === 'Cancelled') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      return {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      };
    };
    const catColors = getCategoryColors(req.category);
    const statusStyle = getStatusStyle(req.status);
    const doneCount = req.timeline.filter(t => t.done).length;
    const progress = Math.round(doneCount / req.timeline.length * 100);
    const priorityColors: Record<string, {
      bg: string;
      color: string;
      border: string;
    }> = {
      High: {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      },
      Medium: {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      },
      Low: {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      }
    };
    const prioStyle = priorityColors[req.priority];
    return <BottomSheet open={activeModal === 'request-detail'} onClose={closeModal} title="">
        <div className="overflow-y-auto pb-8">
          {/* Hero section */}
          <div className="mx-5 mt-2 mb-5 rounded-3xl overflow-hidden" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="px-5 pt-5 pb-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{
                background: catColors.bg,
                color: catColors.color,
                border: `1.5px solid ${catColors.border}`,
                boxShadow: `0 4px 16px ${catColors.color}22`,
                transition: 'background 0.4s'
              }}>
                  {getCategoryIcon(req.category)}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <h2 className="text-xl font-bold leading-tight mb-2" style={{
                  fontFamily: SERIF,
                  color: C.espresso,
                  transition: 'color 0.4s'
                }}>{req.type}</h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border tracking-wide" style={{
                    background: statusStyle.bg,
                    color: statusStyle.color,
                    borderColor: statusStyle.border,
                    fontFamily: SANS
                  }}>
                      {req.status === 'In Progress' ? '● In Progress' : req.status}
                    </span>
                    <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full border" style={{
                    background: prioStyle.bg,
                    color: prioStyle.color,
                    borderColor: prioStyle.border,
                    fontFamily: SANS
                  }}>
                      {req.priority} Priority
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Ticket info row */}
            <div className="px-5 pb-4 flex items-center justify-between" style={{
            borderTop: `1px solid ${C.goldBorder}`
          }}>
              <div className="pt-3">
                <p className="text-[10px] uppercase tracking-widest font-semibold" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Ticket No.</p>
                <p className="text-sm font-bold mt-0.5" style={{
                color: C.gold,
                fontFamily: SANS
              }}>{req.ticketNo}</p>
              </div>
              <div className="pt-3 text-right">
                <p className="text-[10px] uppercase tracking-widest font-semibold" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Submitted</p>
                <p className="text-sm font-semibold mt-0.5" style={{
                color: C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{req.date}</p>
              </div>
            </div>
          </div>

          <div className="px-5 space-y-5">
            {/* Progress */}
            <div className="rounded-2xl p-4" style={cardStyle}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Resolution Progress</p>
                <span className="text-sm font-bold" style={{
                color: req.status === 'Completed' ? C.emeraldText : C.gold,
                fontFamily: SERIF
              }}>{progress}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden mb-1" style={{
              background: C.elevated
            }}>
                <motion.div className="h-full rounded-full" initial={{
                width: 0
              }} animate={{
                width: `${progress}%`
              }} transition={{
                duration: 0.8,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1]
              }} style={{
                background: req.status === 'Completed' ? `linear-gradient(90deg, ${C.emeraldText}, #4CAF82)` : goldGrad
              }} />
              </div>
              <p className="text-[11px] mt-2" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>
                <span style={{
                fontWeight: 600,
                color: C.espresso
              }}>{doneCount}</span>
                <span> of {req.timeline.length} steps completed</span>
              </p>
            </div>

            {/* Timeline */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Request Timeline</p>
              <div className="space-y-0">
                {req.timeline.map((step, i) => <div key={step.id} className="flex gap-4">
                    {/* Indicator column */}
                    <div className="flex flex-col items-center flex-shrink-0" style={{
                  width: 28
                }}>
                      <motion.div initial={{
                    scale: 0.5,
                    opacity: 0
                  }} animate={{
                    scale: 1,
                    opacity: 1
                  }} transition={{
                    duration: 0.3,
                    delay: i * 0.08
                  }} className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10" style={step.done ? {
                    background: goldGrad,
                    boxShadow: `0 2px 8px rgba(180,100,40,0.3)`
                  } : step.active ? {
                    background: C.card,
                    border: `2px solid ${C.gold}`,
                    boxShadow: `0 0 0 3px ${C.goldBg}`
                  } : {
                    background: C.elevated,
                    border: `1.5px solid ${C.border}`
                  }}>
                        {step.done ? <CheckCircle2 size={13} style={{
                      color: '#FAF7F2'
                    }} /> : step.active ? <motion.div animate={{
                      scale: [1, 1.3, 1]
                    }} transition={{
                      duration: 1.4,
                      repeat: Infinity
                    }} className="w-2.5 h-2.5 rounded-full" style={{
                      background: C.gold
                    }} /> : <div className="w-2 h-2 rounded-full" style={{
                      background: C.border
                    }} />}
                      </motion.div>
                      {i < req.timeline.length - 1 && <div className="w-px flex-1 my-1" style={{
                    background: step.done ? C.gold : C.border,
                    opacity: step.done ? 0.5 : 0.3,
                    minHeight: 20
                  }} />}
                    </div>
                    {/* Content column */}
                    <div className="flex-1 pb-5">
                      <p className="text-sm font-semibold leading-snug" style={{
                    color: step.done || step.active ? C.espresso : C.sienna,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{step.label}</p>
                      <p className="text-[11px] mt-0.5" style={{
                    color: step.done ? C.gold : C.sienna,
                    fontFamily: SANS,
                    opacity: step.done ? 1 : 0.6
                  }}>{step.time}</p>
                    </div>
                  </div>)}
              </div>
            </div>

            {/* Technician card (if assigned) */}
            {req.technicianName && <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Assigned Technician</p>
                <div className="rounded-2xl p-4" style={{
              background: C.heroGrad,
              border: `1px solid ${C.goldBorder}`,
              transition: 'background 0.4s'
            }}>
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-base flex-shrink-0" style={{
                  background: goldGrad,
                  color: '#FAF7F2',
                  fontFamily: SERIF
                }}>
                      {req.technicianAvatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm" style={{
                    color: C.espresso,
                    fontFamily: SERIF,
                    transition: 'color 0.4s'
                  }}>{req.technicianName}</p>
                      <p className="text-xs mt-0.5" style={{
                    color: C.umber,
                    fontFamily: SANS
                  }}>Maintenance Technician</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={9} fill={C.gold} style={{
                      color: C.gold
                    }} />)}
                        <span className="text-[10px] ml-1 font-semibold" style={{
                      color: C.gold,
                      fontFamily: SANS
                    }}>5.0</span>
                      </div>
                    </div>
                    <a href={`tel:${req.technicianPhone}`} className="flex flex-col items-center gap-1 p-2.5 rounded-xl flex-shrink-0" style={{
                  background: goldGrad,
                  color: '#FAF7F2'
                }}>
                      <Phone size={15} />
                      <span className="text-[9px] font-semibold" style={{
                    fontFamily: SANS
                  }}>Call</span>
                    </a>
                  </div>
                  {req.scheduledDate && <div className="mt-3 pt-3 flex items-center gap-2.5" style={{
                borderTop: `1px solid ${C.goldBorder}`
              }}>
                      <Calendar size={13} style={{
                  color: C.gold,
                  flexShrink: 0
                }} />
                      <div>
                        <span className="text-xs font-semibold" style={{
                    color: C.espresso,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{req.scheduledDate}</span>
                        <span className="text-xs" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}> · {req.scheduledTime}</span>
                      </div>
                    </div>}
                </div>
              </div>}

            {/* Issue Description */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Issue Description</p>
              <div className="rounded-2xl p-4" style={cardStyle}>
                <p className="text-sm leading-relaxed" style={{
                color: C.umber,
                fontFamily: SANS
              }}>{req.description}</p>
              </div>
            </div>

            {/* Resolution notes (if completed) */}
            {req.notes && req.status === 'Completed' && <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Resolution Notes</p>
                <div className="rounded-2xl p-4 flex items-start gap-3" style={{
              background: C.emeraldBg,
              border: `1px solid ${C.emeraldBorder}`
            }}>
                  <CheckCircle2 size={16} style={{
                color: C.emeraldText,
                flexShrink: 0,
                marginTop: 1
              }} />
                  <p className="text-sm leading-relaxed" style={{
                color: C.emeraldText,
                fontFamily: SANS
              }}>{req.notes}</p>
                </div>
              </div>}

            {/* Rating (if completed) */}
            {req.status === 'Completed' && req.rating && <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Your Rating</p>
                <div className="rounded-2xl p-4 flex items-center gap-4" style={cardStyle}>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={22} fill={s <= req.rating! ? C.gold : 'none'} style={{
                  color: C.gold
                }} />)}
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>Excellent Service</p>
                    <p className="text-xs" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Resolved {req.resolvedDate}</p>
                  </div>
                </div>
              </div>}

            {/* CTA buttons */}
            <div className="flex items-center gap-3 pt-2">
              {req.status !== 'Completed' && req.status !== 'Cancelled' && <button onClick={() => {
              closeModal();
              openModal('chat');
            }} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            }}>
                  <MessageSquare size={15} />
                  <span>Message Team</span>
                </button>}
              <button onClick={closeModal} className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold" style={{
              border: `1px solid ${C.border}`,
              color: C.umber,
              background: 'transparent',
              fontFamily: SANS
            }}>
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      </BottomSheet>;
  };
  const renderPaymentDetailModal = () => {
    if (!selectedPayment) return null;
    const payment = selectedPayment;
    const isPending = payment.status === 'Pending' || payment.status === 'Overdue';
    const getPaymentStatusStyle = (status: PaymentRecord['status']) => {
      if (status === 'Paid') return {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      };
      if (status === 'Overdue') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      if (status === 'Processing') return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
      return {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      };
    };
    const st = getPaymentStatusStyle(payment.status);
    const getMethodIcon = (method?: string, size = 16) => {
      if (method === 'Apple Pay') return <svg viewBox="0 0 24 24" style={{
        width: size,
        height: size
      }} fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.82-1.31.05-2.3-1.32-2.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.47.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg>;
      return <CreditCard size={size} />;
    };
    const breakdown = [{
      id: 'bd-1',
      label: 'Base Rent',
      value: payment.baseRent,
      highlight: false
    }, {
      id: 'bd-2',
      label: 'Maintenance Fee',
      value: payment.maintenanceFee,
      highlight: false
    }, ...(payment.lateCharge ? [{
      id: 'bd-3',
      label: 'Late Charge',
      value: payment.lateCharge,
      highlight: true
    }] : []), {
      id: 'bd-total',
      label: 'Total',
      value: payment.amount,
      highlight: false
    }];
    const timeline = payment.status === 'Paid' ? [{
      id: 'ptl-1',
      label: 'Invoice Generated',
      time: `${payment.month.slice(0, 3)} 1, ${payment.year}`,
      done: true,
      active: false
    }, {
      id: 'ptl-2',
      label: 'Payment Initiated',
      time: payment.paidDate ?? '',
      done: true,
      active: false
    }, {
      id: 'ptl-3',
      label: 'Bank Processing',
      time: payment.paidDate ?? '',
      done: true,
      active: false
    }, {
      id: 'ptl-4',
      label: 'Confirmed & Receipted',
      time: payment.paidDate ?? '',
      done: true,
      active: false
    }] : [{
      id: 'ptl-1',
      label: 'Invoice Generated',
      time: `${payment.month.slice(0, 3)} 1, ${payment.year}`,
      done: true,
      active: false
    }, {
      id: 'ptl-2',
      label: 'Awaiting Payment',
      time: `Due ${payment.dueDate}`,
      done: false,
      active: true
    }, {
      id: 'ptl-3',
      label: 'Bank Processing',
      time: 'Pending',
      done: false,
      active: false
    }, {
      id: 'ptl-4',
      label: 'Confirmed & Receipted',
      time: 'Pending',
      done: false,
      active: false
    }];
    return <BottomSheet open={activeModal === 'payment-detail'} onClose={closeModal} title="">
      <div className="overflow-y-auto pb-8">
        {/* Hero receipt banner */}
        <div className="mx-5 mt-2 mb-5 rounded-3xl overflow-hidden" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          {/* Top section */}
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-1" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Monthly Rent</p>
                <h2 className="text-3xl font-bold tracking-tight" style={{
                  fontFamily: SERIF,
                  color: C.espresso,
                  transition: 'color 0.4s'
                }}>
                  <span>{payment.amount}</span>
                </h2>
                <p className="text-sm mt-0.5" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>
                  <span>{payment.month} {payment.year}</span><span> · </span><span>{payment.unit}</span>
                </p>
              </div>
              <span className="text-[10px] font-bold px-3 py-1.5 rounded-full border tracking-wide flex-shrink-0" style={{
                background: st.bg,
                color: st.color,
                borderColor: st.border,
                fontFamily: SANS
              }}>
                {payment.status === 'Paid' ? '✓ ' : ''}{payment.status}
              </span>
            </div>
            {/* Dashed receipt divider */}
            <div className="flex items-center gap-1 my-3">
              <div className="w-3 h-3 rounded-full flex-shrink-0 -ml-7" style={{
                background: C.sheetBg
              }} />
              <div className="flex-1 border-t-2 border-dashed" style={{
                borderColor: C.goldBorder,
                opacity: 0.5
              }} />
              <div className="w-3 h-3 rounded-full flex-shrink-0 -mr-7" style={{
                background: C.sheetBg
              }} />
            </div>
            {/* Key meta row */}
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <p className="text-[10px] uppercase tracking-widest font-semibold mb-0.5" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Property</p>
                <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{payment.property}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-semibold mb-0.5" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Due Date</p>
                <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{payment.dueDate}</p>
              </div>
              {payment.receiptNo && <div>
                <p className="text-[10px] uppercase tracking-widest font-semibold mb-0.5" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Receipt No.</p>
                <p className="text-sm font-semibold" style={{
                  color: C.gold,
                  fontFamily: SANS
                }}>{payment.receiptNo}</p>
              </div>}
              {payment.paidDate && <div>
                <p className="text-[10px] uppercase tracking-widest font-semibold mb-0.5" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Paid On</p>
                <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{payment.paidDate}</p>
              </div>}
            </div>
          </div>
        </div>

        <div className="px-5 space-y-5">
          {/* Charge Breakdown */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Charge Breakdown</p>
            <div className="rounded-2xl overflow-hidden" style={cardStyle}>
              {breakdown.map((row, i) => {
                const isTotal = row.id === 'bd-total';
                return <div key={row.id} className="flex items-center justify-between px-4 py-3.5" style={{
                  borderBottom: i < breakdown.length - 1 ? `1px solid ${C.borderLight}` : 'none',
                  background: isTotal ? C.goldBg : 'transparent',
                  transition: 'background 0.4s'
                }}>
                  <span className="text-sm" style={{
                    color: isTotal ? C.gold : row.highlight ? C.roseText : C.umber,
                    fontFamily: SANS,
                    fontWeight: isTotal ? 700 : 400
                  }}>{row.label}</span>
                  <span className="font-bold text-sm" style={{
                    color: isTotal ? C.gold : row.highlight ? C.roseText : C.espresso,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{row.value}</span>
                </div>;
              })}
            </div>
          </div>

          {/* Payment Method (only if paid) */}
          {payment.method && <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Payment Method</p>
            <div className="rounded-2xl p-4 flex items-center gap-4" style={{
              background: C.heroGrad,
              border: `1px solid ${C.goldBorder}`,
              transition: 'background 0.4s'
            }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{
                background: goldGrad,
                color: '#FAF7F2'
              }}>
                {getMethodIcon(payment.method, 20)}
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>
                  {payment.method === 'Apple Pay' ? 'Apple Pay' : <span>VISA <span style={{
                      letterSpacing: '0.15em'
                    }}>•••• {payment.methodLast4}</span></span>}
                </p>
                <p className="text-xs mt-0.5" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>
                  {payment.method === 'Apple Pay' ? 'Authenticated via Touch ID' : 'Credit / Debit Card'}
                </p>
              </div>
              <div className="flex-shrink-0 px-2.5 py-1 rounded-full" style={{
                background: C.emeraldBg,
                border: `1px solid ${C.emeraldBorder}`
              }}>
                <span className="text-[10px] font-bold" style={{
                  color: C.emeraldText,
                  fontFamily: SANS
                }}>✓ Verified</span>
              </div>
            </div>
            {payment.transactionId && <div className="flex items-center gap-2 mt-2 px-1">
              <span className="text-[10px] font-medium" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Transaction ID:</span>
              <span className="text-[10px] font-bold" style={{
                color: C.gold,
                fontFamily: SANS
              }}>{payment.transactionId}</span>
            </div>}
          </div>}

          {/* Timeline */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Payment Timeline</p>
            <div className="space-y-0">
              {timeline.map((step, i) => <div key={step.id} className="flex gap-4">
                <div className="flex flex-col items-center flex-shrink-0" style={{
                  width: 28
                }}>
                  <motion.div initial={{
                    scale: 0.5,
                    opacity: 0
                  }} animate={{
                    scale: 1,
                    opacity: 1
                  }} transition={{
                    duration: 0.3,
                    delay: i * 0.07
                  }} className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10" style={step.done ? {
                    background: goldGrad,
                    boxShadow: `0 2px 8px rgba(180,100,40,0.3)`
                  } : step.active ? {
                    background: C.card,
                    border: `2px solid ${C.gold}`,
                    boxShadow: `0 0 0 3px ${C.goldBg}`
                  } : {
                    background: C.elevated,
                    border: `1.5px solid ${C.border}`
                  }}>
                    {step.done ? <CheckCircle2 size={13} style={{
                      color: '#FAF7F2'
                    }} /> : step.active ? <motion.div animate={{
                      scale: [1, 1.3, 1]
                    }} transition={{
                      duration: 1.4,
                      repeat: Infinity
                    }} className="w-2.5 h-2.5 rounded-full" style={{
                      background: C.gold
                    }} /> : <div className="w-2 h-2 rounded-full" style={{
                      background: C.border
                    }} />}
                  </motion.div>
                  {i < timeline.length - 1 && <div className="w-px flex-1 my-1" style={{
                    background: step.done ? C.gold : C.border,
                    opacity: step.done ? 0.5 : 0.3,
                    minHeight: 20
                  }} />}
                </div>
                <div className="flex-1 pb-5">
                  <p className="text-sm font-semibold leading-snug" style={{
                    color: step.done || step.active ? C.espresso : C.sienna,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{step.label}</p>
                  <p className="text-[11px] mt-0.5" style={{
                    color: step.done ? C.gold : C.sienna,
                    fontFamily: SANS,
                    opacity: step.done ? 1 : 0.6
                  }}>{step.time}</p>
                </div>
              </div>)}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2 pb-2">
            {isPending ? <button onClick={() => {
              closeModal();
              openModal('make-payment');
            }} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            }}>
              <CreditCard size={15} />
              <span>Pay AED 1,850.00</span>
            </button> : <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            }}>
              <Download size={15} />
              <span>Download Receipt</span>
            </button>}
            <button onClick={closeModal} className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold" style={{
              border: `1px solid ${C.border}`,
              color: C.umber,
              background: 'transparent',
              fontFamily: SANS
            }}>
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </BottomSheet>;
  };
  const renderCommunity = () => <motion.div key="community" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="p-5 pb-28">
    <motion.h2 className="text-[28px] font-bold mb-5" style={{
      fontFamily: SERIF,
      color: C.espresso,
      letterSpacing: '-0.01em',
      transition: 'color 0.4s'
    }} initial={{
      opacity: 0,
      x: -10
    }} animate={{
      opacity: 1,
      x: 0
    }} transition={{
      duration: 0.35
    }}>Community</motion.h2>
    <div className="space-y-3">
      {COMMUNITY_POSTS.map((post, i) => <motion.div key={post.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl p-4" style={cardStyle}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{
            background: C.goldBg,
            color: C.gold,
            border: `1px solid ${C.goldBorder}`
          }}>{post.user[0]}</div>
          <div>
            <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SANS,
              transition: 'color 0.4s'
            }}>{post.user}</p>
            <p className="text-[10px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{post.time}</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed" style={{
          color: C.umber,
          fontFamily: SANS,
          transition: 'color 0.4s'
        }}>{post.content}</p>
        <div className="flex gap-4 mt-4 pt-3" style={{
          borderTop: `1px solid ${C.borderLight}`
        }}>
          <motion.button className="flex items-center gap-1.5 text-xs font-medium" style={{
            color: C.sienna,
            fontFamily: SANS
          }} whileTap={{
            scale: 0.88
          }} whileHover={{
            color: C.gold
          }}>
            <ThumbsUp size={13} /><span>Like · {post.likes}</span>
          </motion.button>
        </div>
      </motion.div>)}
    </div>
  </motion.div>;
  const renderProfile = () => <motion.div key="profile" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
    <div className="relative px-5 pb-8 pt-8 overflow-hidden" style={{
      background: C.heroGrad,
      borderBottom: `1px solid ${C.border}`,
      transition: 'background 0.4s, border-color 0.4s'
    }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{
        background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.4), transparent)'
      }} />
      <div className="flex flex-col items-center">
        <motion.div className="relative mb-4" initial={{
          scale: 0.8,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} transition={{
          type: 'spring',
          stiffness: 260,
          damping: 22,
          delay: 0.1
        }}>
          <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg" style={{
            border: '2px solid rgba(212,175,106,0.3)'
          }}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Sarah's avatar" className="w-full h-full" />
          </div>
          <button className="absolute bottom-0 right-0 p-1.5 rounded-full" style={{
            background: goldGrad,
            color: '#FAF7F2',
            border: `2px solid ${C.bg}`
          }}><Camera size={11} /></button>
        </motion.div>
        <motion.h2 className="text-2xl font-bold" style={{
          fontFamily: SERIF,
          color: C.espresso,
          transition: 'color 0.4s'
        }} initial={{
          opacity: 0,
          y: 8
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.32,
          delay: 0.18
        }}>{profileName}</motion.h2>
        <p className="text-sm mt-0.5" style={{
          color: C.umber,
          fontFamily: SANS,
          transition: 'color 0.4s'
        }}>Resident since June 2021</p>
        <motion.div className="flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full" style={{
          background: C.emeraldBg,
          border: `1px solid ${C.emeraldBorder}`,
          transition: 'background 0.4s, border-color 0.4s'
        }} initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.3,
          delay: 0.3
        }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{
            background: C.emeraldText
          }} />
          <span className="text-xs font-semibold" style={{
            color: C.emeraldText,
            fontFamily: SANS,
            transition: 'color 0.4s'
          }}>Unit 402 · Lease Active</span>
        </motion.div>
        <motion.button onClick={() => openModal('property-listings')} className="flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full" style={{
          background: C.goldBg,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }} initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.3,
          delay: 0.4
        }}>
          <Layers size={11} style={{
            color: C.gold
          }} />
          <span className="text-xs font-semibold" style={{
            color: C.gold,
            fontFamily: SANS
          }}>{properties.length} Properties in Portfolio</span>
          <ChevronRight size={10} style={{
            color: C.gold
          }} />
        </motion.button>
      </div>
    </div>
    <div className="p-5 space-y-5">
      <div className="grid grid-cols-3 gap-2.5">
        {PROFILE_STATS.map((stat, i) => <motion.div key={stat.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" className="rounded-2xl p-3.5 text-center" style={cardStyle}>
          <p className="text-2xl font-bold" style={{
            fontFamily: SERIF,
            color: C.gold
          }}>{stat.value}</p>
          <p className="text-[11px] font-semibold mt-0.5" style={{
            color: C.espresso,
            fontFamily: SANS,
            transition: 'color 0.4s'
          }}>{stat.label}</p>
          <p className="text-[10px]" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>{stat.sub}</p>
        </motion.div>)}
      </div>
      <div className="space-y-2">
        {PROFILE_MENU_ITEMS.map((item, i) => <motion.button key={item.id} custom={i} variants={slideInLeft} initial="hidden" animate="visible" onClick={() => openModal(item.modal)} className="w-full flex items-center justify-between p-4 rounded-2xl" whileTap={{
          scale: 0.98
        }} whileHover={{
          x: 2
        }} transition={{
          duration: 0.15
        }} style={item.danger ? {
          background: C.roseBg,
          border: `1px solid ${C.roseBorder}`,
          color: C.roseText,
          transition: 'background 0.4s, border-color 0.4s'
        } : {
          ...cardStyle,
          color: C.umber
        }}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl" style={item.danger ? {
              background: C.roseBg,
              color: C.roseText
            } : {
              background: C.elevated,
              color: C.gold
            }}>{item.icon}</div>
            <span className="font-medium text-sm" style={{
              fontFamily: SANS
            }}>{item.label}</span>
          </div>
          <ChevronRight size={10} style={{
            color: item.danger ? C.roseBorder : C.sienna,
            opacity: 0.6
          }} />
        </motion.button>)}
      </div>
    </div>
  </motion.div>;
  const renderEventsModal = () => <BottomSheet open={activeModal === 'events'} onClose={closeModal} title="Upcoming Events">
    <div className="p-5 space-y-3">
      {EVENTS.map(evt => {
        const catInfo = eventCategoryInfo[evt.category];
        return <div key={evt.id} className="rounded-2xl overflow-hidden" style={cardStyle}>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2.5">
              <div className="flex-1 pr-3">
                <h3 className="font-semibold text-sm leading-snug" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>{evt.title}</h3>
                <div className="mt-1.5"><span className="px-2 py-0.5 rounded-full text-[10px] font-semibold border" style={{
                    background: catInfo.bg,
                    color: catInfo.color,
                    borderColor: catInfo.border,
                    fontFamily: SANS
                  }}>{evt.category}</span></div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold" style={{
                  color: C.gold,
                  fontFamily: SERIF
                }}>{evt.date}</p>
                <p className="text-[11px] font-medium" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{evt.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs mb-3" style={{
              color: C.sienna
            }}><MapPin size={11} /><span style={{
                fontFamily: SANS
              }}>{evt.location}</span></div>
            <div className="flex items-center justify-between pt-3" style={{
              borderTop: `1px solid ${C.borderLight}`
            }}>
              {evt.category !== 'Maintenance' && <p className="text-xs" style={{
                color: C.sienna,
                fontFamily: SANS
              }}><span className="font-bold" style={{
                  color: C.espresso
                }}>{evt.attendees}</span><span> attending</span></p>}
              {evt.category !== 'Maintenance' && <button onClick={() => handleJoinEvent(evt.id)} className="flex-shrink-0">
                {joinedEvents[evt.id] ? <span className="text-xs font-semibold px-2 py-1.5 rounded-xl" style={{
                  background: C.emeraldBg,
                  color: C.emeraldText,
                  border: `1px solid ${C.emeraldBorder}`,
                  fontFamily: SANS
                }}>✓ Joined</span> : <GoldBtn onClick={() => setJoinedEvents(prev => ({
                  ...prev,
                  [evt.id]: !prev[evt.id]
                }))} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide" style={{
                  background: goldGrad,
                  color: '#FAF7F2',
                  fontFamily: SANS
                }}><span>Join Event</span><ChevronRight size={10} /></GoldBtn>}
              </button>}
              {evt.category === 'Maintenance' && <span className="text-xs font-semibold px-3 py-1.5 rounded-xl" style={{
                background: C.amberBg,
                color: C.amberText,
                border: `1px solid ${C.amberBorder}`,
                fontFamily: SANS
              }}>Notice Only</span>}
            </div>
          </div>
        </div>;
      })}
    </div>
  </BottomSheet>;
  const renderHelpModal = () => <BottomSheet open={activeModal === 'help'} onClose={closeModal} title="Help & Support">
    <div className="p-5 space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center gap-3 p-4 rounded-2xl" style={cardStyle}>
          <div className="p-2 rounded-xl" style={{
            background: C.elevated,
            color: C.gold
          }}><Phone size={15} /></div>
          <div className="text-left">
            <p className="text-[10px] font-medium" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Call Office</p>
            <p className="text-xs font-semibold" style={{
              color: C.espresso,
              fontFamily: SANS
            }}>+8 800-SKY-LNE</p>
          </div>
        </button>
        <button onClick={() => {
          closeModal();
          openModal('chat');
        }} className="flex items-center gap-3 p-4 rounded-2xl" style={{
          background: goldGrad,
          color: '#FAF7F2'
        }}>
          <div className="p-2 rounded-xl" style={{
            background: 'rgba(250,247,242,0.2)'
          }}><MessageSquare size={15} /></div>
          <div className="text-left">
            <p className="text-[10px] opacity-70" style={{
              fontFamily: SANS
            }}>Live Chat</p>
            <p className="text-xs font-bold" style={{
              fontFamily: SANS
            }}>Start Now</p>
          </div>
        </button>
      </div>
      <div>
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Browse Topics</p>
        <div className="space-y-2">
          {HELP_TOPICS.map(topic => <button key={topic.id} onClick={() => setExpandedHelp(expandedHelp === topic.id ? null : topic.id)} className="w-full text-left rounded-2xl overflow-hidden" style={cardStyle}>
            <div className="flex items-center gap-3 p-4">
              <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: C.goldBg,
                color: C.gold,
                border: `1px solid ${C.goldBorder}`,
                transition: 'background 0.4s'
              }}>{topic.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>{topic.title}</p>
                <p className="text-[11px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{topic.description}</p>
              </div>
              <motion.div animate={{
                rotate: expandedHelp === topic.id ? 180 : 0
              }} transition={{
                duration: 0.2
              }} className="flex-shrink-0"><ChevronDown size={14} style={{
                  color: C.sienna
                }} /></motion.div>
            </div>
            <AnimatePresence>
              {expandedHelp === topic.id && <motion.div initial={{
                opacity: 0,
                height: 0
              }} animate={{
                opacity: 1,
                height: 'auto'
              }} exit={{
                opacity: 0,
                height: 0
              }} transition={{
                duration: 0.2
              }} className="px-4 pb-4 text-sm leading-relaxed" style={{
                borderTop: `1px solid ${C.borderLight}`,
                color: C.umber
              }}>
                <p className="pt-3" style={{
                  fontFamily: SANS
                }}>For <strong style={{
                    color: C.espresso
                  }}>{topic.title}</strong>, please contact our office or use Live Chat. Available Mon–Fri, 9 AM–6 PM. Email: <span style={{
                    color: C.gold
                  }}>support@darsync.com</span></p>
              </motion.div>}
            </AnimatePresence>
          </button>)}
        </div>
      </div>
      <div className="flex items-center gap-3 p-4 rounded-2xl" style={cardStyle}>
        <Mail size={16} style={{
          color: C.gold
        }} className="flex-shrink-0" />
        <div className="flex-1">
          <p className="font-semibold text-sm" style={{
            color: C.espresso,
            fontFamily: SERIF,
            transition: 'color 0.4s'
          }}>Email Support</p>
          <p className="text-xs mt-0.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>support@darsync.com</p>
        </div>
        <ChevronRight size={14} style={{
          color: C.sienna,
          opacity: 0.4
        }} className="flex-shrink-0" />
      </div>
    </div>
  </BottomSheet>;
  const renderNewRequestModal = () => <BottomSheet open={activeModal === 'new-request'} onClose={closeModal} title="New Service Request">
    <div className="p-5">
      <AnimatePresence mode="wait">
        {requestSubmitted ? <motion.div key="success" initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} className="flex flex-col items-center py-12 text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{
            background: C.emeraldBg,
            border: `1px solid ${C.emeraldBorder}`
          }}><CheckCircle2 size={36} style={{
              color: C.emeraldText
            }} /></div>
          <h3 className="text-2xl font-bold mb-2" style={{
            fontFamily: SERIF,
            color: C.espresso,
            transition: 'color 0.4s'
          }}>Request Submitted</h3>
          <p className="text-sm leading-relaxed max-w-xs mx-auto" style={{
            color: C.umber,
            fontFamily: SANS
          }}>Your maintenance request has been received. We'll confirm a schedule within 24 hours.</p>
          <GoldBtn onClick={closeModal} className="mt-8 px-8">Done</GoldBtn>
        </motion.div> : <motion.div key="form" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} className="space-y-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Select Category</p>
            <div className="grid grid-cols-3 gap-2.5">
              {REQUEST_CATEGORIES.map(cat => <button key={cat.id} onClick={() => setSelectedRequestCategory(cat.id)} className="flex flex-col items-center gap-2 p-3.5 rounded-2xl transition-all" style={selectedRequestCategory === cat.id ? {
                border: `1.5px solid ${C.gold}`,
                background: C.goldBg
              } : {
                border: `1px solid ${C.border}`,
                background: C.card,
                boxShadow: C.cardShadow,
                transition: 'background 0.4s'
              }}>
                <div className="p-2 rounded-xl" style={{
                  background: selectedRequestCategory === cat.id ? C.goldBg : C.elevated,
                  color: selectedRequestCategory === cat.id ? C.gold : cat.color,
                  border: `1px solid ${cat.border}`,
                  transition: 'background 0.4s, color 0.4s'
                }}>{cat.icon}</div>
                <span className="text-[10px] font-medium text-center leading-tight" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>{cat.label}</span>
              </button>)}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Describe the Issue</p>
            <textarea value={requestDesc} onChange={e => setRequestDesc(e.target.value)} placeholder="e.g. The AC unit in the bedroom is making a loud noise..." rows={4} style={{
              ...inputStyle,
              resize: 'none',
              lineHeight: '1.6'
            }} />
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Preferred Time</p>
            <div className="grid grid-cols-3 gap-2">
              {['Morning', 'Afternoon', 'Evening'].map(time => <button key={time} className="py-2.5 px-3 rounded-xl text-xs font-medium" style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                color: C.umber,
                fontFamily: SANS,
                transition: 'background 0.4s'
              }}>{time}</button>)}
            </div>
          </div>
          <button onClick={handleSubmitRequest} disabled={!selectedRequestCategory} className="w-full py-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2" style={selectedRequestCategory ? {
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          } : {
            background: C.elevated,
            color: C.sienna,
            fontFamily: SANS
          }}>Submit Request</button>
        </motion.div>}
      </AnimatePresence>
    </div>
  </BottomSheet>;
  const renderChatModal = () => <BottomSheet open={activeModal === 'chat'} onClose={closeModal} title="Concierge Chat">
    <div className="flex flex-col h-[60vh]">
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {chatMessages.map(msg => <div key={msg.id} className={cn('flex gap-2.5', msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row')}>
          {msg.sender === 'admin' && <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0" style={{
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SERIF
          }}>C</div>}
          <div className="max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed" style={msg.sender === 'user' ? {
            background: goldGrad,
            color: '#FAF7F2',
            borderBottomRightRadius: 4,
            fontFamily: SANS
          } : {
            background: C.card,
            color: C.umber,
            borderBottomLeftRadius: 4,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'background 0.4s'
          }}>
            <p>{msg.text}</p>
            <p className="text-[9px] mt-1 opacity-60 text-right">{msg.time}</p>
          </div>
        </div>)}
      </div>
      <div className="p-4 flex items-center gap-3" style={{
        borderTop: `1px solid ${C.border}`,
        background: C.bg,
        transition: 'background 0.4s, border-color 0.4s'
      }}>
        <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendChat()} placeholder="Type a message..." style={{
          ...inputStyle,
          flex: 1
        }} />
        <button onClick={handleSendChat} disabled={!chatInput.trim()} className="p-3 rounded-xl transition-all flex-shrink-0" style={chatInput.trim() ? {
          background: goldGrad,
          color: '#FAF7F2'
        } : {
          background: C.elevated,
          color: C.sienna
        }}><Send size={16} /></button>
      </div>
    </div>
  </BottomSheet>;
  const renderPersonalInfoModal = () => {
    const personalFields = [{
      id: 'pf-1',
      label: 'Full Name',
      value: profileName,
      setter: setProfileName,
      type: 'text'
    }, {
      id: 'pf-2',
      label: 'Email Address',
      value: profileEmail,
      setter: setProfileEmail,
      type: 'email'
    }, {
      id: 'pf-3',
      label: 'Phone Number',
      value: profilePhone,
      setter: setProfilePhone,
      type: 'tel'
    }, {
      id: 'pf-4',
      label: 'Date of Birth',
      value: profileDob,
      setter: setProfileDob,
      type: 'date'
    }];
    return <BottomSheet open={activeModal === 'personal-info'} onClose={closeModal} title="Personal Information">
      <div className="p-5 space-y-5">
        <div className="flex items-center gap-4 p-4 rounded-2xl" style={cardStyle}>
          <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0" style={{
            border: `1px solid ${C.goldBorder}`
          }}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Sarah's avatar" className="w-full h-full" />
          </div>
          <div>
            <p className="text-sm font-medium" style={{
              color: C.espresso,
              fontFamily: SANS,
              transition: 'color 0.4s'
            }}>{profileName}</p>
            <p className="text-[10px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Unit 402 · Floor 4</p>
          </div>
          <OutlineBtn onClick={() => setEditingPersonal(!editingPersonal)}>{editingPersonal ? 'Done' : 'Edit'}</OutlineBtn>
        </div>
        <div className="space-y-4">
          {personalFields.map(field => <div key={field.id}>
            <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{field.label}</label>
            {editingPersonal ? <input type={field.type} value={field.value} onChange={e => field.setter(e.target.value)} style={{
              ...inputStyle,
              marginBottom: 4
            }} /> : <div className="px-4 py-3 rounded-xl text-sm font-medium" style={{
              background: C.elevated,
              border: `1px solid ${C.border}`,
              color: C.espresso,
              fontFamily: SANS,
              transition: 'background 0.4s'
            }}>{field.value}</div>}
          </div>)}
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Emergency Contact</p>
          <div className="rounded-2xl p-4" style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s'
          }}>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: C.goldBg,
                color: C.gold,
                border: `1px solid ${C.goldBorder}`
              }}><Phone size={14} /></div>
              <div className="flex-1 min-w-0">
                {editingPersonal ? <input type="text" value={profileEmergencyName} onChange={e => setProfileEmergencyName(e.target.value)} style={{
                  ...inputStyle,
                  marginBottom: 4
                }} /> : <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{profileEmergencyName}</p>}
                {editingPersonal ? <input type="tel" value={profileEmergencyPhone} onChange={e => setProfileEmergencyPhone(e.target.value)} style={inputStyle} /> : <p className="text-xs" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{profileEmergencyPhone}</p>}
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{
                background: C.elevated,
                color: C.umber,
                borderColor: C.border,
                fontFamily: SANS
              }}>Family</span>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Lease Details</p>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {LEASE_DETAILS.map((row, i) => <div key={row.id} className="flex items-center justify-between px-4 py-3" style={{
              borderBottom: i < LEASE_DETAILS.length - 1 ? `1px solid ${C.borderLight}` : 'none'
            }}>
              <span className="text-xs" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{row.label}</span>
              <span className="text-xs font-semibold" style={{
                color: C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{row.value}</span>
            </div>)}
          </div>
        </div>
        {editingPersonal && <GoldBtn onClick={() => setEditingPersonal(false)} className="w-full py-4">Save Changes</GoldBtn>}
      </div>
    </BottomSheet>;
  };
  const renderAddressParkingModal = () => {
    const parkingFields = [{
      id: 'pd-1',
      icon: <Car size={14} />,
      label: 'Parking Spot',
      value: parkingSpot,
      setter: setParkingSpot
    }, {
      id: 'pd-2',
      icon: <Info size={14} />,
      label: 'License Plate',
      value: vehiclePlate,
      setter: setVehiclePlate
    }, {
      id: 'pd-3',
      icon: <Star size={14} />,
      label: 'Vehicle',
      value: vehicleModel,
      setter: setVehicleModel
    }];
    return <BottomSheet open={activeModal === 'address-parking'} onClose={closeModal} title="Address & Parking">
      <div className="p-5 space-y-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Registered Address</p>
          <div className="rounded-2xl p-5" style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s'
          }}>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: C.goldBg,
                color: C.gold,
                border: `1px solid ${C.goldBorder}`
              }}><MapPin size={14} /></div>
              <div>
                <p className="font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>Unit 402, Skyline Heights</p>
                <p className="text-sm mt-0.5" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>1284 Skyline Boulevard</p>
                <p className="text-sm" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>Los Angeles, CA 90028</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Parking Details</p>
            <OutlineBtn onClick={() => setEditingAddress(!editingAddress)}>{editingAddress ? 'Done' : 'Edit'}</OutlineBtn>
          </div>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {parkingFields.map((row, i) => <div key={row.id} className="flex items-center gap-3 px-4 py-3.5" style={{
              borderBottom: i < parkingFields.length - 1 ? `1px solid ${C.borderLight}` : 'none'
            }}>
              <div className="p-2.5 rounded-xl flex-shrink-0 border" style={{
                background: C.goldBg,
                color: C.gold,
                borderColor: C.goldBorder,
                transition: 'background 0.4s'
              }}>{row.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{row.label}</p>
                {editingAddress ? <input type="text" value={row.value} onChange={e => row.setter(e.target.value)} style={{
                  ...inputStyle,
                  padding: '4px 0',
                  border: 'none',
                  borderBottom: `1px solid ${C.goldBorder}`,
                  borderRadius: 0,
                  background: 'transparent'
                }} /> : <p className="text-sm font-semibold truncate" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{row.value}</p>}
              </div>
            </div>)}
          </div>
        </div>
        {editingAddress && <GoldBtn onClick={() => setEditingAddress(false)} className="w-full py-4">Save Changes</GoldBtn>}
      </div>
    </BottomSheet>;
  };
  const renderAppSettingsModal = () => {
    const notifSettings = [{
      id: 'ns-1',
      label: 'Rent Reminders',
      sub: 'Payment due alerts',
      value: notifRent,
      setter: setNotifRent
    }, {
      id: 'ns-2',
      label: 'Maintenance Updates',
      sub: 'Request status changes',
      value: notifMaintenance,
      setter: setNotifMaintenance
    }, {
      id: 'ns-3',
      label: 'Community Posts',
      sub: 'New posts & replies',
      value: notifCommunity,
      setter: setNotifCommunity
    }, {
      id: 'ns-4',
      label: 'Event Reminders',
      sub: 'Upcoming events',
      value: notifEvents,
      setter: setNotifEvents
    }];
    const securitySettings = [{
      id: 'sec-1',
      icon: <Lock size={14} />,
      label: 'Biometric Login',
      sub: 'Face ID / Fingerprint',
      value: biometricLogin,
      setter: setBiometricLogin
    }, {
      id: 'sec-2',
      icon: <ShieldCheck size={14} />,
      label: 'Two-Factor Auth',
      sub: 'SMS verification on login',
      value: twoFactor,
      setter: setTwoFactor
    }];
    return <BottomSheet open={activeModal === 'app-settings'} onClose={closeModal} title="App Settings">
      <div className="p-5 space-y-6">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Appearance</p>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl flex-shrink-0" style={{
                  background: C.goldBg,
                  color: C.gold
                }}>{isDark ? <Moon size={14} /> : <Sun size={14} />}</div>
                <div>
                  <p className="text-sm font-medium" style={{
                    color: C.espresso,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>Dark Mode</p>
                  <p className="text-[11px]" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>{isDark ? 'Dark theme active' : 'Light theme active'}</p>
                </div>
              </div>
              <button onClick={() => setIsDark(!isDark)} className="flex-shrink-0">
                {isDark ? <ToggleRight size={28} style={{
                  color: C.gold
                }} /> : <ToggleLeft size={28} style={{
                  color: C.sienna,
                  opacity: 0.4
                }} />}
              </button>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Notifications</p>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {notifSettings.map((item, i) => <div key={item.id} className="flex items-center justify-between px-4 py-3.5" style={{
              borderBottom: i < notifSettings.length - 1 ? `1px solid ${C.borderLight}` : 'none'
            }}>
              <div>
                <p className="text-sm font-medium" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{item.label}</p>
                <p className="text-[11px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{item.sub}</p>
              </div>
              <button onClick={() => item.setter(!item.value)} className="flex-shrink-0">
                {item.value ? <ToggleRight size={28} style={{
                  color: C.gold
                }} /> : <ToggleLeft size={28} style={{
                  color: C.sienna,
                  opacity: 0.4
                }} />}
              </button>
            </div>)}
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Security</p>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {securitySettings.map((item, i) => <div key={item.id} className="flex items-center gap-3 px-4 py-3.5" style={{
              borderBottom: i < securitySettings.length - 1 ? `1px solid ${C.borderLight}` : 'none'
            }}>
              <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: C.goldBg,
                color: C.gold
              }}>{item.icon}</div>
              <div className="flex-1">
                <p className="text-sm font-medium" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{item.label}</p>
                <p className="text-[11px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{item.sub}</p>
              </div>
              <button onClick={() => item.setter(!item.value)} className="flex-shrink-0">
                {item.value ? <ToggleRight size={28} style={{
                  color: C.gold
                }} /> : <ToggleLeft size={28} style={{
                  color: C.sienna,
                  opacity: 0.4
                }} />}
              </button>
            </div>)}
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Language & Region</p>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: C.goldBg,
                color: C.gold
              }}><Globe size={14} /></div>
              <div className="flex-1">
                <p className="text-sm font-medium" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>Language</p>
                <p className="text-[11px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>App display language</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Account</p>
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl" style={cardStyle}>
              <div className="p-2 rounded-xl" style={{
                background: C.goldBg,
                color: C.gold
              }}><Lock size={14} /></div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>Change Password</p>
                <p className="text-[11px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Update your account password</p>
              </div>
              <ChevronRight size={10} style={{
                color: C.sienna,
                opacity: 0.4
              }} />
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl" style={{
              background: C.roseBg,
              border: `1px solid ${C.roseBorder}`,
              transition: 'background 0.4s, border-color 0.4s'
            }}>
              <div className="p-2 rounded-xl" style={{
                background: C.roseBg,
                color: C.roseText
              }}><Trash2 size={14} /></div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium" style={{
                  color: C.roseText,
                  fontFamily: SANS
                }}>Delete Account</p>
                <p className="text-[11px]" style={{
                  color: C.roseText,
                  opacity: 0.6,
                  fontFamily: SANS
                }}>Permanently remove your account</p>
              </div>
              <ChevronRight size={10} style={{
                color: C.roseText,
                opacity: 0.4
              }} />
            </button>
          </div>
        </div>
        <p className="text-center text-[10px] pb-2" style={{
          color: C.sienna,
          opacity: 0.5,
          fontFamily: SANS
        }}>
          <span>DARSYNC v2.4.1</span><span> · </span><span>Privacy Policy</span><span> · </span><span>Terms of Service</span>
        </p>
      </div>
    </BottomSheet>;
  };
  const renderLogoutModal = () => <BottomSheet open={activeModal === 'logout-confirm'} onClose={closeModal} title="Sign Out">
    <div className="p-5 flex flex-col items-center text-center py-8 gap-5">
      <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{
        background: C.roseBg,
        border: `1px solid ${C.roseBorder}`,
        transition: 'background 0.4s'
      }}><LogOut size={28} style={{
          color: C.roseText
        }} /></div>
      <div>
        <h3 className="text-2xl font-bold" style={{
          fontFamily: SERIF,
          color: C.espresso,
          transition: 'color 0.4s'
        }}>Are you sure?</h3>
        <p className="text-sm mt-1.5 leading-relaxed max-w-xs mx-auto" style={{
          color: C.umber,
          fontFamily: SANS
        }}>You'll be signed out of your account. You can log back in anytime.</p>
      </div>
      <div className="w-full space-y-2.5 pt-1">
        <button onClick={closeModal} className="w-full py-4 rounded-xl font-semibold text-sm" style={{
          background: C.roseText,
          color: '#FAF7F2',
          fontFamily: SANS
        }}>Yes, Sign Me Out</button>
        <button onClick={closeModal} className="w-full py-4 rounded-xl font-semibold text-sm" style={{
          background: C.card,
          color: C.umber,
          border: `1px solid ${C.border}`,
          fontFamily: SANS,
          transition: 'background 0.4s'
        }}>Cancel</button>
      </div>
    </div>
  </BottomSheet>;
  const renderNoticesModal = () => {
    const filterTabs: Array<'All' | 'Urgent' | 'General' | 'Event'> = ['All', 'Urgent', 'General', 'Event'];
    const filteredNotices = noticeFilter === 'All' ? NOTICES : NOTICES.filter(n => n.category === noticeFilter);
    const pinnedNotices = filteredNotices.filter(n => n.pinned);
    const regularNotices = filteredNotices.filter(n => !n.pinned);
    const urgentCount = NOTICES.filter(n => n.category === 'Urgent').length;
    const getNoticeCategoryColors = (cat: Notice['category']) => {
      if (cat === 'Urgent') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      if (cat === 'Event') return {
        bg: C.violetBg,
        color: C.violetText,
        border: C.violetBorder
      };
      return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
    };
    const getNoticeCategoryIcon = (cat: Notice['category']) => {
      if (cat === 'Urgent') return <AlertCircle size={15} />;
      if (cat === 'Event') return <Calendar size={15} />;
      return <Info size={15} />;
    };
    return <BottomSheet open={activeModal === 'notices'} onClose={closeModal} title="Notices">
      <div className="pb-6">
        {/* Stats row */}
        <div className="px-5 pt-4 pb-4">
          <div className="grid grid-cols-3 gap-2.5">
            {[{
              id: 'ns-1',
              label: 'Total',
              value: `${NOTICES.length}`,
              bg: C.goldBg,
              color: C.gold,
              border: C.goldBorder
            }, {
              id: 'ns-2',
              label: 'Urgent',
              value: `${urgentCount}`,
              bg: C.roseBg,
              color: C.roseText,
              border: C.roseBorder
            }, {
              id: 'ns-3',
              label: 'Pinned',
              value: `${NOTICES.filter(n => n.pinned).length}`,
              bg: C.amberBg,
              color: C.amberText,
              border: C.amberBorder
            }].map((stat, i) => <motion.div key={stat.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" className="rounded-2xl p-3.5 text-center border" style={{
              background: stat.bg,
              borderColor: stat.border,
              transition: 'background 0.4s'
            }}>
              <p className="text-xl font-bold" style={{
                fontFamily: SERIF,
                color: stat.color
              }}>{stat.value}</p>
              <p className="text-[11px] font-semibold mt-0.5 tracking-wide uppercase" style={{
                color: stat.color,
                fontFamily: SANS
              }}>{stat.label}</p>
            </motion.div>)}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="px-5 mb-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filterTabs.map(tab => <button key={tab} onClick={() => setNoticeFilter(tab)} className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all tracking-wide" style={noticeFilter === tab ? {
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            } : {
              background: C.card,
              color: C.umber,
              border: `1px solid ${C.border}`,
              fontFamily: SANS,
              transition: 'background 0.4s'
            }}>{tab}</button>)}
          </div>
        </div>

        {/* Pinned notices */}
        {pinnedNotices.length > 0 && <div className="px-5 mb-4">
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>
            📌 Pinned
          </p>
          <div className="space-y-3">
            {pinnedNotices.map((notice, i) => {
              const cc = getNoticeCategoryColors(notice.category);
              return <motion.button key={notice.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
                setSelectedNotice(notice);
                openModal('notice-detail');
              }} className="w-full text-left rounded-3xl overflow-hidden" style={{
                border: `1.5px solid ${cc.border}`,
                background: cc.bg,
                boxShadow: `0 4px 20px ${cc.color}14`,
                transition: 'background 0.4s'
              }} whileTap={{
                scale: 0.985
              }}>
                <div className="px-4 pt-4 pb-3">
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="p-2 rounded-xl flex-shrink-0" style={{
                        background: cc.border,
                        color: cc.color
                      }}>
                        {getNoticeCategoryIcon(notice.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm leading-snug" style={{
                          color: C.espresso,
                          fontFamily: SERIF,
                          transition: 'color 0.4s'
                        }}>{notice.title}</h4>
                        <p className="text-[10px] mt-0.5 font-semibold tracking-wide" style={{
                          color: cc.color,
                          fontFamily: SANS
                        }}>{notice.category}</p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="text-[10px] font-medium" style={{
                        color: C.sienna,
                        fontFamily: SANS
                      }}>{notice.date}</p>
                      <p className="text-[10px] mt-0.5" style={{
                        color: cc.color,
                        fontFamily: SANS
                      }}>{notice.readTime}</p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed line-clamp-2" style={{
                    color: C.umber,
                    fontFamily: SANS
                  }}>{notice.description}</p>
                  <div className="flex items-center justify-between mt-3 pt-3" style={{
                    borderTop: `1px solid ${cc.border}`
                  }}>
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0" style={{
                        background: goldGrad,
                        color: '#FAF7F2',
                        fontFamily: SERIF
                      }}>
                        {notice.author[0]}
                      </div>
                      <span className="text-[10px] font-medium" style={{
                        color: C.umber,
                        fontFamily: SANS
                      }}>{notice.author}</span>
                    </div>
                    <div className="flex items-center gap-1" style={{
                      color: cc.color
                    }}>
                      <span className="text-[10px] font-semibold" style={{
                        fontFamily: SANS
                      }}>Read more</span>
                      <ChevronRight size={11} />
                    </div>
                  </div>
                </div>
              </motion.button>;
            })}
          </div>
        </div>}

        {/* Regular notices */}
        {regularNotices.length > 0 && <div className="px-5">
          {pinnedNotices.length > 0 && <p className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>All Notices</p>}
          <div className="space-y-3">
            {regularNotices.map((notice, i) => {
              const cc = getNoticeCategoryColors(notice.category);
              return <motion.button key={notice.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
                setSelectedNotice(notice);
                openModal('notice-detail');
              }} className="w-full text-left rounded-2xl overflow-hidden" style={{
                ...cardStyle
              }} whileTap={{
                scale: 0.985
              }}>
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{
                      background: cc.bg,
                      color: cc.color,
                      border: `1px solid ${cc.border}`,
                      transition: 'background 0.4s'
                    }}>
                      {getNoticeCategoryIcon(notice.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-bold text-sm leading-snug" style={{
                          color: C.espresso,
                          fontFamily: SERIF,
                          transition: 'color 0.4s'
                        }}>{notice.title}</h4>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0" style={{
                          background: cc.bg,
                          color: cc.color,
                          borderColor: cc.border,
                          fontFamily: SANS
                        }}>{notice.category}</span>
                      </div>
                      <p className="text-xs line-clamp-2 leading-relaxed" style={{
                        color: C.sienna,
                        fontFamily: SANS
                      }}>{notice.description}</p>
                      <div className="flex items-center justify-between mt-2.5 pt-2.5" style={{
                        borderTop: `1px solid ${C.borderLight}`
                      }}>
                        <div className="flex items-center gap-1.5" style={{
                          color: C.sienna
                        }}>
                          <Clock size={9} />
                          <span className="text-[10px]" style={{
                            fontFamily: SANS
                          }}>{notice.date}</span>
                          <span className="text-[10px]" style={{
                            opacity: 0.4
                          }}>·</span>
                          <span className="text-[10px]" style={{
                            fontFamily: SANS
                          }}>{notice.readTime}</span>
                        </div>
                        <ChevronRight size={13} style={{
                          color: C.sienna,
                          opacity: 0.4
                        }} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.button>;
            })}
          </div>
        </div>}

        {/* Empty state */}
        {filteredNotices.length === 0 && <div className="flex flex-col items-center py-16 gap-4 px-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{
            background: C.elevated,
            color: C.sienna
          }}>
            <Bell size={28} />
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm" style={{
              color: C.espresso,
              fontFamily: SERIF
            }}>No notices found</p>
            <p className="text-xs mt-1" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>No {noticeFilter.toLowerCase()} notices at this time.</p>
          </div>
        </div>}
      </div>
    </BottomSheet>;
  };
  const renderNoticeDetailModal = () => {
    if (!selectedNotice) return null;
    const notice = selectedNotice;
    const getNoticeCategoryColors = (cat: Notice['category']) => {
      if (cat === 'Urgent') return {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      };
      if (cat === 'Event') return {
        bg: C.violetBg,
        color: C.violetText,
        border: C.violetBorder
      };
      return {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      };
    };
    const cc = getNoticeCategoryColors(notice.category);
    const paragraphs = notice.body.split('\n\n');
    return <BottomSheet open={activeModal === 'notice-detail'} onClose={closeModal} title="">
      <div className="overflow-y-auto pb-8">
        {/* Hero header */}
        <div className="mx-5 mt-2 mb-5 rounded-3xl overflow-hidden" style={{
          background: cc.bg,
          border: `1.5px solid ${cc.border}`,
          transition: 'background 0.4s'
        }}>
          <div className="px-5 pt-5 pb-4">
            {/* Category + pinned row */}
            <div className="flex items-center gap-2 mb-3">
              <span className="flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full border tracking-wide" style={{
                background: cc.border,
                color: cc.color,
                borderColor: cc.border,
                fontFamily: SANS
              }}>
                {notice.category === 'Urgent' ? <AlertCircle size={10} /> : notice.category === 'Event' ? <Calendar size={10} /> : <Info size={10} />}
                <span>{notice.category}</span>
              </span>
              {notice.pinned && <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{
                background: C.amberBg,
                color: C.amberText,
                border: `1px solid ${C.amberBorder}`,
                fontFamily: SANS
              }}>
                📌 Pinned
              </span>}
            </div>
            {/* Title */}
            <h2 className="text-2xl font-bold leading-tight mb-3" style={{
              fontFamily: SERIF,
              color: C.espresso,
              transition: 'color 0.4s'
            }}>{notice.title}</h2>
            {/* Author row */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0" style={{
                background: goldGrad,
                color: '#FAF7F2',
                fontFamily: SERIF
              }}>
                {notice.author[0]}
              </div>
              <div>
                <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{notice.author}</p>
                <p className="text-[10px]" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>{notice.authorRole}</p>
              </div>
            </div>
          </div>
          {/* Meta footer strip */}
          <div className="px-5 pb-4 pt-3 flex items-center justify-between" style={{
            borderTop: `1px solid ${cc.border}`
          }}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" style={{
                color: C.sienna
              }}>
                <Calendar size={11} />
                <span className="text-[11px] font-medium" style={{
                  fontFamily: SANS
                }}>{notice.date}</span>
              </div>
              <span style={{
                color: C.sienna,
                opacity: 0.4,
                fontSize: 10
              }}>·</span>
              <div className="flex items-center gap-1.5" style={{
                color: C.sienna
              }}>
                <Clock size={11} />
                <span className="text-[11px] font-medium" style={{
                  fontFamily: SANS
                }}>{notice.readTime}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5" style={{
              color: C.sienna
            }}>
              <Eye size={11} />
              <span className="text-[10px]" style={{
                fontFamily: SANS
              }}>Building Notice</span>
            </div>
          </div>
        </div>

        <div className="px-5 space-y-5">
          {/* Body content */}
          <div className="rounded-2xl p-5 space-y-3" style={cardStyle}>
            {paragraphs.map((para, idx) => {
              const isBullet = para.startsWith('•');
              const isSubheading = para.endsWith(':') && para.length < 40;
              if (isBullet) {
                const lines = para.split('\n').filter(l => l.trim());
                return <div key={`para-${notice.id}-${idx}`} className="space-y-1.5 pl-1">
                  {lines.map((line, li) => <div key={`line-${notice.id}-${idx}-${li}`} className="flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{
                      background: cc.color
                    }} />
                    <p className="text-sm leading-relaxed" style={{
                      color: C.umber,
                      fontFamily: SANS
                    }}>{line.replace('• ', '')}</p>
                  </div>)}
                </div>;
              }
              if (isSubheading) {
                return <p key={`para-${notice.id}-${idx}`} className="text-sm font-bold" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>{para}</p>;
              }
              return <p key={`para-${notice.id}-${idx}`} className="text-sm leading-relaxed" style={{
                color: C.umber,
                fontFamily: SANS
              }}>{para}</p>;
            })}
          </div>

          {/* Tags */}
          {notice.tags.length > 0 && <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Tags</p>
            <div className="flex flex-wrap gap-2">
              {notice.tags.map(tag => <span key={tag} className="px-3 py-1.5 rounded-full text-xs font-medium" style={{
                background: C.elevated,
                color: C.umber,
                border: `1px solid ${C.border}`,
                fontFamily: SANS,
                transition: 'background 0.4s'
              }}>{tag}</span>)}
            </div>
          </div>}

          {/* Contact info strip */}
          <div className="rounded-2xl p-4 flex items-center gap-3" style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s'
          }}>
            <div className="p-2.5 rounded-xl flex-shrink-0" style={{
              background: C.goldBg,
              color: C.gold,
              border: `1px solid ${C.goldBorder}`
            }}>
              <MessageSquare size={15} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold" style={{
                color: C.espresso,
                fontFamily: SERIF,
                transition: 'color 0.4s'
              }}>Questions?</p>
              <p className="text-xs mt-0.5" style={{
                color: C.umber,
                fontFamily: SANS
              }}>Contact concierge or front desk · ext. 100</p>
            </div>
            <button onClick={() => {
              closeModal();
              openModal('chat');
            }} className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            }}>Chat</button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 pt-2">
            {notice.actionType !== 'none' && notice.actionLabel && <motion.button onClick={closeModal} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            }} whileTap={{
              scale: 0.97
            }}>
              {notice.actionType === 'rsvp' ? <Calendar size={15} /> : <CheckCircle2 size={15} />}
              <span>{notice.actionLabel}</span>
            </motion.button>}
            <button onClick={closeModal} className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold" style={{
              border: `1px solid ${C.border}`,
              color: C.umber,
              background: 'transparent',
              fontFamily: SANS
            }}>
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </BottomSheet>;
  };
  const renderAmenitiesModal = () => {
    const statusInfo: Record<string, {
      bg: string;
      color: string;
      border: string;
    }> = {
      Available: {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      },
      Busy: {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      },
      Closed: {
        bg: C.elevated,
        color: C.sienna,
        border: C.border
      }
    };

    /* ── Detail / Booking view ── */
    if (selectedAmenity) {
      const detail = AMENITY_DETAIL_DATA[selectedAmenity.id];
      const st = statusInfo[selectedAmenity.status];
      const isClosed = selectedAmenity.status === 'Closed';
      const isOpenAccess = detail.slots.length === 1 && detail.slots[0].includes('—');
      const canConfirm = isOpenAccess || !!selectedSlot;
      const handleConfirmBooking = () => {
        if (!canConfirm) return;
        setBookedAmenities(prev => ({
          ...prev,
          [selectedAmenity.id]: true
        }));
        setBookingConfirmed(true);
      };
      const iconBg = isDark ? selectedAmenity.darkIconBg : selectedAmenity.iconBg;
      const iconEl = selectedAmenity.icon as React.ReactElement;
      const largeIcon = React.cloneElement(iconEl, {
        size: 28
      } as object);
      return <BottomSheet open={activeModal === 'amenities'} onClose={closeModal} title="">
        <div className="overflow-y-auto">
          {/* ── Hero ── */}
          <div className="mx-5 mt-2 mb-5 rounded-3xl overflow-hidden" style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`
          }}>
            <div className="px-5 pt-6 pb-5">
              <div className="flex items-start justify-between mb-4">
                <motion.button onClick={() => {
                  setSelectedAmenity(null);
                  setSelectedSlot(null);
                  setBookingConfirmed(false);
                }} className="p-2 rounded-full" style={{
                  background: C.card,
                  color: C.umber,
                  border: `1px solid ${C.border}`
                }} whileTap={{
                  scale: 0.88
                }}>
                  <X size={14} />
                </motion.button>
                <span className="text-[10px] font-bold px-3 py-1 rounded-full border tracking-widest uppercase" style={{
                  background: st.bg,
                  color: st.color,
                  borderColor: st.border,
                  fontFamily: SANS
                }}>
                  {selectedAmenity.status}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{
                  background: iconBg,
                  color: selectedAmenity.iconColor,
                  border: `1.5px solid ${C.goldBorder}`,
                  boxShadow: `0 4px 16px ${selectedAmenity.iconColor}22`
                }}>
                  {largeIcon}
                </div>
                <div>
                  <h2 className="text-xl font-bold leading-tight" style={{
                    fontFamily: SERIF,
                    color: C.espresso
                  }}>{selectedAmenity.name}</h2>
                  <div className="flex items-center gap-1.5 mt-1" style={{
                    color: C.sienna
                  }}>
                    <Clock size={11} />
                    <span className="text-xs" style={{
                      fontFamily: SANS
                    }}>{selectedAmenity.hours}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={11} style={{
                      color: C.gold
                    }} />
                    <span className="text-xs font-bold" style={{
                      fontFamily: SANS,
                      color: C.gold
                    }}>{detail.rating}</span>
                    <span className="text-xs" style={{
                      fontFamily: SANS,
                      color: C.sienna
                    }}>({detail.reviews} reviews)</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Quick info tiles */}
            <div className="grid grid-cols-3 gap-2 px-5 pb-5">
              {[{
                id: 'ai-1',
                icon: <Users size={13} />,
                label: 'Capacity',
                value: `${detail.capacity} pax`
              }, {
                id: 'ai-2',
                icon: <Building2 size={13} />,
                label: 'Location',
                value: detail.floor
              }, {
                id: 'ai-3',
                icon: <CheckCircle2 size={13} />,
                label: 'Status',
                value: bookedAmenities[selectedAmenity.id] ? 'Booked' : selectedAmenity.status
              }].map(tile => <div key={tile.id} className="rounded-xl p-2.5 text-center" style={{
                background: C.card,
                border: `1px solid ${C.goldBorder}`,
                transition: 'background 0.4s'
              }}>
                <div className="flex justify-center mb-1" style={{
                  color: C.gold
                }}>{tile.icon}</div>
                <p className="text-xs font-bold leading-tight" style={{
                  fontFamily: SERIF,
                  color: C.espresso
                }}>{tile.value}</p>
                <p className="text-[10px] mt-0.5" style={{
                  fontFamily: SANS,
                  color: C.sienna
                }}>{tile.label}</p>
              </div>)}
            </div>
          </div>

          <div className="px-5 pb-32 space-y-5">
            {/* About */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>About</p>
              <p className="text-sm leading-relaxed" style={{
                color: C.umber,
                fontFamily: SANS
              }}>{detail.description}</p>
            </div>

            {/* Features */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Features & Facilities</p>
              <div className="flex flex-wrap gap-2">
                {detail.features.map(feat => <span key={feat} className="px-3 py-1.5 rounded-full text-xs font-medium" style={{
                  background: C.elevated,
                  color: C.umber,
                  border: `1px solid ${C.border}`,
                  fontFamily: SANS,
                  transition: 'background 0.4s'
                }}>{feat}</span>)}
              </div>
            </div>

            {/* Time slots */}
            {!isClosed && !isOpenAccess && detail.slots.length > 0 && <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Select a Time Slot</p>
                <div className="grid grid-cols-3 gap-2">
                  {detail.slots.map(slot => {
                  const isSelected = selectedSlot === slot;
                  return <motion.button key={slot} onClick={() => setSelectedSlot(isSelected ? null : slot)} className="py-2.5 rounded-xl text-xs font-semibold" style={isSelected ? {
                    background: goldGrad,
                    color: '#FAF7F2',
                    fontFamily: SANS
                  } : {
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    color: C.umber,
                    fontFamily: SANS,
                    transition: 'background 0.4s'
                  }} whileTap={{
                    scale: 0.95
                  }}>{slot}</motion.button>;
                })}
                </div>
              </div>}

            {/* Open-access notice */}
            {isOpenAccess && !isClosed && <div className="flex items-center gap-3 p-4 rounded-2xl" style={{
              background: C.emeraldBg,
              border: `1px solid ${C.emeraldBorder}`
            }}>
                <CheckCircle2 size={18} style={{
                color: C.emeraldText
              }} className="flex-shrink-0" />
                <p className="text-sm font-medium" style={{
                color: C.emeraldText,
                fontFamily: SANS
              }}>{detail.slots[0]}</p>
              </div>}

            {/* Rules */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Rules & Guidelines</p>
              <div className="rounded-2xl overflow-hidden" style={cardStyle}>
                {detail.rules.map((rule, i) => <div key={`rule-${selectedAmenity.id}-${i}`} className="flex items-start gap-3 px-4 py-3" style={{
                  borderBottom: i < detail.rules.length - 1 ? `1px solid ${C.borderLight}` : 'none'
                }}>
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{
                    background: C.gold
                  }} />
                  <p className="text-xs leading-relaxed" style={{
                    color: C.umber,
                    fontFamily: SANS
                  }}>{rule}</p>
                </div>)}
              </div>
            </div>
          </div>

          {/* Sticky CTA */}
          <div className="sticky bottom-0 px-5 pb-6 pt-4" style={{
            background: C.sheetBg,
            borderTop: `1px solid ${C.border}`,
            transition: 'background 0.4s'
          }}>
            <AnimatePresence mode="wait">
              {bookingConfirmed ? <motion.div key="confirmed" initial={{
                opacity: 0,
                scale: 0.95
              }} animate={{
                opacity: 1,
                scale: 1
              }} exit={{
                opacity: 0
              }} className="flex items-center justify-between px-5 py-4 rounded-2xl" style={{
                background: C.emeraldBg,
                border: `1px solid ${C.emeraldBorder}`
              }}>
                  <div className="flex items-center gap-3">
                    <motion.div initial={{
                    scale: 0
                  }} animate={{
                    scale: 1
                  }} transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 18
                  }}>
                      <CheckCircle2 size={22} style={{
                      color: C.emeraldText
                    }} />
                    </motion.div>
                    <div>
                      <p className="text-sm font-bold" style={{
                      color: C.emeraldText,
                      fontFamily: SERIF
                    }}>Booking Confirmed!</p>
                      <p className="text-xs mt-0.5" style={{
                      color: C.emeraldText,
                      fontFamily: SANS,
                      opacity: 0.8
                    }}>
                        {isOpenAccess ? 'Access granted — show app at entry' : `${selectedSlot} · ${selectedAmenity.name}`}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => {
                  setSelectedAmenity(null);
                  setSelectedSlot(null);
                  setBookingConfirmed(false);
                }} className="p-1.5 rounded-full" style={{
                  background: C.card,
                  color: C.umber
                }}>
                    <X size={13} />
                  </button>
                </motion.div> : isClosed ? <motion.div key="closed" className="w-full py-4 rounded-2xl flex items-center justify-center gap-2" style={{
                background: C.elevated,
                border: `1px solid ${C.border}`
              }}>
                  <AlertCircle size={15} style={{
                  color: C.sienna
                }} />
                  <span className="text-sm font-semibold" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Currently Closed — Under Renovation</span>
                </motion.div> : <motion.button key="book" onClick={handleConfirmBooking} disabled={!canConfirm} className="w-full py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all" style={canConfirm ? {
                background: goldGrad,
                color: '#FAF7F2',
                fontFamily: SANS
              } : {
                background: C.elevated,
                color: C.sienna,
                fontFamily: SANS
              }} whileTap={{
                scale: 0.97
              }}>
                  <span>{isOpenAccess ? `Access ${selectedAmenity.name}` : selectedSlot ? `Confirm ${selectedSlot} Booking` : 'Select a Time Slot'}</span>
                  {canConfirm && <ChevronRight size={15} />}
                </motion.button>}
            </AnimatePresence>
          </div>
        </div>
      </BottomSheet>;
    }

    /* ── List view ── */
    return <BottomSheet open={activeModal === 'amenities'} onClose={closeModal} title="Amenities">
      <div className="p-5 space-y-4">
        <div className="rounded-2xl p-4 flex items-center gap-3" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="p-2.5 rounded-xl flex-shrink-0" style={{
            background: C.goldBg,
            color: C.gold,
            border: `1px solid ${C.goldBorder}`
          }}>
            <Star size={15} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>Book any amenity</p>
            <p className="text-xs mt-0.5" style={{
              color: C.umber,
              fontFamily: SANS
            }}>Tap an amenity to view details & reserve</p>
          </div>
        </div>
        <div className="space-y-2.5">
          {AMENITIES.map((amenity, i) => {
            const st = statusInfo[amenity.status];
            const detail = AMENITY_DETAIL_DATA[amenity.id];
            return <motion.button key={amenity.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
              setSelectedAmenity(amenity);
              setSelectedSlot(null);
              setBookingConfirmed(bookedAmenities[amenity.id] ?? false);
            }} className="w-full text-left rounded-2xl p-4 flex items-center gap-4" style={cardStyle} whileTap={{
              scale: 0.98
            }} whileHover={{
              x: 2
            }}>
              <div className="p-3 rounded-xl flex-shrink-0" style={{
                background: isDark ? amenity.darkIconBg : amenity.iconBg,
                color: amenity.iconColor,
                transition: 'background 0.4s'
              }}>{amenity.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>{amenity.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-[11px]" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>{amenity.hours}</p>
                  <span className="text-[10px]" style={{
                    color: C.sienna,
                    opacity: 0.5
                  }}>·</span>
                  <div className="flex items-center gap-0.5">
                    <Star size={9} style={{
                      color: C.gold
                    }} />
                    <span className="text-[10px] font-semibold" style={{
                      fontFamily: SANS,
                      color: C.gold
                    }}>{detail.rating}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{
                  background: st.bg,
                  color: st.color,
                  borderColor: st.border,
                  fontFamily: SANS,
                  transition: 'background 0.4s'
                }}>{amenity.status}</span>
                {bookedAmenities[amenity.id] ? <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{
                  background: C.emeraldBg,
                  color: C.emeraldText,
                  fontFamily: SANS
                }}>✓ Booked</span> : <ChevronRight size={14} style={{
                  color: C.sienna,
                  opacity: 0.4
                }} />}
              </div>
            </motion.button>;
          })}
        </div>
      </div>
    </BottomSheet>;
  };
  const renderVisitorPassModal = () => {
    const passStatusInfo: Record<string, {
      bg: string;
      color: string;
      border: string;
    }> = {
      Active: {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      },
      Expired: {
        bg: C.elevated,
        color: C.sienna,
        border: C.border
      },
      Pending: {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      }
    };
    return <BottomSheet open={activeModal === 'visitor-pass'} onClose={closeModal} title="Visitor Pass">
      <div className="p-5 space-y-5">
        <div className="rounded-2xl p-5" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1" style={{
                color: C.umber,
                fontFamily: SANS
              }}>Monthly Passes</p>
              <p className="text-3xl font-bold" style={{
                fontFamily: SERIF,
                color: C.espresso,
                transition: 'color 0.4s'
              }}>2 <span className="text-base font-normal" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>remaining</span></p>
            </div>
            <div className="p-3 rounded-xl" style={{
              background: C.goldBg,
              border: `1px solid ${C.goldBorder}`
            }}><QrCode size={20} style={{
                color: C.gold
              }} /></div>
          </div>
          <Divider />
          <p className="text-[11px] mt-3" style={{
            color: C.umber,
            fontFamily: SANS
          }}>Resets on the 1st of every month</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Create New Pass</p>
          <div className="rounded-2xl p-4 space-y-3" style={cardStyle}>
            <div>
              <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Guest Name</label>
              <input type="text" value={visitorName} onChange={e => setVisitorName(e.target.value)} placeholder="e.g. John Smith" style={inputStyle} />
            </div>
            <div>
              <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Visit Date</label>
              <input type="date" value={visitorDate} onChange={e => setVisitorDate(e.target.value)} style={inputStyle} />
            </div>
            <AnimatePresence>
              {passCreated && <motion.div initial={{
                opacity: 0,
                scale: 0.95
              }} animate={{
                opacity: 1,
                scale: 1
              }} exit={{
                opacity: 0
              }} className="flex items-center gap-3 p-3 rounded-xl" style={{
                background: C.emeraldBg,
                border: `1px solid ${C.emeraldBorder}`
              }}>
                <CheckCircle2 size={15} style={{
                  color: C.emeraldText
                }} className="flex-shrink-0" />
                <p className="text-xs font-medium" style={{
                  color: C.emeraldText,
                  fontFamily: SANS
                }}>Pass created! Guest will receive a QR code via SMS.</p>
              </motion.div>}
            </AnimatePresence>
            <button onClick={() => {
              if (visitorName && visitorDate) setPassCreated(true);
            }} disabled={!visitorName || !visitorDate} className="w-full py-3 rounded-xl font-semibold text-sm transition-all tracking-wide" style={visitorName && visitorDate ? {
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            } : {
              background: C.elevated,
              color: C.sienna,
              fontFamily: SANS
            }}>Generate Pass</button>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Recent Passes</p>
          <div className="space-y-2.5">
            {VISITOR_PASSES.map(pass => {
              const ps = passStatusInfo[pass.status];
              return <div key={pass.id} className="rounded-2xl p-4 flex items-center gap-3" style={cardStyle}>
                <div className="p-2 rounded-xl flex-shrink-0" style={{
                  background: C.goldBg,
                  color: C.gold
                }}><QrCode size={15} /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{
                    color: C.espresso,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{pass.guestName}</p>
                  <p className="text-[11px] truncate" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>{pass.validUntil}</p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-1 rounded-full border" style={{
                  background: ps.bg,
                  color: ps.color,
                  borderColor: ps.border,
                  fontFamily: SANS
                }}>{pass.status}</span>
              </div>;
            })}
          </div>
        </div>
      </div>
    </BottomSheet>;
  };
  const renderDeliveryModal = () => {
    const deliveryStatusInfo: Record<string, {
      bg: string;
      color: string;
      border: string;
    }> = {
      'Awaiting Pickup': {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      },
      'Delivered': {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      },
      'In Transit': {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      }
    };
    const deliveryStatusIcons: Record<string, React.ReactNode> = {
      'Awaiting Pickup': <Package size={16} />,
      'Delivered': <CheckCircle2 size={16} />,
      'In Transit': <Truck size={16} />
    };
    const deliveryStats = [{
      id: 'ds-1',
      label: 'Awaiting',
      count: '1',
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    }, {
      id: 'ds-2',
      label: 'In Transit',
      count: '1',
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    }, {
      id: 'ds-3',
      label: 'Delivered',
      count: '1',
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    }];
    return <BottomSheet open={activeModal === 'delivery'} onClose={closeModal} title="Deliveries">
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-3 gap-2.5">
          {deliveryStats.map(stat => <div key={stat.id} className="rounded-2xl p-3 text-center border" style={{
            background: stat.bg,
            borderColor: stat.border,
            transition: 'background 0.4s'
          }}>
            <p className="text-xl font-bold" style={{
              fontFamily: SERIF,
              color: stat.color
            }}>{stat.count}</p>
            <p className="text-[11px] font-medium" style={{
              color: stat.color,
              fontFamily: SANS
            }}>{stat.label}</p>
          </div>)}
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>All Packages</p>
          <div className="space-y-2.5">
            {DELIVERIES.map(delivery => {
              const ds = deliveryStatusInfo[delivery.status];
              return <div key={delivery.id} className="rounded-2xl p-4" style={cardStyle}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-xl flex-shrink-0 border" style={{
                    background: ds.bg,
                    color: ds.color,
                    borderColor: ds.border,
                    transition: 'background 0.4s'
                  }}>{deliveryStatusIcons[delivery.status]}</div>
                  <div>
                    <p className="text-sm font-semibold" style={{
                      color: C.espresso,
                      fontFamily: SERIF,
                      transition: 'color 0.4s'
                    }}>{delivery.courier}</p>
                    <p className="text-[11px] truncate" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>{delivery.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pt-3" style={{
                  borderTop: `1px solid ${C.borderLight}`
                }}>
                  <div className="flex items-center gap-1.5 text-xs" style={{
                    color: C.sienna
                  }}><Clock size={10} /><span style={{
                      fontFamily: SANS
                    }}>{delivery.arrivalDate}</span></div>
                  <div className="flex items-center gap-1.5 text-xs" style={{
                    color: C.sienna
                  }}><MapPin size={10} /><span className="truncate" style={{
                      fontFamily: SANS
                    }}>{delivery.location}</span></div>
                </div>
              </div>;
            })}
          </div>
        </div>
      </div>
    </BottomSheet>;
  };
  const renderUtilityBillsModal = () => {
    const billStatusInfo: Record<string, {
      bg: string;
      color: string;
      border: string;
    }> = {
      Paid: {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      },
      Unpaid: {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      },
      Overdue: {
        bg: C.roseBg,
        color: C.roseText,
        border: C.roseBorder
      }
    };
    const unpaidTotal = UTILITY_BILLS.filter(b => b.status !== 'Paid').reduce((acc, b) => acc + parseFloat(b.amount.replace('AED ', '')), 0);
    return <BottomSheet open={activeModal === 'utility-bills'} onClose={closeModal} title="Utility Bills">
      <div className="p-5 space-y-5">
        <div className="rounded-2xl p-5" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1" style={{
            color: C.umber,
            fontFamily: SANS
          }}>Outstanding Balance</p>
          <p className="text-3xl font-bold" style={{
            fontFamily: SERIF,
            color: C.espresso,
            transition: 'color 0.4s'
          }}>{`AED ${unpaidTotal.toFixed(2)}`}</p>
          <p className="text-xs mt-1" style={{
            color: C.umber,
            fontFamily: SANS
          }}>Due by Nov 1, 2023</p>
          <GoldBtn className="w-full mt-4 flex items-center justify-center gap-2 py-3"><span>Pay All Bills</span><ChevronRight size={14} /></GoldBtn>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>This Month</p>
          <div className="space-y-2.5">
            {UTILITY_BILLS.map(bill => {
              const bs = billStatusInfo[bill.status];
              return <div key={bill.id} className="rounded-2xl p-4" style={cardStyle}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl flex-shrink-0 border" style={{
                    background: isDark ? bill.darkIconBg : bill.iconBg,
                    color: bill.iconColor,
                    borderColor: isDark ? bill.darkIconBg : bill.iconBg,
                    transition: 'background 0.4s'
                  }}>{bill.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold" style={{
                      color: C.espresso,
                      fontFamily: SERIF,
                      transition: 'color 0.4s'
                    }}>{bill.name}</p>
                    <p className="text-[11px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>Due {bill.dueDate}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold" style={{
                      color: C.espresso,
                      fontFamily: SERIF,
                      transition: 'color 0.4s'
                    }}>{bill.amount}</p>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{
                      background: bs.bg,
                      color: bs.color,
                      borderColor: bs.border,
                      fontFamily: SANS
                    }}>{bill.status}</span>
                  </div>
                </div>
              </div>;
            })}
          </div>
        </div>
      </div>
    </BottomSheet>;
  };
  const renderDocumentsModal = () => {
    const categories = ['All', 'Lease', 'Receipt', 'Notice', 'Other'];
    const docCategoryInfo: Record<string, {
      bg: string;
      color: string;
      border: string;
    }> = {
      Lease: {
        bg: C.skyBg,
        color: C.skyText,
        border: C.skyBorder
      },
      Receipt: {
        bg: C.emeraldBg,
        color: C.emeraldText,
        border: C.emeraldBorder
      },
      Notice: {
        bg: C.amberBg,
        color: C.amberText,
        border: C.amberBorder
      },
      Other: {
        bg: C.elevated,
        color: C.umber,
        border: C.border
      }
    };
    const filtered = selectedDocCategory === 'All' ? DOCUMENTS : DOCUMENTS.filter(d => d.category === selectedDocCategory);
    return <BottomSheet open={activeModal === 'documents'} onClose={closeModal} title="Documents">
      <div className="p-5 space-y-4">
        <AnimatePresence>
          {viewingDocument && <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: 20
          }} transition={{
            duration: 0.28,
            ease: [0.22, 1, 0.36, 1]
          }} className="rounded-2xl overflow-hidden" style={{
            border: `1px solid ${C.goldBorder}`,
            background: C.card,
            boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 32px rgba(44,36,32,0.10)',
            transition: 'background 0.4s'
          }}>
            <div className="flex items-center justify-between px-4 py-3.5" style={{
              background: C.heroGrad,
              borderBottom: `1px solid ${C.goldBorder}`,
              transition: 'background 0.4s'
            }}>
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <div className="p-2 rounded-xl flex-shrink-0" style={{
                  background: C.goldBg,
                  color: C.gold,
                  border: `1px solid ${C.goldBorder}`
                }}>{viewingDocument.icon}</div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug truncate" style={{
                    color: C.espresso,
                    fontFamily: SERIF,
                    transition: 'color 0.4s'
                  }}>{viewingDocument.name}</p>
                  <p className="text-[10px] mt-0.5" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}><span>{viewingDocument.date}</span><span> · </span><span>{viewingDocument.size}</span></p>
                </div>
              </div>
              <button onClick={() => setViewingDocument(null)} className="p-1.5 rounded-full flex-shrink-0 ml-2" style={{
                background: C.elevated,
                color: C.umber,
                border: `1px solid ${C.border}`
              }}><X size={13} /></button>
            </div>
            <div className="p-4 overflow-y-auto max-h-64" style={{
              background: isDark ? C.elevated : '#FDFBF7',
              transition: 'background 0.4s'
            }}>
              <div className="space-y-0.5">
                {(DOC_PREVIEW_LINES[viewingDocument.id] ?? ['No preview available.']).map((line, idx) => <p key={`line-${viewingDocument.id}-${idx}`} className="text-[11.5px] leading-relaxed" style={{
                  fontFamily: line === line.toUpperCase() && line.trim().length > 3 ? SERIF : SANS,
                  color: line === line.toUpperCase() && line.trim().length > 3 ? C.espresso : line.startsWith('─') ? C.border : C.umber,
                  fontWeight: line === line.toUpperCase() && line.trim().length > 3 ? 700 : 400,
                  transition: 'color 0.4s',
                  whiteSpace: 'pre-wrap'
                }}>{line || '\u00A0'}</p>)}
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-3" style={{
              borderTop: `1px solid ${C.borderLight}`,
              background: C.card,
              transition: 'background 0.4s'
            }}>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold tracking-wide" style={{
                background: goldGrad,
                color: '#FAF7F2',
                fontFamily: SANS
              }}><Download size={13} /><span>Download</span></button>
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide" style={{
                border: `1px solid ${C.gold}`,
                color: C.gold,
                background: 'transparent',
                fontFamily: SANS
              }}><Send size={13} /><span>Share</span></button>
            </div>
          </motion.div>}
        </AnimatePresence>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map(cat => <button key={cat} onClick={() => setSelectedDocCategory(cat)} className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all tracking-wide" style={selectedDocCategory === cat ? {
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          } : {
            background: C.card,
            color: C.umber,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'background 0.4s'
          }}>{cat}</button>)}
        </div>
        <div className="space-y-2.5">
          {filtered.map(doc => {
            const dc = docCategoryInfo[doc.category];
            const isViewing = viewingDocument?.id === doc.id;
            return <motion.div key={doc.id} animate={{
              borderColor: isViewing ? C.gold : C.border
            }} transition={{
              duration: 0.25
            }} className="rounded-2xl p-4" style={{
              background: isViewing ? C.goldBg : C.card,
              border: `1px solid ${isViewing ? C.gold : C.border}`,
              boxShadow: C.cardShadow,
              transition: 'background 0.4s, border-color 0.25s'
            }}>
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl flex-shrink-0 border" style={{
                  background: dc.bg,
                  color: dc.color,
                  borderColor: dc.border,
                  transition: 'background 0.4s'
                }}>{doc.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold leading-snug" style={{
                    color: C.espresso,
                    fontFamily: SERIF,
                    transition: 'color 0.4s'
                  }}>{doc.name}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{
                      background: dc.bg,
                      color: dc.color,
                      borderColor: dc.border,
                      fontFamily: SANS
                    }}>{doc.category}</span>
                    <span className="text-[11px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>{doc.date}</span>
                    <span className="text-[11px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>· {doc.size}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <motion.button onClick={() => setViewingDocument(isViewing ? null : doc)} whileTap={{
                    scale: 0.88
                  }} whileHover={{
                    scale: 1.08
                  }} className="p-2 rounded-xl transition-colors" style={isViewing ? {
                    background: goldGrad,
                    color: '#FAF7F2',
                    border: `1px solid ${C.gold}`
                  } : {
                    background: C.elevated,
                    color: C.gold,
                    border: `1px solid ${C.goldBorder}`,
                    transition: 'background 0.3s'
                  }}>
                    <Eye size={13} />
                  </motion.button>
                  <button className="p-2 rounded-xl transition-colors" style={{
                    background: C.elevated,
                    color: C.umber,
                    border: `1px solid ${C.border}`,
                    transition: 'background 0.4s'
                  }}><Download size={13} /></button>
                </div>
              </div>
            </motion.div>;
          })}
        </div>
        <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl transition-colors" style={{
          background: C.card,
          border: `1px dashed ${C.border}`,
          color: C.umber,
          fontFamily: SANS,
          transition: 'background 0.4s'
        }}>
          <Upload size={14} /><span className="text-sm font-medium">Upload Document</span>
        </button>
      </div>
    </BottomSheet>;
  };
  const renderMakePaymentModal = () => {
    const formatCardNumber = (val: string) => {
      const d = val.replace(/\D/g, '').slice(0, 16);
      return d.replace(/(.{4})/g, '$1 ').trim();
    };
    const formatExpiry = (val: string) => {
      const d = val.replace(/\D/g, '').slice(0, 4);
      if (d.length >= 3) return d.slice(0, 2) + '/' + d.slice(2);
      return d;
    };
    const handlePay = () => {
      if (paymentMethod === 'card' && (!cardNumber || !cardName || !cardExpiry || !cardCvv)) return;
      setPaymentProcessing(true);
      setTimeout(() => {
        setPaymentProcessing(false);
        setPaymentSuccess(true);
      }, 2000);
    };
    const isCardValid = cardNumber.replace(/\s/g, '').length === 16 && cardName.trim().length > 0 && cardExpiry.length === 5 && cardCvv.length >= 3;
    const canPay = paymentMethod !== 'card' || isCardValid;
    return <BottomSheet open={activeModal === 'make-payment'} onClose={closeModal} title="Make Payment">
      <div className="p-5">
        <AnimatePresence mode="wait">
          {paymentSuccess ? <motion.div key="success" initial={{
            opacity: 0,
            scale: 0.9
          }} animate={{
            opacity: 1,
            scale: 1
          }} className="flex flex-col items-center py-10 text-center">
            <motion.div initial={{
              scale: 0
            }} animate={{
              scale: 1
            }} transition={{
              type: 'spring',
              damping: 14,
              stiffness: 200,
              delay: 0.1
            }} className="w-20 h-20 rounded-full flex items-center justify-center mb-5" style={{
              background: C.emeraldBg,
              border: `1px solid ${C.emeraldBorder}`
            }}><CheckCircle2 size={44} style={{
                color: C.emeraldText
              }} /></motion.div>
            <h3 className="text-2xl font-bold mb-1" style={{
              fontFamily: SERIF,
              color: C.espresso,
              transition: 'color 0.4s'
            }}>Payment Successful</h3>
            <p className="text-sm leading-relaxed max-w-xs mb-1" style={{
              color: C.umber,
              fontFamily: SANS
            }}>Your October rent of <strong style={{
                color: C.espresso
              }}>AED 1,850.00</strong> has been processed.</p>
            <p className="text-[11px] mb-6" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{paymentMethod === 'card' ? `via •••• ${cardNumber.replace(/\s/g, '').slice(-4)}` : paymentMethod === 'apple-pay' ? 'via Apple Pay' : 'via Samsung Pay'}</p>
            <div className="w-full rounded-2xl p-4 mb-6 space-y-2.5" style={{
              background: C.elevated,
              border: `1px solid ${C.border}`,
              transition: 'background 0.4s'
            }}>
              {[{
                id: 'rc-ref',
                label: 'Reference',
                value: `TXN-${Date.now().toString().slice(-8)}`
              }, {
                id: 'rc-date',
                label: 'Date',
                value: 'Oct 27, 2023 · 10:42 AM'
              }, {
                id: 'rc-unit',
                label: 'Unit',
                value: '402 · Skyline Heights'
              }, {
                id: 'rc-amt',
                label: 'Amount',
                value: 'AED 1,850.00'
              }].map(row => <div key={row.id} className="flex items-center justify-between">
                <span className="text-xs" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{row.label}</span>
                <span className="text-xs font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{row.value}</span>
              </div>)}
            </div>
            <GoldBtn onClick={closeModal} className="w-full py-4">Done</GoldBtn>
          </motion.div> : <motion.div key="form" initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} className="space-y-5 pb-4">
            <div className="rounded-2xl p-5" style={{
              background: C.heroGrad,
              border: `1px solid ${C.goldBorder}`,
              transition: 'background 0.4s'
            }}>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1" style={{
                color: C.umber,
                fontFamily: SANS
              }}>Amount Due</p>
              <p className="text-3xl font-bold" style={{
                fontFamily: SERIF,
                color: C.espresso,
                transition: 'color 0.4s'
              }}>AED 1,850.00</p>
              <p className="text-xs mt-1" style={{
                color: C.umber,
                fontFamily: SANS
              }}>October 2023 · Unit 402</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Payment Method</p>
              <div className="grid grid-cols-3 gap-2.5">
                {PAYMENT_METHODS_DATA.map(method => <button key={method.id} onClick={() => setPaymentMethod(method.id)} className="flex flex-col items-center gap-2 p-3.5 rounded-2xl transition-all" style={paymentMethod === method.id ? {
                  border: `1.5px solid ${C.gold}`,
                  background: C.goldBg
                } : {
                  border: `1px solid ${C.border}`,
                  background: C.card,
                  boxShadow: C.cardShadow,
                  transition: 'background 0.4s'
                }}>
                  <div className="p-2 rounded-xl" style={paymentMethod === method.id ? {
                    background: goldGrad,
                    color: '#FAF7F2'
                  } : {
                    background: C.elevated,
                    color: C.umber,
                    transition: 'background 0.4s'
                  }}>{method.icon}</div>
                  <div className="text-center">
                    <p className="text-[11px] font-semibold leading-tight" style={{
                      color: C.espresso,
                      fontFamily: SANS,
                      transition: 'color 0.4s'
                    }}>{method.label}</p>
                    <p className="text-[9px] leading-tight mt-0.5" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>{method.sub}</p>
                  </div>
                </button>)}
              </div>
            </div>
            <AnimatePresence mode="wait">
              {paymentMethod === 'card' ? <motion.div key="card-form" initial={{
                opacity: 0,
                y: 8
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: -8
              }} transition={{
                duration: 0.2
              }} className="space-y-4">
                <div>
                  <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>Card Number</label>
                  <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl" style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    transition: 'background 0.4s'
                  }}>
                    <CreditCard size={14} style={{
                      color: C.gold
                    }} className="flex-shrink-0" />
                    <input type="text" inputMode="numeric" value={cardNumber} onChange={e => setCardNumber(formatCardNumber(e.target.value))} placeholder="1234 5678 9012 3456" className="flex-1 text-sm font-medium bg-transparent focus:outline-none" style={{
                      color: C.espresso,
                      fontFamily: SANS,
                      transition: 'color 0.4s'
                    }} />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>Cardholder Name</label>
                  <input type="text" value={cardName} onChange={e => setCardName(e.target.value)} placeholder="Sarah Jenkins" style={inputStyle} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>Expiry</label>
                    <input type="text" inputMode="numeric" value={cardExpiry} onChange={e => setCardExpiry(formatExpiry(e.target.value))} placeholder="MM/YY" style={inputStyle} />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>CVV</label>
                    <input type="text" inputMode="numeric" value={cardCvv} onChange={e => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="•••" style={inputStyle} />
                  </div>
                </div>
              </motion.div> : <motion.div key="wallet-info" initial={{
                opacity: 0,
                y: 8
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: -8
              }} transition={{
                duration: 0.2
              }} className="rounded-2xl p-5 flex items-center gap-4" style={cardStyle}>
                <div className="p-3 rounded-xl flex-shrink-0" style={{
                  background: C.elevated,
                  color: C.umber
                }}>{PAYMENT_METHODS_DATA.find(m => m.id === paymentMethod)?.icon}</div>
                <div className="flex-1">
                  <p className="font-semibold text-sm" style={{
                    color: C.espresso,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{paymentMethod === 'apple-pay' ? 'Apple Pay Ready' : 'Samsung Pay Ready'}</p>
                  <p className="text-xs mt-0.5" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>{paymentMethod === 'apple-pay' ? 'Authenticate with Face ID or Touch ID to pay' : 'Hold your phone near the terminal or use NFC'}</p>
                </div>
                <CheckCircle2 size={18} style={{
                  color: C.gold
                }} className="flex-shrink-0" />
              </motion.div>}
            </AnimatePresence>
            <div className="flex items-center gap-2 py-1">
              <div className="flex-1 h-px" style={{
                background: C.border
              }} />
              <div className="flex items-center gap-1.5" style={{
                color: C.sienna,
                opacity: 0.5
              }}>
                <Lock size={9} /><span className="text-[10px] font-medium" style={{
                  fontFamily: SANS
                }}>256-bit SSL encrypted</span>
              </div>
              <div className="flex-1 h-px" style={{
                background: C.border
              }} />
            </div>
            <button onClick={handlePay} disabled={!canPay || paymentProcessing} className="w-full py-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2" style={canPay && !paymentProcessing ? {
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            } : {
              background: C.elevated,
              color: C.sienna,
              fontFamily: SANS
            }}>
              {paymentProcessing ? <motion.div animate={{
                rotate: 360
              }} transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'linear'
              }} className="w-5 h-5 rounded-full border-2" style={{
                borderColor: `${C.gold}30`,
                borderTopColor: C.gold
              }} /> : <span>{paymentMethod === 'card' ? 'Pay AED 1,850.00' : paymentMethod === 'apple-pay' ? 'Pay with Apple Pay' : 'Pay with Samsung Pay'}</span>}
            </button>
          </motion.div>}
        </AnimatePresence>
      </div>
    </BottomSheet>;
  };
  const renderNotificationsModal = () => {
    const categoryLabels: Record<string, string> = {
      payment: 'Payment',
      maintenance: 'Maintenance',
      community: 'Community',
      delivery: 'Delivery',
      alert: 'Alert'
    };
    return <BottomSheet open={activeModal === 'notifications'} onClose={closeModal} title="Notifications">
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            {unreadCount > 0 ? <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            }}>{unreadCount} unread</span> : <span className="px-2.5 py-1 text-[11px] font-medium rounded-full border" style={{
              background: C.emeraldBg,
              color: C.emeraldText,
              borderColor: C.emeraldBorder,
              fontFamily: SANS
            }}>All caught up</span>}
          </div>
          {unreadCount > 0 && <button onClick={handleMarkAllRead} className="text-xs font-semibold uppercase tracking-widest" style={{
            color: C.gold,
            fontFamily: SANS
          }}>Mark all read</button>}
        </div>
        <div className="space-y-2">
          {notifications.map(notif => <button key={notif.id} onClick={() => handleMarkRead(notif.id)} className="w-full text-left rounded-2xl p-4 transition-all" style={notif.read ? {
            ...cardStyle
          } : {
            background: C.goldBg,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s'
          }}>
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl flex-shrink-0" style={{
                background: isDark ? notif.darkIconBg : notif.iconBg,
                color: notif.iconColor,
                transition: 'background 0.4s'
              }}>{notif.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-0.5">
                  <p className="text-sm leading-snug" style={{
                    color: notif.read ? C.umber : C.espresso,
                    fontWeight: notif.read ? 400 : 600,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{notif.title}</p>
                  {!notif.read && <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{
                    background: C.gold
                  }} />}
                </div>
                <p className="text-[11px] leading-relaxed mb-1.5" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{notif.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{
                    background: isDark ? notif.darkIconBg : notif.iconBg,
                    color: notif.iconColor,
                    borderColor: isDark ? notif.darkIconBg : notif.iconBg,
                    fontFamily: SANS
                  }}>{categoryLabels[notif.category]}</span>
                  <span className="text-[10px] font-medium" style={{
                    color: C.sienna,
                    opacity: 0.6,
                    fontFamily: SANS
                  }}>{notif.time}</span>
                </div>
              </div>
            </div>
          </button>)}
        </div>
      </div>
    </BottomSheet>;
  };
  return <motion.div className="flex flex-col min-h-screen max-w-md mx-auto relative overflow-hidden" animate={{
    background: C.bg
  }} transition={{
    duration: 0.45,
    ease: [0.22, 1, 0.36, 1]
  }} style={{
    fontFamily: SANS
  }}>
    <AnimatePresence>
      {isMenuOpen && <div>
        <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setIsMenuOpen(false)} className="absolute inset-0 z-40 backdrop-blur-sm" style={{
          background: C.overlayBg
        }} />
        <motion.div initial={{
          x: '-100%'
        }} animate={{
          x: 0
        }} exit={{
          x: '-100%'
        }} transition={{
          type: 'spring',
          damping: 30,
          stiffness: 240
        }} className="absolute inset-y-0 left-0 w-4/5 z-50 p-6 flex flex-col" style={{
          background: C.menuBg,
          borderRight: `1px solid ${C.border}`,
          boxShadow: isDark ? '4px 0 24px rgba(0,0,0,0.4)' : '4px 0 24px rgba(44,36,32,0.10)',
          transition: 'background 0.4s, border-color 0.4s'
        }}>
          <div className="mb-8">
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                background: goldGrad
              }}><span className="font-bold text-xs" style={{
                  color: '#FAF7F2',
                  fontFamily: SERIF
                }}>D</span></div>
              <div>
                <h2 className="text-sm font-semibold tracking-widest uppercase" style={{
                  fontFamily: SERIF,
                  color: C.espresso,
                  transition: 'color 0.4s'
                }}>Darsync</h2>
                <p className="text-[9px] tracking-[0.25em] uppercase" style={{
                  color: C.gold,
                  fontFamily: SANS
                }}>Resident Portal</p>
              </div>
            </div>
            <p className="text-xs mt-1" style={{
              color: C.sienna,
              paddingLeft: '2.625rem',
              fontFamily: SANS
            }}>Unit 402 · Active Lease</p>
          </div>
          <div className="h-px mb-5" style={{
            background: `linear-gradient(90deg, ${C.goldBorder}, transparent)`
          }} />
          <div className="space-y-1 flex-1">
            {SIDE_MENU_ITEMS.map(item => <button key={item.id} onClick={() => openModal(item.modal)} className="w-full text-left p-3.5 rounded-xl flex items-center gap-3 transition-colors" style={{
              color: C.umber
            }}>
              <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: C.goldBg,
                color: C.gold,
                border: `1px solid ${C.goldBorder}`,
                transition: 'background 0.4s'
              }}>{item.icon}</div>
              <span className="font-medium text-sm" style={{
                fontFamily: SANS
              }}>{item.label}</span>
              <ChevronRight size={13} className="ml-auto" style={{
                color: C.sienna,
                opacity: 0.4
              }} />
            </button>)}
          </div>
          <div className="mt-auto pt-5" style={{
            borderTop: `1px solid ${C.border}`
          }}>
            <div className="flex items-center gap-3 p-3.5 rounded-2xl mb-3" style={{
              background: C.heroGrad,
              border: `1px solid ${C.goldBorder}`,
              transition: 'background 0.4s'
            }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0" style={{
                background: goldGrad,
                color: '#FAF7F2',
                fontFamily: SERIF
              }}>C</div>
              <div>
                <p className="text-sm font-medium" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>Concierge</p>
                <p className="text-[10px]" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>24/7 Resident Support</p>
              </div>
              <button onClick={() => {
                setIsMenuOpen(false);
                openModal('chat');
              }}><MessageSquare size={16} className="ml-auto" style={{
                  color: C.gold
                }} /></button>
            </div>
          </div>
        </motion.div>
      </div>}
    </AnimatePresence>

    {renderEventsModal()}
    {renderHelpModal()}
    {renderNewRequestModal()}
    {renderChatModal()}
    {renderPersonalInfoModal()}
    {renderAddressParkingModal()}
    {renderAppSettingsModal()}
    {renderLogoutModal()}
    {renderAmenitiesModal()}
    {renderVisitorPassModal()}
    {renderDeliveryModal()}
    {renderUtilityBillsModal()}
    {renderDocumentsModal()}
    {renderNoticesModal()}
    {renderNotificationsModal()}
    {renderMakePaymentModal()}
    {renderPropertyListingsModal()}
    {renderRequestDetailModal()}
    {renderPaymentDetailModal()}
    {renderNoticeDetailModal()}

    <motion.header className="px-5 py-4 flex items-center justify-between sticky top-0 z-30" animate={{
      background: C.headerBg,
      borderBottomColor: C.border
    }} transition={{
      duration: 0.45
    }} style={{
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${C.border}`
    }}>
      <motion.button onClick={() => setIsMenuOpen(true)} className="p-2 -ml-1" style={{
        color: C.umber,
        transition: 'color 0.4s'
      }} whileTap={{
        scale: 0.88,
        rotate: -10
      }} whileHover={{
        color: C.gold
      }} transition={{
        duration: 0.15
      }}><Menu size={22} /></motion.button>
      <button onClick={() => openModal('property-listings')} className="flex items-center gap-2">
        <div className="w-6 h-6 rounded flex items-center justify-center" style={{
          background: goldGrad
        }}><span className="font-bold text-[10px]" style={{
            color: '#FAF7F2',
            fontFamily: SERIF
          }}>D</span></div>
        <div className="text-left"><span className="font-semibold text-sm tracking-[0.12em] uppercase" style={{
            fontFamily: SERIF,
            color: C.espresso,
            transition: 'color 0.4s'
          }}>Darsync</span></div>
        <ChevronDown size={12} style={{
          color: C.gold
        }} />
      </button>
      <div className="flex items-center gap-2">
        <DarkModeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
        <motion.button onClick={() => openModal('notifications')} className="relative p-2 -mr-1 rounded-xl" style={{
          color: C.gold,
          transition: 'color 0.4s'
        }} whileTap={{
          scale: 0.88
        }} whileHover={{
          scale: 1.08
        }} transition={{
          duration: 0.15
        }}>
          <Bell size={22} strokeWidth={1.8} />
          {notifications.some(n => !n.read) && <motion.span className="absolute top-2 right-2 w-2 h-2 rounded-full border-2" style={{
            background: '#C85A5A',
            borderColor: C.headerBg
          }} animate={{
            scale: [1, 1.3, 1]
          }} transition={{
            duration: 1.6,
            repeat: Infinity,
            repeatDelay: 2
          }} />}
        </motion.button>
      </div>
    </motion.header>

    <div className="h-px w-full" style={{
      background: `linear-gradient(90deg, transparent 5%, ${isDark ? 'rgba(212,175,106,0.25)' : 'rgba(184,146,74,0.3)'} 50%, transparent 95%)`,
      transition: 'background 0.4s'
    }} />

    <main className="flex-1 overflow-y-auto">
      <AnimatePresence mode="wait">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'payments' && renderPayments()}
        {activeTab === 'requests' && renderRequests()}
        {activeTab === 'community' && renderCommunity()}
        {activeTab === 'profile' && renderProfile()}
      </AnimatePresence>
    </main>

    <motion.nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto px-6 py-3 flex justify-between items-center z-40" animate={{
      background: C.navBg,
      borderTopColor: C.border
    }} transition={{
      duration: 0.45
    }} style={{
      backdropFilter: 'blur(24px)',
      borderTop: `1px solid ${C.border}`
    }}>
      <div className="absolute top-0 left-10 right-10 h-px" style={{
        background: `linear-gradient(90deg, transparent, ${isDark ? 'rgba(212,175,106,0.2)' : 'rgba(184,146,74,0.25)'}, transparent)`,
        transition: 'background 0.4s'
      }} />
      {[{
        tab: 'home' as Tab,
        icon: Home,
        label: 'Home'
      }, {
        tab: 'payments' as Tab,
        icon: CreditCard,
        label: 'Payments'
      }, {
        tab: 'requests' as Tab,
        icon: Settings,
        label: 'Requests'
      }, {
        tab: 'community' as Tab,
        icon: MessageSquare,
        label: 'Social'
      }, {
        tab: 'profile' as Tab,
        icon: User,
        label: 'Profile'
      }].map(item => <motion.button key={item.tab} onClick={() => setActiveTab(item.tab)} className="flex flex-col items-center gap-1 relative" style={{
        color: activeTab === item.tab ? C.gold : C.sienna
      }} animate={{
        color: activeTab === item.tab ? C.gold : C.sienna
      }} transition={{
        duration: 0.25
      }} whileTap={{
        scale: 0.85
      }}>
        <motion.div animate={{
          scale: activeTab === item.tab ? 1.15 : 1,
          y: activeTab === item.tab ? -2 : 0
        }} transition={{
          type: 'spring',
          stiffness: 340,
          damping: 22
        }}>
          <item.icon size={21} fill={activeTab === item.tab ? 'currentColor' : 'none'} strokeWidth={activeTab === item.tab ? 1.5 : 1.8} />
        </motion.div>
        <span className="text-[9px] font-semibold tracking-wide" style={{
          fontFamily: SANS
        }}>{item.label}</span>
        {activeTab === item.tab && <motion.div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" layoutId="navDot" style={{
          background: C.gold
        }} transition={{
          type: 'spring',
          stiffness: 380,
          damping: 28
        }} />}
      </motion.button>)}
    </motion.nav>
  </motion.div>;
};