import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Navigation } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you! We'll contact you soon.",
    });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-hero py-20 text-center text-white">
        <h1 className="text-5xl font-bold mb-3">Contact Us</h1>
        <p>We’d love to hear from you</p>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-10">

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold">Get In Touch</h2>

            <div className="flex gap-4">
              <MapPin className="text-teal-600" />
              <p>
                Dr. Khan Dental Clinic, Sabzi mandi, E 236, Sector 12, Mirzapur,
                Pratap Vihar, Ghaziabad, UP
              </p>
            </div>

            <div className="flex gap-4">
              <Phone className="text-teal-600" />
              <p>+91 9810148906</p>
            </div>

            <div className="flex gap-4">
              <Mail className="text-teal-600" />
              <p>info@dentalcare.com</p>
            </div>

            <div className="flex gap-4">
              <Clock className="text-teal-600" />
              <p>Mon - Sat: 9 AM - 7 PM</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-white p-8 shadow rounded-xl">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-3 border mb-3 rounded"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 border mb-3 rounded"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full p-3 border mb-3 rounded"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <textarea
                placeholder="Message"
                className="w-full p-3 border mb-4 rounded"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button className="bg-teal-600 text-white px-6 py-3 rounded flex items-center gap-2">
                <Send size={16} /> Send
              </button>
            </form>
          </div>
        </div>

        {/* GOOGLE MAP */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16"
        >
          <h2 className="text-3xl font-bold text-center mb-6">
            Find Us on Google Maps
          </h2>

          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://maps.google.com/maps?q=Dr%20Khan%20Dental%20Clinic%20Ghaziabad&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              title="Dr Khan Dental Clinic Map"
            ></iframe>
          </div>

          <div className="text-center mt-6">
            <a
              href="https://share.google/k1vrvmtjFALAYIVvJ"
              target="_blank"
              className="bg-teal-600 text-white px-6 py-3 rounded inline-flex gap-2 items-center"
            >
              <Navigation size={18} />
              Get Directions
            </a>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
};

export default Contact;