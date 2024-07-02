import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import Image from 'next/image';
import { PortableTextComponent } from '..';
import { IImage } from '@/lib/types';

export interface ISanityPortableTextInlineImage {
  _type: 'inlineImage';
  inlineImage: IImage;
  imagePosition: 'left' | 'right';
  inlineTextContent: ISanityPortableText;
}

export default function InlineImage({
  imagePosition,
  inlineImage,
  inlineTextContent,
}: ISanityPortableTextInlineImage) {
  return (
    <div className="flex flex-col gap-x-[3.125rem] gap-y-[1.25rem] md:flex-row">
      <Image
        src={inlineImage.src}
        width={inlineImage.width}
        height={inlineImage.height}
        placeholder="blur"
        blurDataURL={inlineImage.lqip}
        alt={inlineImage.alt || 'Image'}
        className={`${imagePosition == 'left' ? 'order-1' : 'order-2'}`}
      />
      <div className={`${imagePosition == 'left' ? 'order-2' : 'order-1'}`}>
        <PortableTextComponent content={inlineTextContent} />
      </div>
    </div>
  );
}
