import { motion } from "framer-motion";
import { BookOpen, GraduationCap } from "lucide-react";

const education = [
  { name: "Universitas Bina Sarana Informatika (UBSI)", program: "S1 Sistem Informasi", period: "2024 sampai Sekarang", detail: "IPK 3,94 / 4,00" },
  { name: "SMA Negeri 1 Ciawi", program: "Ilmu Pengetahuan Alam", period: "2021 sampai 2024", detail: "Peminatan IPA" },
];

export default function Education() {
  return (
    <section id="education" className="section-rule py-20 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-10 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="eyebrow mb-4">Pendidikan</p>
            <h2 className="font-serif text-4xl font-semibold tracking-[-0.04em] text-foreground md:text-5xl">Latar belakang akademik</h2>
          </div>
          <p className="max-w-md text-left text-sm leading-6 text-muted-foreground md:justify-self-end md:text-justify">
            Pendidikan formal yang membentuk dasar analitis, disiplin belajar, dan pemahaman sistem informasi.
          </p>
        </div>

        <div className="divide-y divide-foreground/10 border-y border-foreground/10">
          {education.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-5"
              data-testid={`education-${index}`}
            >
              <div className="flex gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-primary/35 bg-primary/5 text-primary">
                  <GraduationCap size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{item.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.program}</p>
                </div>
              </div>
              <div className="pl-14 sm:pl-0 sm:text-right">
                <p className="text-sm font-medium text-foreground">{item.period}</p>
                <p className="mt-1 text-sm text-secondary">{item.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
          <BookOpen size={15} className="text-secondary" />
          <span>Belajar dengan terstruktur, bekerja dengan cermat.</span>
        </div>
      </div>
    </section>
  );
}
