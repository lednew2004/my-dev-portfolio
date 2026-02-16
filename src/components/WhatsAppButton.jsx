import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "5586994410695"; // seu número no formato internacional (55=Brasil + DDD + número)
  const message = "Olá Wendel!"; // mensagem inicial

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center z-50 transition-all duration-300 hover:scale-110"
      aria-label="WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
