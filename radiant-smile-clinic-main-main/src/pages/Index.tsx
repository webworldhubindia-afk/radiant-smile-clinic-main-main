import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ArrowRight, Sparkles, Shield, Clock, Heart } from "lucide-react";
import Layout from "@/components/layout/Layout";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const heroSlides = [
  { image: hero1, title: "Your Smile, Our Priority", subtitle: "Experience world-class dental care with cutting-edge technology and a compassionate team." },
  { image: hero2, title: "Advanced Dental Technology", subtitle: "State-of-the-art equipment for precise, comfortable, and effective dental treatments." },
];

const services = [
  { icon: Sparkles, title: "Teeth Whitening", desc: "Professional whitening treatments for a brighter, more confident smile." },
  { icon: Shield, title: "Dental Implants", desc: "Permanent tooth replacement solutions that look and feel natural." },
  { icon: Clock, title: "Teeth Cleaning", desc: "Thorough cleaning to maintain healthy teeth and prevent disease." },
  { icon: Heart, title: "Braces & Aligners", desc: "Straighten your teeth with modern orthodontic treatments." },
  { icon: Star, title: "Root Canal", desc: "Pain-free root canal treatments to save and restore damaged teeth." },
  { icon: Shield, title: "Cosmetic Dentistry", desc: "Transform your smile with veneers, bonding, and smile makeovers." },
];

const testimonials = [
  { name: "Sarah Johnson", text: "The best dental experience I've ever had. The team was incredibly professional and gentle. My smile has never looked better!", rating: 5 },
  { name: "Michael Chen", text: "I was terrified of dentists until I found DentalCare. They made me feel completely at ease. Highly recommend!", rating: 5 },
  { name: "Emily Rodriguez", text: "Outstanding service from start to finish. The results of my teeth whitening exceeded all expectations.", rating: 5 },
];

const blogPosts = [
  { title: "10 Tips for Maintaining Healthy Teeth", excerpt: "Discover daily habits that keep your teeth and gums healthy for a lifetime of beautiful smiles.", image: gallery1 },
  { title: "Understanding Dental Implants", excerpt: "Everything you need to know about dental implants — from procedure to recovery and long-term care.", image: gallery2 },
  { title: "The Benefits of Regular Dental Checkups", excerpt: "Why visiting your dentist every six months is crucial for your oral and overall health.", image: gallery3 },
];

const drKhanImage = "https://images.jdmagicbox.com/comp/ghaziabad/a8/011px120.x120.180315120013.t5a8/catalogue/dr-khan-dental-clinic-vijay-nagar-ghaziabad-ghaziabad-dentists-w6u3lvyfri.jpg";
const drKhanImage2 = "https://images.jdmagicbox.com/v2/comp/delhi/a8/011px120.x120.180315120013.t5a8/catalogue/dr-khan-dental-clinic-vijay-nagar-ghaziabad-ghaziabad-dentists-vkwqp39az5.jpg";
const drKhanImage3 = "https://content3.jdmagicbox.com/comp/kanpur/w2/0512px512.x512.191007235023.u8w2/catalogue/khan-dental-clinic-kanpur-ftqt9ecmii.jpg";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((p) => (p + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-hero opacity-70 z-10" />
            <img src={heroSlides[currentSlide].image} alt="Dental clinic" className="w-full h-full object-cover" width={1920} height={1080} loading="eager" decoding="sync" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              key={`text-${currentSlide}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl"
            >
              <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
                {heroSlides[currentSlide].subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-gradient-teal text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-teal">
                  Book Appointment
                </Link>
                <Link to="/services" className="border border-primary-foreground/30 text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors">
                  Our Services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Slide controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setCurrentSlide(i)} className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-8 bg-primary" : "w-2 bg-primary-foreground/40"}`} />
          ))}
        </div>
        <button onClick={() => setCurrentSlide((p) => (p - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-primary-foreground/10 backdrop-blur flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={() => setCurrentSlide((p) => (p + 1) % heroSlides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-primary-foreground/10 backdrop-blur flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors">
          <ChevronRight className="h-5 w-5" />
        </button>
      </section>

      {/* Stats bar */}
      <section className="bg-primary">
        <div className="container mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-primary-foreground">
          {[{ n: "15+", l: "Years Experience" }, { n: "10K+", l: "Happy Patients" }, { n: "25+", l: "Expert Dentists" }, { n: "50+", l: "Awards Won" }].map((s) => (
            <div key={s.l}>
              <div className="text-2xl md:text-3xl font-heading font-extrabold">{s.n}</div>
              <div className="text-sm text-primary-foreground/70 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="relative">
                <img src={hero2} alt="Our clinic" className="rounded-2xl shadow-lg w-full" loading="eager" decoding="sync" width={800} height={600} />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-teal hidden md:block">
                  <div className="text-3xl font-heading font-extrabold">15+</div>
                  <div className="text-sm text-primary-foreground/80">Years of Excellence</div>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About DentalCare</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4 text-foreground">
                We Provide the Best Dental Care for Your Family
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At DentalCare, we combine advanced technology with personalized care to deliver exceptional dental services.
                Our team of experienced professionals is dedicated to making every visit comfortable and effective, ensuring
                you and your family achieve optimal oral health.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {["Modern Equipment", "Experienced Doctors", "Affordable Pricing", "Emergency Care"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Learn More <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-foreground">Comprehensive Dental Solutions</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group bg-card p-8 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-xl bg-teal-light flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Gallery</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-foreground">Our Clinic & Results</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[hero1, hero2, gallery1, gallery2, gallery3, doctor1].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="overflow-hidden rounded-xl group"
              >
                <img src={img} alt={`Gallery ${i + 1}`} loading="lazy" decoding="async" className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              View Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-foreground">What Our Patients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-teal flex items-center justify-center text-primary-foreground font-semibold text-sm">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="font-heading font-semibold text-sm text-foreground">{t.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    
     
{/* Featured Doctor - Dr. Mohd Akram */}
<section className="section-padding bg-gradient-hero relative overflow-hidden">
  <div className="absolute inset-0 bg-primary/90 z-0"></div>

  <div className="container mx-auto px-4 relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      {/* Heading */}
      <div className="text-center mb-10">
        <span className="text-primary-foreground/80 font-semibold text-sm uppercase tracking-wider">
          Featured Dentist
        </span>

        <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-primary-foreground">
          Meet Dr. Mohd Akram
        </h2>

        <p className="text-primary-foreground/70 mt-3 text-lg">
          Expert Dental Care in Ghaziabad
        </p>
      </div>

      {/* Card */}
      <div className="bg-card rounded-3xl overflow-hidden shadow-2xl max-w-2xl mx-auto">
        <div className="grid md:grid-cols-2">

          {/* Image */}
          <div className="relative h-80 md:h-auto">
            <img
              src={drKhanImage}
              alt="Dr. Mohd Akram - Dental Surgeon"
              className="w-full h-full object-cover"
              loading="eager"
              decoding="sync"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent md:hidden"></div>
          </div>

          {/* Content */}
          <div className="p-8 flex flex-col justify-center">
            <div className="mb-6">
              <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                Dr. Mohd Akram
              </h3>

              <p className="text-primary font-semibold">
                BDS, MDS - Oral Pathology & Microbiology
              </p>

              <p className="text-sm text-muted-foreground mt-1">
                14+ Years Experience | Dental Surgeon
              </p>

              <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                Dr. Mohd Akram is a highly experienced dental surgeon in Ghaziabad,
                specializing in oral pathology and microbiology. He is dedicated to
                providing advanced dental treatments with modern technology and a
                patient-first approach to ensure comfort and excellent results.
              </p>
            </div>

            {/* Points */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-foreground">14+ Years Clinical Experience</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-foreground">Expert in Oral Pathology</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-foreground">Advanced Dental Treatments</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-foreground">Patient-Friendly Care</span>
              </div>
            </div>

            {/* Button */}
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gradient-teal text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-teal"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Text */}
      <div className="text-center mt-8">
        <p className="text-primary-foreground/60 text-sm">
          Visit Dr. Mohd Akram's clinic for world-class dental treatments in Ghaziabad
        </p>
      </div>
    </motion.div>
  </div>
</section>

      {/* Dr. Khan Clinic Gallery */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Clinic Gallery</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-foreground">Inside Dr. Khan's Dental Clinic</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              Take a virtual tour of our state-of-the-art dental facility equipped with modern technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Image 1 - Large Feature */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-2 md:row-span-2"
            >
              <div className="relative h-80 md:h-full min-h-[400px] rounded-3xl overflow-hidden group shadow-lg">
                <img 
                  src={drKhanImage} 
                  alt="Dr. Khan Dental Clinic - Main View" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="eager"
                  decoding="sync"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-bold mb-1">Main Clinic Area</h3>
                    <p className="text-sm text-white/80">State-of-the-art dental equipment</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Image 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="relative h-64 rounded-3xl overflow-hidden group shadow-lg">
                <img 
                  src={drKhanImage2} 
                  alt="Dr. Khan Dental Clinic - Treatment Room" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="eager"
                  decoding="sync"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-lg font-bold mb-1">Treatment Room</h3>
                    <p className="text-xs text-white/80">Comfortable & hygienic</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Image 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative h-64 rounded-3xl overflow-hidden group shadow-lg">
                <img 
                  src={drKhanImage3} 
                  alt="Dr. Khan Dental Clinic - Equipment" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="eager"
                  decoding="sync"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-lg font-bold mb-1">Modern Equipment</h3>
                    <p className="text-xs text-white/80">Advanced dental technology</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mt-12">
            {[
              { title: "Modern Infrastructure", desc: "World-class dental chairs and equipment", icon: "🏥" },
              { title: "Sterilization Protocols", desc: "100% sterile and hygienic environment", icon: "✨" },
              { title: "Digital Technology", desc: "Advanced diagnostic and treatment tools", icon: "💻" },
              { title: "Comfortable Ambiance", desc: "Relaxing environment for all patients", icon: "😊" },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-6 rounded-2xl border border-border text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link 
              to="/gallery" 
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              View Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Video Tour Section */}
      <section className="section-padding bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 to-primary/80 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            {/* Section Header */}
            <div className="text-center mb-10">
              <span className="text-primary-foreground/80 font-semibold text-sm uppercase tracking-wider">
                Virtual Tour
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-primary-foreground">
                Experience Our Clinic
              </h2>
              <p className="text-primary-foreground/70 mt-3 text-lg max-w-2xl mx-auto">
                Take a video tour of Dr. Khan Dental Clinic and see our world-class facilities in action
              </p>
            </div>

            {/* Video Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-primary-foreground/20 backdrop-blur-sm">
                <div className="relative w-full pt-[56.25%]">
                  <iframe
                    src="https://www.youtube.com/embed/HRJr2MKHQuE?si=tZpLdPFhXAkeod--&rel=0&modestbranding=1"
                    title="Dr. Khan Dental Clinic Video Tour"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full"
                  />
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-foreground/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-500/20 rounded-full blur-2xl"></div>
            </motion.div>

            {/* Video Description Cards */}
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              {[
                { title: "Modern Facilities", desc: "State-of-the-art dental equipment", icon: "🎬" },
                { title: "Expert Team", desc: "Experienced dental professionals", icon: "👨‍⚕️" },
                { title: "Patient Care", desc: "Comfortable and friendly environment", icon: "❤️" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="bg-card/90 backdrop-blur p-6 rounded-2xl border border-primary-foreground/10 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Blog & Tips</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-foreground">Dental Health Knowledge</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden border border-border group hover:shadow-lg transition-shadow"
              >
                <div className="overflow-hidden">
                  <img src={post.image} alt={post.title} loading="eager" decoding="sync" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-foreground mb-2">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                  <Link to="/blog" className="inline-flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all">
                    Read More <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-teal">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">Ready for a Beautiful Smile?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Book your appointment today and take the first step towards a healthier, brighter smile.
          </p>
          <Link to="/contact" className="inline-block bg-background text-primary px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Schedule Your Visit
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
