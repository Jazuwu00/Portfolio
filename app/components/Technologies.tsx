import React from 'react'
import { TECHNOLOGIES } from '../data'
import { useTranslation } from 'react-i18next';

function Technologies() {
    const { t } = useTranslation();

    return (
        <div id="technologies" className=" section text-sm md:text-base text-foreground/80">
            <div>
                <h1 className="sectionTitle">{t('technologies.title')}</h1>
                <p className="sectionSubtitle">{t('technologies.subtitle')}</p>
            </div>

            <div className="flex flex-col gap-4 n  ">
                {TECHNOLOGIES.map((group) => (
                    <section key={group.category} className="mb-8">

                        <p className=" mb-4 font-semibold text-base lg:text-xl text-foreground/80">
                            {t(`technologies.categories.${group.category}`)}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            {group.items.map((tech) => (
                                <div
                                    key={tech.id}
                                    className="flex flex-col glass p-2 w-28 h-20 justify-center items-center gap-2"
                                >
                                    {tech.icon}
                                    <p className="text-xs">{tech.label}</p>
                                </div>
                            ))}
                        </div>

                    </section>
                ))}
            </div>
        </div>
    )
}

export default Technologies