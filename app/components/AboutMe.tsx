import React from 'react'
import { useTranslation } from 'react-i18next';


function AboutMe() {
  const { t } = useTranslation();
  const highlights = Array.isArray(t("aboutme.highlights", { returnObjects: true }))
    ? (t("aboutme.highlights", { returnObjects: true }) as string[])
    : []; return (
      <div id="aboutme" className="section text-sm md:text-base text-foreground/80">
        <div className="max-w-7xl">
          <h1 className="sectionTitle">{t("aboutme.title")}</h1>
          <p className="sectionSubtitle">{t("aboutme.description")}</p>
        </div>

        <ul className="flex flex-col gap-3  max-w-2xl">
          {highlights.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-2 "
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    )
}

export default AboutMe