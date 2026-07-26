import React from 'react'
import { DEVELOPMENT_SETUP } from '../data'
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import desktop from '../../public/desktop.png'

function SetUp() {
  const { t } = useTranslation();

  return (
    <div id="setUp" className="section">
      <div className="max-w-2xl">
        <h1 className="sectionTitle">{t("setUp.title")}</h1>
        <p className="sectionSubtitle">{t("setUp.description")}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-start ">
        {/* Imagen del setup */}
        <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden glass border border-accent/10 relative group">
          <Image
            src={desktop}
            alt="Development setup"
            className="w-full h-auto max-h-100 object-contain lg:object-fill group-hover:scale-105 transition-transform duration-500"
            placeholder="blur"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Specs del setup */}
        <div className="w-full lg:w-1/2">
          <h2 className=" font-semibold mb-6 opacity-90 text-base lg:text-xl text-foreground/80">
            {t("setUp.setup.title")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DEVELOPMENT_SETUP.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-1 p-3 rounded-xl glass border border-accent/10 hover:border-accent/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="text-xs uppercase tracking-wide opacity-50">
                  {t(`setUp.setup.${item.id}`)}
                </span>
                <span className="text-sm font-medium">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SetUp