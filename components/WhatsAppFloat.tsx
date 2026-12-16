import { MessageCircle } from 'lucide-react';
export default function WhatsAppFloat({ number }: { number: string }) {
  if (!number) return null;
  return (
    <a href={`https://wa.me/${number}?text=${encodeURIComponent('Hi Presence of Love! I would like to enquire about a photoshoot.')}`}
      target="_blank" rel="noreferrer" aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-soft hover:scale-105 transition">
      <MessageCircle />
    </a>
  );
}
