import Image from 'next/image';
import { screens, type ScreenName } from '@/lib/screens';

export function ScreenImage({ name, sizes, className = '' }: { name: ScreenName; sizes: string; className?: string }) {
  const { src, width, height, alt } = screens[name];
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      className={`w-full h-auto ${className || 'block'}`}
    />
  );
}

// Starting 5 and bench from My Team: side by side, or stacked iPhone crops
// below 768px, where two columns of numbers are too small to read.
export function LineupScreens({ sizes }: { sizes: string }) {
  return (
    <div className="grid gap-y-5 md:grid-cols-2 bg-ink">
      <ScreenImage name="lineup-starters-phone" sizes="100vw" className="block md:hidden" />
      <ScreenImage name="lineup-bench-phone" sizes="100vw" className="block md:hidden" />
      <ScreenImage name="lineup-starters" sizes={sizes} className="hidden md:block" />
      <ScreenImage name="lineup-bench" sizes={sizes} className="hidden md:block" />
    </div>
  );
}

// A crop of an app screen with an optional caption. `phone` swaps in a
// tighter crop below 768px, for captures too wide to read there.
export default function ScreenFigure({
  name,
  phone,
  caption,
  sizes = '(min-width: 768px) 700px, 100vw',
  className = '',
  captionClassName = 'text-paper-muted',
}: {
  name: ScreenName;
  phone?: ScreenName;
  caption?: string;
  sizes?: string;
  className?: string;
  captionClassName?: string;
}) {
  return (
    <figure className={className}>
      <div className="bg-ink">
        {phone && <ScreenImage name={phone} sizes="100vw" className="block md:hidden" />}
        <ScreenImage name={name} sizes={sizes} className={phone ? 'hidden md:block' : 'block'} />
      </div>
      {caption && <figcaption className={`mt-3 text-sm leading-snug ${captionClassName}`}>{caption}</figcaption>}
    </figure>
  );
}
