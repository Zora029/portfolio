'use client';

import { projects } from '@/constants';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '../icons';
import { Reveal } from '@/components';

const Projects = () => {
  const [showMore, setShowMore] = useState(false);
  const GRID_LIMIT = 6;
  const firstSix = projects.slice(0, GRID_LIMIT);
  const projectsToShow = showMore ? projects : firstSix;

  return (
    <section className="flex flex-col items-center">
      <Reveal transitionDelay={0.2}>
        <h2 className="text-[clamp(24px,5vw,var(--fz-heading))]">
          Other Noteworthy Projects
        </h2>
      </Reveal>
      <ul className="resetList relative mt-[50px] grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-[15px] lg:grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
        {projectsToShow &&
          projectsToShow.map(
            ({ title, description, tech, github, external }, i) => (
              <Reveal
                key={i}
                transitionDelay={0.2}
                className="group relative cursor-default"
              >
                <div className="boxShadow flexBetween relative h-full flex-col items-start overflow-auto rounded-base bg-lightnavy px-7 py-8 group-hover:-translate-y-[7px]">
                  <div className="header">
                    <div className="flexBetween mb-[35px]">
                      <div className="text-green">
                        <Icon name="Folder" className="h-10 w-10" />
                      </div>
                      <div className="-mr-[10px] flex items-center text-lightslate">
                        {github && (
                          <Link
                            href={github}
                            aria-label="GitHub Link"
                            target="_blank"
                            rel="noreferrer"
                            className="flexCenter relative z-[1] px-[7px] py-[5px]"
                          >
                            <Icon name="GitHub" className="h-5 w-5" />
                          </Link>
                        )}
                        {external && (
                          <Link
                            href={external}
                            aria-label="External Link"
                            className="flexCenter relative z-[1] px-[7px] py-[5px]"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Icon name="External" className="h-6 w-6" />
                          </Link>
                        )}
                      </div>
                    </div>

                    <h3 className="m-0 mb-[10px] text-xxl text-lightestslate">
                      <Link
                        href={external || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="static before:absolute before:left-0 before:top-0 before:z-0 before:block before:h-full before:w-full before:content-['']"
                      >
                        {title}
                      </Link>
                    </h3>

                    <div className="text-[17px] text-lightslate">
                      {description &&
                        description.map((el, i) => (
                          <p key={i} className="m-0">
                            {el}
                          </p>
                        ))}
                    </div>
                  </div>

                  <div className="footer">
                    {tech && (
                      <ul className="m-0 mt-5 flex grow list-none flex-wrap items-end p-0">
                        {tech.map((tech, i) => (
                          <li
                            key={i}
                            className="mr-[15px] font-mono text-xxs leading-relaxed last-of-type:mr-0"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            ),
          )}
      </ul>
      {projects.length > GRID_LIMIT && (
        <button
          className="button mx-auto mb-0 mt-20"
          onClick={() => setShowMore((current) => !current)}
        >
          Show {showMore ? 'Less' : 'More'}
        </button>
      )}
    </section>
  );
};

export default Projects;
