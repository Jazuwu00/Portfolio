import React from 'react'
import { EDUCATION } from '../data'
import { useTranslation } from 'react-i18next';

function Education() {
  const { t } = useTranslation();

  return (
    <div id="education" className="section">
      <div>
        <h1 className="sectionTitle">{t('education.title')}</h1>
        <h2 className=' sectionSubtitle'>{t('education.subtitle')}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {EDUCATION.map((item) => (
          <div
            key={item.id}
            className="glass p-5 flex flex-col gap-2 text-left rounded-2xl border border-accent/10 hover:border-accent/30 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold text-base lg:text-xl text-foreground/80 leading-snug">
                {t(`education.items.${item.id}.institution`)}
              </h2>
              {item.ongoing && (
                <span className="text-[10px] uppercase tracking-wide text-accent bg-accent/10 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                  {t('education.ongoing')}
                </span>
              )}
            </div>

            <p className="text-sm font-medium opacity-90">
              {t(`education.items.${item.id}.program`)}
            </p>

            <p className="text-xs opacity-60 leading-relaxed">
              {t(`education.items.${item.id}.description`)}
            </p>

            <span className="text-xs opacity-50 mt-auto pt-2">
              {t(`education.items.${item.id}.period`)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Education