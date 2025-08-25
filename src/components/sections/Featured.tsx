import Link from 'next/link';
import Image from 'next/image';
import { featured } from '@/constants';
import { Icon } from '../icons';
import { Reveal } from '@/components';

const Featured = () => {
  return (
    <section id="projects">
      <Reveal transitionDelay={0.2}>
        <h2 className="numbered-heading">Some Things I’ve Built</h2>
      </Reveal>

      <ul className="resetList">
        {featured.map(
          ({ title, cover, description, tech, cta, external, github }, i) => (
            <Reveal
              key={i}
              transitionDelay={0.2}
              className="featured-li tabletL:boxShadow relative grid grid-cols-[repeat(12,1fr)] items-center gap-[10px]"
            >
              <div className="project-content relative col-[1/7] row-[1/-1] mobileL:px-[25px] mobileL:pb-5 mobileL:pt-[30px] tabletL:z-[5] tabletL:col-[1/-1] tabletL:flex tabletL:h-full tabletL:flex-col tabletL:content-center tabletL:p-10 tabletL:pb-[30px] md:desktopS:col-[1/9] ">
                <div className="">
                  <p className="mx-0 my-[10px] font-mono text-xs font-normal text-green">
                    Featured Project
                  </p>

                  <h3 className="group text-[clamp(24px,5vw,28px)] text-lightestslate md:m-0 md:mb-5 tabletL:text-white">
                    <Link
                      href={external || '/'}
                      className="static before:absolute before:left-0 before:top-0 before:z-0 before:block before:h-full before:w-full before:content-[''] md:relative md:z-[1]"
                    >
                      {title}
                    </Link>
                  </h3>

                  <div className="boxShadow relative z-[2] rounded-base bg-transparent px-0 py-5 text-lg text-lightslate md:bg-lightnavy md:p-[25px] tabletL:shadow-none tabletL:hover:shadow-none">
                    {description.map((el, i) => (
                      <p key={i}>{el}</p>
                    ))}
                  </div>

                  {tech.length && (
                    <ul className="project-tech-list relative z-[2] mx-0 mb-[10px] mt-[25px] flex list-none flex-wrap p-0 tabletL:mx-0 tabletL:my-[10px]">
                      {tech.map((tech, i) => (
                        <li
                          key={i}
                          className="m-0 mb-[5px] mr-5 whitespace-nowrap font-mono text-xs text-lightslate tabletL:m-0 tabletL:mb-[5px] tabletL:mr-[10px] tabletL:text-lightestslate"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="project-links relative -ml-[10px] mt-[10px] flex items-center text-lightestslate">
                    {cta && (
                      <Link
                        href={cta}
                        aria-label="Course Link"
                        className="flexCenter smallButton m-[10px] p-[10px]"
                      >
                        Learn More
                      </Link>
                    )}
                    {github && (
                      <Link
                        href={github}
                        aria-label="GitHub Link"
                        className="flexCenter p-[10px]"
                      >
                        <Icon name="GitHub" className="h-5 w-5" />
                      </Link>
                    )}
                    {external && !cta && (
                      <Link
                        href={external}
                        aria-label="External Link"
                        className="flexCenter p-[10px]"
                      >
                        <Icon name="External" className="-mt-1 h-5 w-5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-image boxShadow relative z-[1] col-[6/-1] row-[1/-1] tabletL:col-[1/-1] tabletL:h-full tabletL:opacity-25">
                <Link
                  href={external ? external : github ? github : '#'}
                  className="h-full w-full rounded-base align-middle"
                >
                  <Image
                    src={cover}
                    alt={title}
                    width={700}
                    height={438}
                    className="rounded-base brightness-50 contrast-[1] grayscale-[100%] md:filter-none tabletL:h-full tabletL:w-auto tabletL:object-cover"
                  />
                </Link>
              </div>
            </Reveal>
          ),
        )}
      </ul>
    </section>
  );
};

export default Featured;
