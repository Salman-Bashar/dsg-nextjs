import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { PortableTextComponent } from '..';

export interface ISanityPortableTextQuoteText {
  _type: 'quoteText';
  textAlignment: 'left' | 'center';
  textContent: ISanityPortableText;
}

export default function QuoteText({
  textAlignment,
  textContent,
}: ISanityPortableTextQuoteText) {
  return (
    <div
      className={`py-[1.875rem] lg:mx-auto lg:max-w-[62.5rem] lg:py-[3.125rem] ${textAlignment == 'center' ? 'text-center' : 'text-left'}`}
    >
      <PortableTextComponent content={textContent} />
    </div>
  );
}
