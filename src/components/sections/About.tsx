import Image from 'next/image';
import { Reveal } from '@/components';

const About = () => {
  const skills = [
    'JavaScript (ES6+)',
    'TypeScript',
    'React',
    'Tailwind',
    'Node.js',
    'WordPress',
  ];
  return (
    <section id="about" className="max-w-4xl">
      <Reveal transitionDelay={0.2}>
        <h2 className="numbered-heading">About me</h2>
        <div className="grid grid-cols-[3fr_2fr] gap-[50px] tabletL:block">
          <div className="styledText">
            <div>
              <p>
                Hello! My name is Brittany and I enjoy creating things that live
                on the internet. My interest in web development started back in
                2012 when I decided to try editing custom Tumblr themes — turns
                out hacking together a custom reblog button taught me a lot
                about HTML &amp; CSS!
              </p>

              <p>
                Fast-forward to today, and I’ve had the privilege of working at{' '}
                <a href="https://us.mullenlowe.com/">an advertising agency</a>,{' '}
                <a href="https://starry.com/">a start-up</a>,{' '}
                <a href="https://www.apple.com/">a huge corporation</a>, and{' '}
                <a href="https://scout.camd.northeastern.edu/">
                  a student-led design studio
                </a>
                . My main focus these days is building accessible, inclusive
                products and digital experiences at{' '}
                <a href="https://upstatement.com/">Upstatement</a> for a variety
                of clients.
              </p>

              <p>
                I also recently{' '}
                <a href="https://www.newline.co/courses/build-a-spotify-connected-app">
                  launched a course
                </a>{' '}
                that covers everything you need to build a web app with the
                Spotify API using Node &amp; React.
              </p>

              <p>
                Here are a few technologies I’ve been working with recently:
              </p>
            </div>

            <ul className="m-0 mt-5 grid list-none grid-cols-[repeat(2,minmax(140px,200px))] gap-[0_10px] overflow-hidden p-0">
              {skills.map((skill, i) => (
                <li
                  key={i}
                  className="relative mb-[10px] pl-5 font-mono text-xs before:absolute before:left-0 before:text-sm before:leading-3 before:text-green before:content-['▹']"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative max-w-xs tabletL:mx-auto tabletL:mt-[50px] tabletL:w-3/4">
            <div className="">
              <Image src="/hero.png" alt="Headshot" width={500} height={500} />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default About;
