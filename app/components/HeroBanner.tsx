import Link from 'next/link'
import React from 'react'
import ArrowIcon from './icons/arrowIcon'
import { SOCIALS } from '../data'
import { useTranslation } from 'react-i18next';

function HeroBanner() {
  const { t } = useTranslation();

  return (
    <div
      id="hero"
      className=" section my-16 lg:m-0 flex flex-col gap-10 text-center justify-center items-center  relative "
    >
      <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 lg:w-100 h-100 bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex flex-col gap-5 max-w-2xl animate-fade-in">
        <span className="text-accent/80 text-sm font-medium tracking-widest uppercase">
          Front-End Developer
        </span>

        <h1 className="text-2xl lg:text-6xl text-accent font-extrabold leading-tight tracking-tight">
          {t('hero.greeting')}
        </h1>

        <p className="whitespace-pre-line text-base md:text-lg text-foreground/70 leading-relaxed">
          {t('hero.bio')}
        </p>
      </div>

      <Link
        href="mailto:jazsaraviav@gmail.com"
        className="group glass button flex items-center gap-2 px-6 py-3 rounded-full border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:scale-105"
      >
        <p className="group-hover:text-accent transition-colors">{t('hero.contact')}</p>
        <ArrowIcon
          size={18}
          className="group-hover:stroke-accent  transition-all duration-300"
          direction="right"
        />
      </Link>

      <div className="flex gap-3 justify-center mt-2">
        {SOCIALS.map((social) => (
          <a key={social.id}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full glass hover:text-accent hover:scale-110 hover:-translate-y-0.5 transition-all duration-300"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  )
}

export default HeroBanner