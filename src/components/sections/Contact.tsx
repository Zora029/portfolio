import Link from 'next/link';
import { email } from '@/constants';
import { Reveal } from '@/components';

const Contact = () => {
  return (
    <section
      id="contact"
      className="mx-auto mb-[50px] mt-0 max-w-[600px] text-center md:mb-[100px]"
    >
      <Reveal>
        <h2 className="numbered-heading mb-5 block font-mono text-md font-normal text-green before:bottom-0 before:text-sm after:hidden">
          What’s Next?
        </h2>
        <h2 className="text-[clamp(40px,5vw,60px)]">Get In Touch</h2>
        <p className="m-0">
          Although I’m not currently looking for any new opportunities, my inbox
          is always open. Whether you have a question or just want to say hi,
          I’ll try my best to get back to you!
        </p>
        <Link className="bigButton mt-[50px]" href={`mailto:${email}`}>
          Say Hello
        </Link>
      </Reveal>
    </section>
  );
};

export default Contact;
