// Floating WhatsApp button (har page pe)
export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917039006300"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 z-[999] h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25D366] text-white text-2xl sm:text-3xl flex items-center justify-center shadow-lg active:scale-95 sm:hover:scale-110 transition-transform"
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  );
}
