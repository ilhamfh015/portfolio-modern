import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, BriefcaseBusiness, ClipboardCheck, FileText, UsersRound } from "lucide-react";
import PdfPreviewDialog from "@/components/PdfPreviewDialog";

const experienceGroups = [
  {
    title: "Magang",
    entries: [
      {
        role: "Software Engineer Intern",
        organization: "PT Padepokan Tujuh Sembilan",
        period: "Agustus hingga November 2026",
        icon: BriefcaseBusiness,
        href: "/sertifikat-pkl-padepokan-tujuh-sembilan.pdf",
        linkLabel: "Lihat sertifikat",
        points: [
          "Berkontribusi dalam siklus pengembangan sistem, mulai dari analisis kebutuhan, implementasi fitur, hingga pengujian fungsional.",
          "Mengembangkan fitur aplikasi web dan layanan backend berdasarkan spesifikasi proyek.",
          "Mendukung pengelolaan basis data, integrasi API, debugging, dan validasi sistem.",
          "Berkoordinasi dengan tim pengembang dan Project Manager untuk meninjau spesifikasi, implementasi, serta penyelesaian kendala.",
        ],
      },
    ],
  },
  {
    title: "Sertifikasi",
    entries: [
      {
        role: "Sertifikat Kompetensi BNSP: Database Administrator",
        organization: "Lembaga Sertifikasi Profesi Universitas Bina Sarana Informatika",
        period: "Oktober 2026",
        icon: Award,
        meta: "Bidang Kompetensi: Data Management",
        href: "/sertifikat-bnsp-database-administrator.pdf",
        linkLabel: "Lihat sertifikat",
        points: [],
      },
      {
        role: "Database System: Predikat Pramahir",
        organization: "PT Netkrom Solusindo",
        period: "23 Juli 2025",
        icon: Award,
        meta: "Predikat: Pramahir",
        href: "/sertifikat-database-system-predikat-pramahir.pdf",
        linkLabel: "Lihat sertifikat",
        points: [],
      },
      {
        role: "AI Agent for Data Analysis",
        organization: "IBM SkillsBuild × Hacktiv8",
        period: "12–22 Desember 2026",
        icon: Award,
        meta: "Nilai akhir: 94,20 · 9 jam pelatihan",
        href: "/sertifikat-ai-agent-for-data-analysis.pdf",
        linkLabel: "Lihat sertifikat",
        points: [],
      },
      {
        role: "Transkrip Nilai: AI Agent for Data Analysis",
        organization: "IBM SkillsBuild × Hacktiv8",
        period: "22 Desember 2026",
        icon: FileText,
        meta: "Final score: 94,20",
        href: "/transkrip-ai-agent-for-data-analysis.pdf",
        linkLabel: "Lihat transkrip",
        points: [],
      },
      {
        role: "Classifying Data Using IBM Granite",
        organization: "IBM SkillsBuild",
        period: "12 Desember 2026",
        icon: ClipboardCheck,
        href: "/sertifikat-ibm-classifying-data-granite.pdf",
        linkLabel: "Lihat sertifikat",
        points: [],
      },
      {
        role: "Unleashing the Power of AI Agents",
        organization: "IBM SkillsBuild",
        period: "12 Desember 2026",
        icon: ClipboardCheck,
        href: "/sertifikat-ibm-unleashing-ai-agents.pdf",
        linkLabel: "Lihat sertifikat",
        points: [],
      },
      {
        role: "Getting Started with Data",
        organization: "IBM SkillsBuild (Credly Badge)",
        period: "11 Desember 2026",
        icon: Award,
        href: "/badge-credly-getting-started-with-data.pdf",
        linkLabel: "Lihat badge",
        points: [],
      }
    ],
  },
  {
    title: "Organisasi & Kepemimpinan",
    entries: [
      {
        role: "Wakil Presiden",
        organization: "BEM Universitas Bina Sarana Informatika",
        period: "2026 sampai 2027",
        icon: UsersRound,
        points: [
          "Mendukung perencanaan dan pelaksanaan program kerja organisasi.",
          "Mengoordinasikan komunikasi dan kolaborasi antarbidang serta memantau tindak lanjut kegiatan.",
          "Berkontribusi dalam evaluasi pelaksanaan program bersama pengurus.",
        ],
      },
      {
        role: "Sekretaris",
        organization: "UKM Bahasa Inggris & Jepang",
        period: "2025 sampai 2026",
        icon: ClipboardCheck,
        points: [
          "Mengelola administrasi dan dokumentasi organisasi secara terstruktur.",
          "Menyusun notulen rapat serta menyampaikan informasi dan tindak lanjut kepada anggota.",
          "Mendukung koordinasi kebutuhan administrasi untuk kegiatan organisasi.",
        ],
      },
      {
        role: "Ketua Pelaksana BSI Flash",
        organization: "Kegiatan kampus",
        period: "2026",
        icon: UsersRound,
        points: [
          "Mengoordinasikan persiapan dan pelaksanaan kegiatan bersama panitia.",
          "Mengatur pembagian tugas serta komunikasi dengan pihak terkait.",
          "Mengoordinasikan sosialisasi kegiatan kepada sekolah.",
        ],
      },
    ],
  },
  {
    title: "Pengabdian Masyarakat & Publikasi",
    entries: [
      {
        role: "Dukungan Pelaksanaan Pelatihan Konten Digital Karang Taruna sebagai Agen Promosi Potensi Lokal",
        organization: "Jurnal Pengabdian Masyarakat Bangsa · 2025",
        period: "2025",
        icon: FileText,
        href: "https://doi.org/10.59837/jpmba.v3i9.3372",
        points: [
          "Menyiapkan lokasi dan kebutuhan kegiatan untuk mendukung kesiapan pelaksanaan.",
          "Mendukung dosen dalam koordinasi kegiatan dan pemenuhan kebutuhan peserta.",
          "Menyambut tamu serta membantu proses penerimaan peserta.",
          "Mendokumentasikan rangkaian kegiatan melalui foto dan video.",
        ],
      },
      {
        role: "Pengembang Sistem Keuangan UMKM",
        organization: "Pendampingan Inovasi Produk Kreatif Hibrida Limbah Tekstil-Mendong dengan Penguatan Manajemen Usaha Berbasis IT pada UMKM Jempol Jaya Tasikmalaya Provinsi Jawa Barat",
        period: "2026",
        icon: FileText,
        href: "https://doi.org/10.54082/jippm.1216",
        points: [
          "Mengembangkan sistem keuangan berbasis teknologi informasi untuk mendukung pengelolaan usaha UMKM.",
          "Mendukung dosen dalam pelaksanaan kegiatan pendampingan.",
          "Mendokumentasikan rangkaian kegiatan melalui foto dan video.",
        ],
      },
    ],
  },
];

export default function Experience() {
  const [preview, setPreview] = useState<{ src: string; title: string; subtitle: string } | null>(null);
  const [activeGroup, setActiveGroup] = useState(0);
  const group = experienceGroups[activeGroup];

  return (
    <section id="experience" className="section-rule py-20 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-10 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow mb-4">Perjalanan karier</p>
            <h2 className="font-serif text-4xl font-semibold tracking-[-0.04em] text-foreground md:text-5xl">Pengalaman</h2>
            <p className="mt-4 max-w-xl text-left text-sm leading-6 text-muted-foreground md:text-justify">
              Rekam jejak magang, sertifikasi, kepemimpinan, dan pengabdian yang membentuk cara saya bekerja secara terstruktur dan kolaboratif.
            </p>
          </div>
          <p className="text-xs text-muted-foreground md:text-right">Pilih kategori untuk melihat detail</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Kategori pengalaman">
          {experienceGroups.map((item, index) => {
            const active = index === activeGroup;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`experience-panel-${index}`}
                id={`experience-tab-${index}`}
                onClick={() => setActiveGroup(index)}
                className={`inline-flex min-h-11 items-center rounded-sm border px-4 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-primary/50 bg-primary/10 text-primary shadow-[inset_0_1px_0_hsl(var(--foreground)/0.06)]"
                    : "border-foreground/10 bg-card/40 text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`tab-experience-${index}`}
              >
                {item.title}
                <span className={`ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-sm px-1.5 text-[0.65rem] ${active ? "bg-primary/15 text-primary" : "bg-foreground/5 text-muted-foreground"}`}>
                  {item.entries.length}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={group.title}
          id={`experience-panel-${activeGroup}`}
          role="tabpanel"
          aria-labelledby={`experience-tab-${activeGroup}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          {group.entries.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.role + item.organization}
                className="border border-foreground/10 bg-card/55 p-5 shadow-[inset_0_1px_0_hsl(var(--foreground)/0.04)] backdrop-blur-sm md:p-7"
                data-testid={`experience-${activeGroup}-${index}`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="flex gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-primary/35 bg-primary/5 text-primary">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold leading-snug text-foreground md:text-lg">{item.role}</h3>
                      <p className="mt-1 max-w-3xl text-left text-sm leading-6 text-muted-foreground md:text-justify">{item.organization}</p>
                      {"meta" in item && item.meta && (
                        <p className="mt-2 inline-flex border border-primary/35 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                          {item.meta}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="ml-12 self-start whitespace-nowrap border border-foreground/10 bg-background/20 px-3 py-1.5 text-xs text-muted-foreground sm:ml-0">
                    {item.period}
                  </span>
                </div>

                {item.points.length > 0 && (
                  <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2 sm:pl-12">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-6 text-muted-foreground">
                        <span className="mt-[0.58rem] h-1 w-1 shrink-0 bg-primary" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {"href" in item && item.href && (
                  item.href.startsWith("/") ? (
                    <button
                      type="button"
                      onClick={() => setPreview({ src: item.href, title: item.role, subtitle: item.organization })}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-foreground sm:ml-12"
                      data-testid={`button-preview-${activeGroup}-${index}`}
                    >
                      {"linkLabel" in item && item.linkLabel ? item.linkLabel : "Lihat dokumen"}{" "}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-foreground sm:ml-12"
                    >
                      {"linkLabel" in item && item.linkLabel ? item.linkLabel : "Lihat publikasi"}{" "}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )
                )}
              </article>
            );
          })}
        </motion.div>
      </div>

      <PdfPreviewDialog
        open={!!preview}
        onClose={() => setPreview(null)}
        src={preview?.src ?? ""}
        title={preview?.title ?? ""}
        subtitle={preview?.subtitle}
        fitPage
      />
    </section>
  );
}
