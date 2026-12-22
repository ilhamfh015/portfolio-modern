import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-rule py-20 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="eyebrow mb-5">Tentang saya</p>
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground md:text-4xl">
            Di balik kode dan data
          </h2>
          <p className="mt-6 max-w-2xl text-left text-base leading-7 text-muted-foreground md:text-justify">
            Saya memiliki pengalaman dalam siklus pengembangan sistem, mulai dari analisis kebutuhan, implementasi fitur, hingga pengujian, serta pengelolaan data dan dokumen. Saya juga memanfaatkan AI Agent untuk mendukung analisis data dan otomatisasi alur kerja. Saya terbuka untuk berkarier di bidang software development maupun administrasi dan dukungan operasional, dengan pendekatan kerja yang analitis, teliti, dan terstruktur.
          </p>
          <div className="mt-9 flex items-start gap-4 border-l-2 border-primary pl-5">
            <MapPin className="mt-1 shrink-0 text-secondary" size={18} />
            <div>
              <p className="text-sm font-semibold text-foreground">Berbasis di Tasikmalaya</p>
              <p className="mt-1 text-sm text-muted-foreground">Terbuka untuk peluang software development, administrasi, dan dukungan operasional.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
