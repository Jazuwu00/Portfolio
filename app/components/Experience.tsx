import { SlSocialLinkedin } from 'react-icons/sl';
import { EXPERIENCE } from '../data'
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { FaLinkedin } from 'react-icons/fa';

function Experience() {
  const { t } = useTranslation();

  return (
    <div id="experience" className="section text-sm md:text-base text-foreground/80">

      <h1 className="sectionTitle">{t('experience.title')}</h1>


      <div className="flex flex-col w-full max-w-2xl">
        {EXPERIENCE.map((item) => (
          <div key={item.id} className="relative lg:pl-8 ">

            {/* Punto */}
            <span className="hidden lg:flex absolute left-0 top-1.5 w-2 h-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(var(--accent-rgb),0.15)]" />

            <div className="glass rounded-2xl border border-accent/10 hover:border-accent/30 transition-colors duration-300 p-6 flex flex-col gap-2 text-left">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className=" font-semibold text-base lg:text-xl text-foreground/80">
                  {t(`experience.items.${item.id}.company`)}
                </span>
                <span className="text-xs uppercase tracking-wide opacity-50">
                  {t(`experience.items.${item.id}.period`)}
                </span>
              </div>

              <p className="text-accent/90 text-sm font-medium">
                {t(`experience.items.${item.id}.role`)}
              </p>

              <ul className="flex flex-col gap-2 mt-3">
                {(t(`experience.items.${item.id}.bullets`, {
                  returnObjects: true,
                }) as string[]).map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm opacity-75 leading-relaxed">
                    <span className="mt-2 w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <div className='flex gap-2 items-center mt-3 text-sm'>
                <p >{t(`experience.items.${item.id}.reference`) + ': ' + item.reference}</p>
                <Link href={item.referenceLink}>
                  < FaLinkedin />

                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience