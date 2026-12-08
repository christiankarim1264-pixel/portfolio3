import { Fragment, type ReactNode } from 'react';
import { resume, type ResumeLink } from '../lib/resume';

// My resume as a real web page, styled like a sheet of paper.
// All the words come from app/lib/resume.ts; this file is only the layout.
//
// Why a component instead of the PDF: on a phone a PDF (or a picture of one) is a letter-size page shrunk down, so the
// text is tiny. Here the text keeps a readable size and wraps to the screen. Links are real links, text can be
// selected, and screen readers get proper headings and lists.
//
// Sizes: on a computer the sheet is letter-page width (8.5in) with page-like margins; on narrow screens the margins
// shrink (clamp) so the text gets the room.

const BAR = ' | ';

const link = 'text-[#2563a8] underline decoration-[#2563a8]/40 underline-offset-2 hover:decoration-[#2563a8]';
const bold = 'font-semibold text-[#1a1a1a]';

// a list of items with " | " between them (strings or links)
function Separated({ items }: { items: ReactNode[] }) {
  return items.map((item, i) => (
    <Fragment key={i}>
      {i > 0 && BAR}
      {item}
    </Fragment>
  ));
}

const Links = ({ links }: { links: ResumeLink[] }) =>
  links.map((l) => (
    <a key={l.href + l.label} href={l.href} target='_blank' rel='noreferrer' className={link}>
      {l.label}
    </a>
  ));

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className='mt-7 sm:mt-8'>
      <h2 className='font-serif text-[1.35rem] leading-tight text-[#1a1a1a] sm:text-[1.45rem]'>{title}</h2>
      <div className='mt-2.5'>{children}</div>
    </section>
  );
}

// a two-column table (Category | Skills, Certification | Expires). Header row in bold, thin lines between rows.
// firstWidth: width of the left column (the right one gets the rest)
function Table({ head, rows, firstWidth }: { head: [string, string]; rows: [string, string][]; firstWidth: string }) {
  const cell = 'border-b border-[#e2e2e2] py-1.5 pr-4 align-top';
  return (
    <table className='w-full border-collapse text-left'>
      <thead>
        <tr>
          <th className={`${cell} ${bold} border-[#1a1a1a]/30`}>{head[0]}</th>
          <th className={`${cell} ${bold} border-[#1a1a1a]/30`}>{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b]) => (
          <tr key={a}>
            <td className={`${cell} ${firstWidth} font-medium text-[#1a1a1a]`}>{a}</td>
            <td className={cell}>{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className='mt-1.5 list-disc space-y-1 pl-5 marker:text-[#1a1a1a]'>
    {items.map((b) => <li key={b}>{b}</li>)}
  </ul>
);

export default function ResumeDocument() {
  const r = resume;
  return (
    <article
      className='mx-auto w-full max-w-[8.5in] bg-white px-[clamp(20px,7vw,72px)] py-[clamp(28px,7vw,64px)] font-sans
        text-[0.95rem] leading-relaxed text-[#2a2a2a] shadow-[0_10px_40px_rgb(0_0_0/0.18)] sm:text-base'
    >
      <header>
        <h1 className='font-serif text-[2rem] leading-tight text-[#1a1a1a] sm:text-[2.3rem]'>{r.name}</h1>
        <p className='mt-2'>
          <Separated items={[...r.contact.text, ...Links({ links: r.contact.links })]} />
        </p>
      </header>

      <Section title='Experience Summary'>
        <p>{r.summary}</p>
      </Section>

      <Section title='Skills / Attributes'>
        {/* short words, so they sit in columns instead of one long list */}
        <ul className='grid list-disc grid-cols-2 gap-x-6 gap-y-1 pl-5 marker:text-[#1a1a1a] sm:grid-cols-3'>
          {r.attributes.map((a) => <li key={a}>{a}</li>)}
        </ul>
        <div className='mt-5'>
          <Table head={['Category', 'Skills']} rows={r.skills.map((s) => [s.label, s.items])} firstWidth='w-[38%]' />
        </div>
      </Section>

      <Section title='Work Experience'>
        <div className='space-y-6'>
          {r.experience.map((e) => (
            <div key={e.title}>
              <h3 className={bold}>
                {e.title} {'—'} {e.organization}
              </h3>
              <p className='italic text-[#555]'>
                {e.place}
                {BAR}
                {/* a date range never splits across two lines */}
                <span className='whitespace-nowrap'>{e.dates}</span>
              </p>
              <p className='mt-1.5'>{e.intro}</p>
              <Bullets items={e.bullets} />
            </div>
          ))}
        </div>
      </Section>

      <Section title='Certifications'>
        <Table head={['Certification', 'Expires']} rows={r.certifications.map((c) => [c.name, c.expires])} firstWidth='w-[80%]' />
      </Section>

      <Section title='Technologies'>
        {r.technologies.map((t) => (
          <p key={t.label}>
            <strong className={bold}>{t.label}:</strong> {t.items}
          </p>
        ))}
      </Section>
    </article>
  );
}
