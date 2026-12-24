import Image from "next/image";
import { ArrowUpRight, Github, Mail, Phone } from "lucide-react";
import ThemeToggle from "./theme-toggle";

const EMAIL = "giovanniEGCN@gmail.com";

const nav = [
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#sobre-mi", label: "Sobre mí" },
];

const experiencia = [
  {
    puesto: "Ingeniero en Sistemas",
    empresa: "Clínica de Rehabilitación Unidos para Siempre",
    fechas: "2023 - Actualidad",
    descripcion:
      "Desarrollo y mantenimiento de sistemas internos para gestión clínica.",
  },
  {
    puesto: "Técnico en Sistemas",
    empresa: "Gandhi La Capital de los Hules",
    fechas: "2022 - 2023",
    descripcion:
      "Configuración de equipos de cómputo, facturación, administración, manejo de redes sociales y página web.",
  },
  {
    puesto: "Auxiliar Técnico de Ingeniería Civil",
    empresa: "Contratista independiente",
    fechas: "2019 - 2022",
    descripcion:
      "Estimaciones y bases de datos para programas de obras públicas, así como desarrollo de programas para obras públicas.",
  },
];

const habilidades = [
  {
    titulo: "Lenguajes y desarrollo",
    items: [
      ["C#", "Intermedio / Alto"],
      ["Java", "Intermedio / Alto"],
      ["C", "Intermedio / Alto"],
      ["C++", "Intermedio / Alto"],
      ["JavaScript", "Intermedio"],
      ["HTML", "Intermedio"],
      ["CSS", "Intermedio"],
      ["Flutter", "Intermedio"],
    ],
  },
  {
    titulo: "Bases de datos",
    items: [
      ["SQL Server", "Intermedio / Alto"],
      ["MySQL", "Intermedio / Alto"],
      ["MongoDB", "Intermedio / Alto"],
      ["Supabase", "Intermedio"],
    ],
  },
  {
    titulo: "Otras competencias",
    items: [
      ["Diseño y publicidad para redes sociales", "Intermedio / Alto"],
      ["Mantenimiento e instalación de software", "Intermedio / Alto"],
      ["Sistemas operativos iOS, Windows y Linux", "Intermedio / Alto"],
      ["Excel", "Intermedio / Alto"],
    ],
  },
];

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-on-accent transition-opacity hover:opacity-85";
const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-medium transition-colors hover:border-accent";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="pt-24 md:pt-32">
      <h2 className="mb-10 font-display text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-3 z-10 flex justify-center px-1">
        <nav
          aria-label="Principal"
          className="flex items-center rounded-full border border-line bg-surface/90 px-1 py-1 text-xs font-medium backdrop-blur sm:px-3 sm:text-sm"
        >
          {nav.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap px-1 py-2 min-[360px]:px-1.5 transition-colors hover:text-accent sm:px-3"
            >
              {label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-5">
        <section className="pt-20 md:pt-28">
          <div className="flex items-center gap-4">
            <div className="relative size-20 overflow-hidden rounded-full ring-2 ring-accent ring-offset-4 ring-offset-bg">
              <Image
                src="/img/IRVIN_FOTO.jpeg"
                alt="Irvin Giovanni Corzo Nafate"
                fill
                priority
                sizes="160px"
                className="origin-[54%_30%] scale-200 object-cover object-top"
              />
            </div>
            <p className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
              Disponible para trabajar
            </p>
          </div>

          <h1 className="mt-8 font-display text-5xl font-bold tracking-tight md:text-6xl">
            Hola, soy <span className="text-accent">Irvin Corzo</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty md:text-xl md:leading-relaxed">
            <strong className="font-semibold text-text">
              Ingeniero en Desarrollo de Software
            </strong>{" "}
            de Tuxtla Gutiérrez, Chiapas. Más de 3 años de experiencia como
            desarrollador full stack con Next.js, bases de datos y creación de
            APIs.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className={primaryButton}>
              <Mail size={18} aria-hidden /> Contáctame
            </a>
            <a href="tel:+529618533131" className={secondaryButton}>
              <Phone size={18} aria-hidden /> +52 961 853 3131
            </a>
            <a
              href="https://github.com/GiovanniNaf"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              <Github size={18} aria-hidden /> GitHub
            </a>
          </div>
        </section>

        <Section id="experiencia" title="Experiencia laboral">
          <ol className="ml-1.5 space-y-12 border-l border-line">
            {experiencia.map((e) => (
              <li
                key={e.puesto}
                className="relative grid gap-3 pl-8 md:grid-cols-2 md:gap-10"
              >
                <span
                  aria-hidden
                  className="absolute -left-[6.5px] top-2 size-3 rounded-full bg-accent"
                />
                <div>
                  <h3 className="text-xl font-semibold text-accent">
                    {e.puesto}
                  </h3>
                  <p className="font-semibold">{e.empresa}</p>
                  <p className="mt-1 text-sm text-muted">{e.fechas}</p>
                </div>
                <p className="leading-relaxed text-muted text-pretty">
                  {e.descripcion}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="proyectos" title="Proyectos">
          <article className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-10">
            <a
              href="https://www.traxenda.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-accent"
            >
              <Image
                src="/img/traxenda.jpg"
                alt="Página de inicio de Traxenda"
                width={1440}
                height={900}
                sizes="(min-width: 768px) 480px, 100vw"
                className="h-auto w-full"
              />
            </a>
            <div>
              <h3 className="font-display text-2xl font-bold">Traxenda</h3>
              <p className="mt-1 text-sm text-muted">
                Desarrollo full stack con Next.js, Tailwind CSS y Stripe
              </p>
              <p className="mt-4 leading-relaxed text-muted text-pretty">
                Comunidad terapéutica en línea. Desarrollé el sistema completo,
                frontend y backend. Reúne terapia individual, salas grupales de
                apoyo, atención médica y los cursos con certificación del
                Instituto Traxenda. También se instala como app en Android y
                iPhone.
              </p>
              <a
                href="https://www.traxenda.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${secondaryButton} mt-6`}
              >
                Visitar traxenda.com <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>
          </article>
        </Section>

        <Section id="habilidades" title="Habilidades">
          <div className="grid gap-10 md:grid-cols-3">
            {habilidades.map(({ titulo, items }) => (
              <div key={titulo}>
                <h3 className="mb-2 font-semibold">{titulo}</h3>
                <ul className="divide-y divide-line border-t border-line">
                  {items.map(([nombre, nivel]) => (
                    <li
                      key={nombre}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                    >
                      <span>{nombre}</span>
                      <span className="shrink-0 text-sm text-muted">
                        {nivel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="sobre-mi" title="Sobre mí">
          <div className="grid items-start gap-10 md:grid-cols-[1fr_260px] md:gap-14">
            <div className="space-y-8 leading-relaxed text-muted">
              <p className="text-lg leading-relaxed text-pretty">
                Me llamo Irvin Giovanni Corzo Nafate. Soy proactivo, aprendo con
                facilidad y me adapto a los cambios. Me gusta trabajar en equipo
                y resolver problemas.
              </p>
              <div>
                <h3 className="font-semibold text-text">Formación académica</h3>
                <p className="mt-1">
                  Lic. en Ingeniería en Desarrollo y Tecnologías de Software,
                  Universidad Autónoma de Chiapas.
                </p>
                <p className="mt-1 text-sm">
                  Certificado de estudios y carta pasante. En proceso de
                  titulación (examen aprobado).
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-text">Cursos con certificado</h3>
                <ul className="mt-1">
                  <li>NDG Linux Essentials Español</li>
                  <li>Introducción a la Ciberseguridad</li>
                </ul>
              </div>
            </div>
            <Image
              src="/img/IRVIN_FOTO.jpeg"
              alt="Irvin con traje azul marino en un jardín"
              width={733}
              height={1065}
              sizes="260px"
              className="aspect-[4/5] w-full max-w-[260px] rounded-2xl object-cover object-top"
            />
          </div>
        </Section>
      </main>

      <footer className="mx-auto mt-24 flex max-w-4xl flex-wrap justify-between gap-3 border-t border-line px-5 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} Irvin Giovanni Corzo Nafate</p>
        <a
          href={`mailto:${EMAIL}`}
          className="transition-colors hover:text-accent"
        >
          {EMAIL}
        </a>
      </footer>
    </>
  );
}
