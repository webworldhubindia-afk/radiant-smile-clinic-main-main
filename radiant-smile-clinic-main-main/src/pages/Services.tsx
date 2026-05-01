import { motion } from "framer-motion";
import { Sparkles, Shield, Clock, Heart, Star, Smile, Eye, Zap } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";

const services = [
  { icon: Clock, title: "Teeth Cleaning", desc: "Professional dental cleaning removes plaque and tartar buildup that regular brushing can't reach. Our thorough cleaning process includes scaling, polishing, and fluoride treatment to maintain your oral health and prevent gum disease.", features: ["Deep scaling & polishing", "Fluoride treatment", "Gum health assessment"] },
  { icon: Sparkles, title: "Teeth Whitening", desc: "Achieve a dazzling, confident smile with our professional whitening treatments. We use advanced light-activated technology that can brighten your teeth by up to 8 shades in a single session.", features: ["In-office laser whitening", "Take-home whitening kits", "Long-lasting results"] },
  { icon: Shield, title: "Dental Implants", desc: "Replace missing teeth with permanent, natural-looking dental implants. Our state-of-the-art implant technology ensures a comfortable procedure with exceptional, long-lasting results.", features: ["Titanium implant posts", "Custom crown fitting", "Lifetime durability"] },
  { icon: Heart, title: "Braces & Aligners", desc: "Straighten your teeth with modern orthodontic solutions including traditional braces and clear aligners. We create personalized treatment plans for patients of all ages.", features: ["Clear aligners (Invisalign)", "Ceramic braces", "Retainer programs"] },
  { icon: Star, title: "Root Canal Treatment", desc: "Save your natural tooth with our painless root canal procedures. Using advanced rotary instruments and digital imaging, we ensure precise and comfortable treatment.", features: ["Pain-free procedure", "Same-day treatment", "Crown restoration"] },
  { icon: Smile, title: "Cosmetic Dentistry", desc: "Transform your smile with our range of cosmetic dental procedures including veneers, bonding, and complete smile makeovers tailored to your aesthetic goals.", features: ["Porcelain veneers", "Dental bonding", "Smile design"] },
  { icon: Eye, title: "Pediatric Dentistry", desc: "Gentle, child-friendly dental care that makes every visit fun. Our pediatric specialists are trained to handle children's dental needs with care and patience.", features: ["Child-friendly environment", "Preventive care", "Sealants & fluoride"] },
  { icon: Zap, title: "Emergency Dental Care", desc: "Immediate dental care for urgent situations including toothaches, broken teeth, and dental injuries. Our emergency team is available to provide prompt relief.", features: ["Same-day appointments", "Pain management", "Trauma care"] },
];

const Services = () => (
  <Layout>
    <section className="bg-gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground mb-4">
          Our Services
        </motion.h1>
        <p className="text-primary-foreground/70 max-w-xl mx-auto">Comprehensive dental solutions for every need</p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-card p-8 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all group"
            >
              <div className="flex items-start gap-5">
                <div className="h-14 w-14 rounded-xl bg-teal-light flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                  <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.desc}</p>
                  <ul className="space-y-1.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-gradient-teal">
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-heading font-bold text-primary-foreground mb-4">Need a Consultation?</h2>
        <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">Our experts are ready to help you choose the right treatment plan.</p>
        <Link to="/contact" className="inline-block bg-background text-primary px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity">
          Contact Us Today
        </Link>
      </div>
    </section>
  </Layout>
);

export default Services;
