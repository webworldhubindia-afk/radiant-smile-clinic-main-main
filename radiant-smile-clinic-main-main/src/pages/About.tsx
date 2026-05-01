import { motion } from "framer-motion";
import { Award, Target, Eye, Heart, CheckCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import hero2 from "@/assets/hero-2.jpg";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";

const About = () => (
  <Layout>
    {/* Page Header */}
    <section className="bg-gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground mb-4">
          About DentalCare
        </motion.h1>
        <p className="text-primary-foreground/70 max-w-xl mx-auto">Dedicated to providing exceptional dental care since 2009</p>
      </div>
    </section>

    {/* History */}
    <section className="section-padding">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <img src={hero2} alt="Our clinic" className="rounded-2xl shadow-lg w-full" loading="eager" decoding="sync" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Story</span>
          <h2 className="text-3xl font-heading font-bold mt-2 mb-4 text-foreground">A Legacy of Excellence in Dental Care</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Founded in 2009, DentalCare began with a simple mission: to provide world-class dental care in a comfortable,
            patient-centered environment. What started as a small practice has grown into one of the most trusted dental
            clinics in the region.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Over the years, we've invested in the latest dental technology and continually expanded our team of specialists
            to offer comprehensive dental solutions under one roof. Our commitment to excellence has earned us numerous
            awards and the trust of over 10,000 patients.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {["10,000+ Patients", "25+ Specialists", "15+ Years", "50+ Awards"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <CheckCircle className="h-4 w-4 text-primary" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="section-padding bg-surface">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Our Mission", text: "To deliver exceptional dental care using advanced technology while ensuring every patient feels comfortable, informed, and valued throughout their treatment journey." },
            { icon: Eye, title: "Our Vision", text: "To be the leading dental care provider recognized for innovation, compassion, and outstanding patient outcomes, setting new standards in oral healthcare." },
            { icon: Heart, title: "Our Values", text: "Integrity, compassion, excellence, and innovation guide everything we do. We treat every patient like family and strive for perfection in every procedure." },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-card p-8 rounded-2xl border border-border text-center">
              <div className="h-14 w-14 rounded-xl bg-teal-light flex items-center justify-center mx-auto mb-5">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Doctors */}
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Doctors</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-foreground">Expert Dental Professionals</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {[
            { name: "Dr. James Wilson", role: "Chief Dental Surgeon", exp: "15+ years experience", specialization: "Implantology, Oral Surgery, Cosmetic Dentistry", bio: "Dr. Wilson graduated from Columbia University College of Dental Medicine and has performed over 5,000 successful dental procedures.", img: doctor1 },
            { name: "Dr. Sarah Mitchell", role: "Orthodontics Specialist", exp: "12+ years experience", specialization: "Orthodontics, Invisalign, Pediatric Dentistry", bio: "Dr. Mitchell is a board-certified orthodontist with a passion for creating beautiful smiles using the latest techniques.", img: doctor2 },
          ].map((doc, i) => (
            <motion.div key={doc.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden border border-border">
              <img src={doc.img} alt={doc.name} loading="eager" decoding="sync" className="w-full h-80 object-cover" />
              <div className="p-6">
                <h3 className="font-heading font-semibold text-lg text-foreground">{doc.name}</h3>
                <p className="text-primary text-sm font-medium">{doc.role}</p>
                <p className="text-xs text-muted-foreground mt-1 mb-3">{doc.exp}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{doc.bio}</p>
                <div className="flex items-center gap-1">
                  <Award className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs text-muted-foreground">{doc.specialization}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
