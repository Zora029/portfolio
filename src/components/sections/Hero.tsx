import { useTranslations } from 'next-intl';

import { Reveal } from '@/components';
import { navLinks } from '@/constants';

const Hero = () => {
  const t = useTranslations('Home.Hero');

  const one = (
    <p className="mb-[30px] ml-1 mr-0 mt-0 font-mono text-md font-normal text-green mobileL:mb-5 mobileL:ml-0.5">
      {t('Greeting')}
    </p>
  );
  const two = <h1 className="big-heading">{t('Name')}.</h1>;
  const three = (
    <h2 className="big-heading mt-[5px] leading-[0.9] text-slate">
      {t('Profession')}.
    </h2>
  );
  const four = <p className="mx-0 mb-0 mt-5 max-w-xl">{t('Introduction')}</p>;
  const five = (
    <a
      className="bigButton mt-[50px]"
      href="https://www.newline.co/courses/build-a-spotify-connected-app"
      target="_blank"
      rel="noreferrer"
    >
      {t('CallToAction')}
    </a>
  );

  const items = [one, two, three, four, five];

  return (
    <section className="flexCenter h-screen min-h-screen flex-col items-start p-0 pt-[--nav-height] mobileM:h-auto">
      {items.map((item, i) => (
        <Reveal
          key={i}
          fading="fadeup"
          transitionDelay={0.1 * (i + navLinks.length + 1)}
        >
          {item}
        </Reveal>
      ))}
    </section>
  );
};

export default Hero;
