import Link from 'next/link';
import Side from './Side';
import { email } from '@/constants';

const Email = () => {
  return (
    <Side orientation="right">
      <div className="relative flex flex-col items-center after:mx-auto after:my-0 after:block after:h-[90px] after:w-[1px] after:bg-lightslate after:content-['']">
        <Link
          href={`mailto:${email}`}
          className="verticalText text-xxs mx-auto my-5 p-[10px] font-mono leading-[18px] tracking-widest transition hover:-translate-y-[3px] focus:-translate-y-[3px]"
        >
          {email}
        </Link>
      </div>
    </Side>
  );
};

export default Email;
