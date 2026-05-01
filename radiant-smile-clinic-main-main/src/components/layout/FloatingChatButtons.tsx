import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";

const FloatingChatButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Replace with actual phone number
  const phoneNumber = "919810148906"; // Format: country code + number (no + or spaces)
  
  const whatsappNumber = `${phoneNumber}`;
  const callNumber = `tel:+${phoneNumber}`;

  const whatsappMessage = "Hello! I would like to book an appointment.";

  return (
    <>
      {/* Main Toggle Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 right-6 z-50"
      >
        {!isOpen ? (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="h-16 w-16 rounded-full bg-gradient-teal shadow-2xl flex items-center justify-center text-primary-foreground hover:opacity-90 transition-opacity"
            aria-label="Contact us"
          >
            <MessageCircle className="h-7 w-7" />
          </motion.button>
        ) : (
          <motion.button
            initial={{ rotate: 0 }}
            animate={{ rotate: 180 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(false)}
            className="h-16 w-16 rounded-full bg-red-500 shadow-2xl flex items-center justify-center text-white hover:bg-red-600 transition-colors"
            aria-label="Close menu"
          >
            <X className="h-7 w-7" />
          </motion.button>
        )}
      </motion.div>

      {/* Action Buttons */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-3">
            {/* WhatsApp Button */}
            <motion.a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, scale: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="group relative flex items-center gap-3 bg-green-500 text-white px-5 py-3.5 rounded-full shadow-lg hover:bg-green-600 transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="font-semibold text-sm">WhatsApp</span>
              
              {/* Tooltip */}
              <span className="absolute -left-24 top-1/2 -translate-y-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Chat on WhatsApp
              </span>
            </motion.a>

            {/* Call Button */}
            <motion.a
              href={callNumber}
              initial={{ opacity: 0, y: 20, scale: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="group relative flex items-center gap-3 bg-blue-500 text-white px-6 py-3.5 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
              aria-label="Call now"
            >
              <Phone className="h-5 w-5" />
              <span className="font-semibold text-sm">Call Now</span>
              
              {/* Tooltip */}
              <span className="absolute -left-20 top-1/2 -translate-y-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                +91 98101 48906
              </span>
            </motion.a>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChatButtons;
