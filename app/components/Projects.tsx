import React from 'react'
import { PROJECTS } from '../data'
import { useTranslation } from 'react-i18next';
import { SiGithub } from 'react-icons/si';
import ButtonGlass from './ui/ButtonGlass';

function Projects() {
    const { t } = useTranslation();

    return (
        <div id="projects" className="section">
            <div>
                <h1 className="sectionTitle">{t('proyects.title')}</h1>
                <p className="sectionSubtitle">{t('proyects.subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {PROJECTS.map((project) => (
                    <div key={project.id} className=" p-6 flex flex-col gap-3 text-left glass">
                        <h2 className="font-semibold text-base lg:text-xl text-foreground/80">{t(`proyects.items.${project.id}.title`)}</h2>
                        <p className="opacity-80 text-sm">{t(`proyects.items.${project.id}.description`)}</p>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((item, index) => (
                                <div key={index}>{item}</div>
                            ))}
                        </div>
                        <div className="flex gap-4 mt-2 text-sm">
                            {project.repo && (
                                <ButtonGlass href={project.repo}>
                                    <SiGithub size={10}
                                    />
                                    <p >{t('proyects.viewCode')}</p>


                                </ButtonGlass>
                            )}
                            {project.demo && (
                                <ButtonGlass href={project.demo}>
                                    <p className="group-hover:text-accent transition-colors">{t('proyects.viewDemo')}</p>
                                </ButtonGlass>
                            )}
                            {!project.repo && !project.demo && (
                                <span className=" opacity-50">{t('proyects.noLink')}</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>)
}

export default Projects