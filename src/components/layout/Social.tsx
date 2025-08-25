import Link from 'next/link';
import { socialMedia } from '@/constants';
import Side from './Side';
import { Icon } from '../icons';

const Social = () => {
  return (
    <Side orientation="left">
      <ul className="m-0 flex list-none flex-col items-center p-0 after:mx-auto after:my-0 after:block after:h-[90px] after:w-[1px] after:bg-lightslate after:content-['']">
        {socialMedia.map(({ url, name }, i) => (
          <li key={i} className="h-[46px] last:mb-5">
            <Link
              href={url}
              aria-label={name}
              target="_blank"
              rel="noreferrer"
              className="p-[10px] hover:-translate-y-[3px] focus:-translate-y-[3px]"
            >
              <Icon name={name} className="h-5 w-5" />
            </Link>
          </li>
        ))}
      </ul>
    </Side>
  );
};

export default Social;
