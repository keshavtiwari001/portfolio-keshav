import SectionHeading from './SectionHeading';
import Button from './Button';
import { contactMethods } from '../data/contact';

export default function Contact() {
  return (
    <section
      id="contact"
      className="container mx-auto max-w-[600px] animate-fadeInUp px-4 py-24 text-center opacity-0 sm:px-8"
    >
      <SectionHeading>Initiate_Connection</SectionHeading>
      <p className="mb-10 text-lg">
        Currently open for new opportunities. Whether you have a question or just want to say hi,
        I'll try my best to get back to you!
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        {contactMethods.map((method) => (
          <Button
            key={method.id}
            href={method.href}
            variant={method.variant}
            target={method.external ? '_blank' : undefined}
            rel={method.external ? 'noopener noreferrer' : undefined}
          >
            {method.label}
          </Button>
        ))}
      </div>
    </section>
  );
}
