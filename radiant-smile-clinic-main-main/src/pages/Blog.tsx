import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Layout from "@/components/layout/Layout";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";

const posts = [
  { title: "10 Essential Tips for Maintaining Healthy Teeth", date: "March 15, 2026", category: "Oral Hygiene", image: gallery1, excerpt: "Good oral hygiene is the foundation of a healthy smile. From brushing techniques to diet choices, discover the top 10 habits that will keep your teeth strong and your gums healthy for years to come.", content: "Brush twice daily for at least two minutes, floss daily, use fluoride toothpaste, limit sugary foods, visit your dentist regularly, use mouthwash, replace your toothbrush every 3 months, stay hydrated, avoid tobacco, and eat calcium-rich foods." },
  { title: "Understanding Dental Implants: A Complete Guide", date: "March 10, 2026", category: "Treatments", image: gallery2, excerpt: "Dental implants are a permanent solution for missing teeth. Learn about the procedure, recovery process, and why they're considered the gold standard in tooth replacement.", content: "Dental implants consist of a titanium post surgically placed in the jawbone, an abutment, and a custom crown. The procedure typically takes 3-6 months from start to finish." },
  { title: "The Truth About Teeth Whitening", date: "March 5, 2026", category: "Cosmetic", image: gallery3, excerpt: "Separating fact from fiction when it comes to teeth whitening. Learn about professional vs. at-home options and what results you can realistically expect.", content: "Professional whitening can brighten teeth by 6-8 shades in one session. At-home kits take longer but can be equally effective over time." },
  { title: "Why Regular Dental Checkups Are Crucial", date: "February 28, 2026", category: "Preventive Care", image: hero1, excerpt: "Many people skip their routine dental visits, but regular checkups can detect problems early and save you from costly, painful treatments down the road.", content: "Regular checkups allow your dentist to identify early signs of cavities, gum disease, oral cancer, and other conditions before they become serious." },
  { title: "Braces vs. Clear Aligners: Which Is Right for You?", date: "February 20, 2026", category: "Orthodontics", image: hero2, excerpt: "Choosing between traditional braces and clear aligners depends on several factors. We break down the pros, cons, and ideal candidates for each option.", content: "Clear aligners offer discretion and convenience, while traditional braces are more effective for complex orthodontic cases." },
  { title: "How Diet Affects Your Dental Health", date: "February 15, 2026", category: "Nutrition", image: gallery1, excerpt: "What you eat directly impacts your oral health. Discover which foods strengthen your teeth and which ones you should avoid for a healthier smile.", content: "Calcium-rich foods, crunchy vegetables, and water are your teeth's best friends. Sugar, acidic drinks, and sticky snacks are the biggest enemies." },
];

const Blog = () => (
  <Layout>
    <section className="bg-gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground mb-4">
          Dental Health Blog
        </motion.h1>
        <p className="text-primary-foreground/70 max-w-xl mx-auto">Expert tips and insights for your oral health</p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto px-4">
        {/* Featured post */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-16 bg-card rounded-2xl overflow-hidden border border-border">
          <img src={posts[0].image} alt={posts[0].title} loading="eager" decoding="sync" className="w-full h-64 md:h-full object-cover" />
          <div className="p-8 flex flex-col justify-center">
            <span className="text-primary text-xs font-semibold uppercase tracking-wider">{posts[0].category}</span>
            <h2 className="text-2xl font-heading font-bold text-foreground mt-2 mb-3">{posts[0].title}</h2>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
              <Calendar className="h-3.5 w-3.5" /> {posts[0].date}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{posts[0].excerpt}</p>
            <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold cursor-pointer hover:gap-2 transition-all">
              Read Full Article <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </motion.div>

        {/* Posts grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1).map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl overflow-hidden border border-border group hover:shadow-lg transition-shadow"
            >
              <div className="overflow-hidden">
                <img src={post.image} alt={post.title} loading="lazy" decoding="async" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <span className="text-primary text-xs font-semibold uppercase tracking-wider">{post.category}</span>
                <h3 className="font-heading font-semibold text-foreground mt-2 mb-2">{post.title}</h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Calendar className="h-3 w-3" /> {post.date}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold cursor-pointer hover:gap-2 transition-all">
                  Read More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
