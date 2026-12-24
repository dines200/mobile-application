import type { EmergencyContact, KitItem } from '../types';

export const DEFAULT_KIT_ITEMS: KitItem[] = [
  { id: 'kit-1', name: 'Adhesive bandages (assorted sizes)', category: 'Wound Care', checked: true },
  { id: 'kit-2', name: 'Sterile gauze pads & medical tape', category: 'Wound Care', checked: true },
  { id: 'kit-3', name: 'Antiseptic wipes (alcohol-free)', category: 'Wound Care', checked: false },
  { id: 'kit-4', name: 'Disposable nitrile gloves (2 pairs)', category: 'Essentials', checked: true },
  { id: 'kit-5', name: 'Elastic crepe bandage (for sprains)', category: 'Wound Care', checked: false },
  { id: 'kit-6', name: 'Instant cold pack', category: 'Tools & Safety', checked: false },
  { id: 'kit-7', name: 'Blunt-tip safety scissors & tweezers', category: 'Tools & Safety', checked: false },
  { id: 'kit-8', name: 'Oral rehydration salts (ORS packets)', category: 'Campus Extras', checked: true },
  { id: 'kit-9', name: 'CPR pocket mask / face shield', category: 'Essentials', checked: false },
  { id: 'kit-10', name: 'Digital thermometer', category: 'Tools & Safety', checked: false },
  { id: 'kit-11', name: 'Emergency whistle & mini flashlight', category: 'Campus Extras', checked: false },
  { id: 'kit-12', name: 'Student ID & medical allergy card', category: 'Essentials', checked: true },
];

export const DEFAULT_CONTACTS: EmergencyContact[] = [
  { id: 'c-1', name: 'Emergency Services (SOS)', relation: 'National Emergency', phone: '112' },
  { id: 'c-2', name: 'Campus Health / Nurse Desk', relation: 'School / College Clinic', phone: '555-0140' },
  { id: 'c-3', name: 'Campus Security / Hostel Warden', relation: '24/7 Campus Help', phone: '555-0199' },
];
