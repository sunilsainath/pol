import type { CarouselSlide, GalleryImage, Service, Testimonial } from './types';

const img = (seed: string, w = 1600) => `https://images.unsplash.com/${seed}?q=80&w=${w}&auto=format&fit=crop`;

export const demoServices: Service[] = [
  { id: 's-wed', name: 'Weddings', slug: 'weddings', description: 'Timeless wedding stories', parent_section: 'events', display_order: 1, is_active: true, cover_image: img('photo-1519741497674-611481863552') },
  { id: 's-pre', name: 'Pre-wedding', slug: 'pre-wedding', description: 'Romantic pre-wedding shoots', parent_section: 'events', display_order: 2, is_active: true, cover_image: img('photo-1511285560929-80b456fea0bc') },
  { id: 's-bday', name: 'Birthday & Events', slug: 'birthday-events', description: 'Joyful celebrations', parent_section: 'events', display_order: 3, is_active: true, cover_image: img('photo-1530103862676-de8c9debad1d') },
  { id: 's-corp', name: 'Corporate', slug: 'corporate', description: 'Polished corporate stories', parent_section: 'events', display_order: 4, is_active: true, cover_image: img('photo-1511578314322-379afb476865') },
  { id: 's-trad', name: 'Traditional Events', slug: 'traditional', description: 'Culture & rituals', parent_section: 'events', display_order: 5, is_active: true, cover_image: img('photo-1583939003579-730e3918a45a') },
  { id: 's-fam', name: 'Family Portraits', slug: 'family', description: 'Warm family moments', parent_section: 'events', display_order: 6, is_active: true, cover_image: img('photo-1511895426328-dc8714191300') },
  { id: 's-kids', name: 'Kids Portraits', slug: 'kids-portraits', description: 'Playful kids portraits', parent_section: 'kids', display_order: 1, is_active: true, cover_image: img('photo-1503454537195-1dcabb73ffb9') },
  { id: 's-baby', name: 'Baby Photography', slug: 'baby', description: 'Tender baby moments', parent_section: 'kids', display_order: 2, is_active: true, cover_image: img('photo-1519689680058-324335c77eba') },
  { id: 's-new', name: 'Newborn', slug: 'newborn', description: 'First days, forever', parent_section: 'kids', display_order: 3, is_active: true, cover_image: img('photo-1555252333-9f8e92e65df9') },
  { id: 's-mat', name: 'Maternity', slug: 'maternity', description: 'Glowing motherhood', parent_section: 'kids', display_order: 4, is_active: true, cover_image: img('photo-1555252333-9f8e92e65df9') },
];

export const demoSlides: CarouselSlide[] = [
  { id: 'c1', title: 'Every Moment Deserves to Be Remembered', subtitle: 'Weddings · Portraits · Celebrations', image_path: img('photo-1519741497674-611481863552', 2000), cta_label: 'Book a Session', cta_url: '/book', display_order: 1, is_active: true },
  { id: 'c2', title: 'Cinematic Wedding Stories', subtitle: 'Emotion, light and legacy', image_path: img('photo-1511285560929-80b456fea0bc', 2000), cta_label: 'Explore Events', cta_url: '/events', display_order: 2, is_active: true },
  { id: 'c3', title: 'Childhood, Beautifully Kept', subtitle: 'Kids · Newborn · Family', image_path: img('photo-1503454537195-1dcabb73ffb9', 2000), cta_label: 'Explore Kids', cta_url: '/kids', display_order: 3, is_active: true },
];

export const demoGallery: GalleryImage[] = [
  { id: 'g1', title: 'Golden Hour Vows', description: 'Wedding', image_path: img('photo-1519741497674-611481863552', 1200), thumbnail_path: null, section: 'events', service_id: 's-wed', is_featured: true, display_order: 1, is_published: true, created_at: new Date().toISOString() },
  { id: 'g2', title: 'The First Dance', description: 'Wedding', image_path: img('photo-1511285560929-80b456fea0bc', 1200), thumbnail_path: null, section: 'events', service_id: 's-pre', is_featured: true, display_order: 2, is_published: true, created_at: new Date().toISOString() },
  { id: 'g3', title: 'Birthday Joy', description: 'Celebration', image_path: img('photo-1530103862676-de8c9debad1d', 1200), thumbnail_path: null, section: 'events', service_id: 's-bday', is_featured: true, display_order: 3, is_published: true, created_at: new Date().toISOString() },
  { id: 'g4', title: 'Sacred Rituals', description: 'Traditional', image_path: img('photo-1583939003579-730e3918a45a', 1200), thumbnail_path: null, section: 'events', service_id: 's-trad', is_featured: true, display_order: 4, is_published: true, created_at: new Date().toISOString() },
  { id: 'g5', title: 'Corporate Elegance', description: 'Corporate', image_path: img('photo-1511578314322-379afb476865', 1200), thumbnail_path: null, section: 'events', service_id: 's-corp', is_featured: false, display_order: 5, is_published: true, created_at: new Date().toISOString() },
  { id: 'g6', title: 'Together Always', description: 'Family', image_path: img('photo-1511895426328-dc8714191300', 1200), thumbnail_path: null, section: 'events', service_id: 's-fam', is_featured: false, display_order: 6, is_published: true, created_at: new Date().toISOString() },
  { id: 'k1', title: 'Little Explorer', description: 'Kids portrait', image_path: img('photo-1503454537195-1dcabb73ffb9', 1200), thumbnail_path: null, section: 'kids', service_id: 's-kids', is_featured: true, display_order: 1, is_published: true, created_at: new Date().toISOString() },
  { id: 'k2', title: 'Pure Innocence', description: 'Baby', image_path: img('photo-1519689680058-324335c77eba', 1200), thumbnail_path: null, section: 'kids', service_id: 's-baby', is_featured: true, display_order: 2, is_published: true, created_at: new Date().toISOString() },
  { id: 'k3', title: 'New Beginnings', description: 'Newborn', image_path: img('photo-1555252333-9f8e92e65df9', 1200), thumbnail_path: null, section: 'kids', service_id: 's-new', is_featured: true, display_order: 3, is_published: true, created_at: new Date().toISOString() },
  { id: 'k4', title: 'Giggle Box', description: 'Birthday', image_path: img('photo-1560785496-3c9d27877182', 1200), thumbnail_path: null, section: 'kids', service_id: 's-bday', is_featured: false, display_order: 4, is_published: true, created_at: new Date().toISOString() },
];

export const demoTestimonials: Testimonial[] = [
  { id: 't1', client_name: 'Aarav & Diya', feedback: 'They didn’t just take photos — they bottled our emotions. Every frame feels like poetry.', client_image: null, rating: 5, service_id: 's-wed', display_order: 1, is_published: true },
  { id: 't2', client_name: 'Meera S.', feedback: 'The newborn shoot was so gentle and patient. The pictures made us cry happy tears.', client_image: null, rating: 5, service_id: 's-new', display_order: 2, is_published: true },
  { id: 't3', client_name: 'Rohan Kapoor', feedback: 'Premium, punctual and deeply creative. Our corporate event looked cinematic.', client_image: null, rating: 5, service_id: 's-corp', display_order: 3, is_published: true },
];

export const defaultSettings: Record<string, string> = {
  brand_name: 'Presence of Love',
  tagline: 'Every Moment Deserves to Be Remembered.',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@presenceoflove.in',
  address: 'Hyderabad, India',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  youtube: 'https://youtube.com',
  about_preview: 'Presence of Love is a boutique photography agency devoted to emotion, light and legacy. We capture weddings, childhood and celebration with an editorial, cinematic eye — so every glance, tear and laugh lives on forever.',
  events_cover: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
  kids_cover: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1400&auto=format&fit=crop',
  about_difference: 'We shoot fewer weddings so each couple gets our full heart, not a time slot.\nA dedicated kids & newborn specialist — patience trained, safety certified.\nCinematic colour science: every gallery graded like a film, not filtered like a feed.\nSame team from first call to final album — no freelancers you have never met.\nPreview within 48 hours, full gallery in 14 days — guaranteed in writing.',
  equipment_list: 'Sony A7 IV & A7S III full-frame mirrorless cameras — dual shooters at every wedding\n85mm f/1.4 GM & 35mm f/1.4 GM lenses — creamy portraits, honest wide stories\nProfoto B10 & Godox AD200Pro lighting — soft, flattering light anywhere\nDJI Mini 4 Pro drone — sweeping venue & venue-establishing aerials\nRode & DJI wireless audio — crystal-clear vows and speeches\nCalibrated editing suite — film-grade colour, premium retouching',
  team: JSON.stringify([
    { name: 'Manoj', role: 'Founder', bio: 'The vision behind Presence of Love — leads every shoot with heart, craft and calm.', photo: '' },
    { name: 'Srikanth', role: 'Co-founder', bio: 'Keeps every celebration running beautifully — from first enquiry to final gallery delivery.', photo: '' },
  ]),
  commitment: 'On-time, every time — or your preview gallery is free.\nYour raw emotions stay yours — we never sell or misuse your images.\nBackup of every frame in three places for one full year.\nOne point of contact from booking to album delivery.\nIf you do not love your preview, we re-shoot the session free.',
};
