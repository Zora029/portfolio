import Link from 'next/link';
import { socialMedia } from '@/constants';
import { Icon } from '../icons';

const Footer = () => {
  return (
    <footer className="flexCenter h-auto min-h-[70px] flex-col p-[15px] text-center">
      <div className="mx-auto mb-[10px] mt-0 block w-full max-w-[270px] text-lightslate md:hidden">
        <ul className="flexBetween m-0 list-none p-0">
          {socialMedia.map(({ url, name }, i) => (
            <li key={i}>
              <Link
                href={url}
                aria-label={name}
                target="_blank"
                className="p-[10px]"
              >
                <Icon name={name} className="h-5 w-5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-xxs font-mono leading-none text-lightslate">
        <Link
          href="https://github.com/bchiang7/v4"
          target="_blank"
          className="p-[10px]"
        >
          <div className="">Designed &amp; Build by Brittany Chiang</div>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
