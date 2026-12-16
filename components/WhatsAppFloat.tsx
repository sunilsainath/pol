import { MessageCircle } from 'lucide-react';
export default function WhatsAppFloat({ number }: { number: string }) {
  if (!number) return null;
  return (
    <a href={`https://wa.me/${number}?text=${encodeURIComponent('Hi Presence of Love! I would like to enquire about a photoshoot.')}`}
      target="_blank" rel="noreferrer" aria-label="WhatsApp"
      style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))', right: 'max(1.25rem, env(safe-area-inset-right))' }}
      className="fixed z-50 w-12 h-12 sm:w-14 sm:h-14 p-3 sm:p-3.5 rounded-full bg-[#25D366] text-white grid place-items-center shadow-soft hover:scale-105 transition">
      <MessageCircle />
    </a>
  );
}
