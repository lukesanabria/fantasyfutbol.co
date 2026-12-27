import Image from 'next/image';
import { screens, type ScreenName } from '@/lib/screens';

// A full app screen in a plain device outline.
export default function DeviceFrame({
  screen,
  device = 'phone',
  sizes,
  priority = false,
  className = '',
}: {
  screen: ScreenName;
  device?: 'phone' | 'tablet';
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const { src, width, height, alt } = screens[screen];
  return (
    <div className={`device device-${device} ${className}`}>
      <div className="device-body">
        <div className="device-screen">
          <Image
            src={src}
            width={width}
            height={height}
            alt={alt}
            sizes={sizes}
            priority={priority}
            className="block w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
}
