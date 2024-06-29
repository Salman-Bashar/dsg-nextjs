import { cn } from '@/lib/shadcn/utils';
import { DefaultLogo } from './default-logo';
import { LightLogo } from './light-logo';

interface IBrandLogo {
  variant: 'default' | 'light';
}

export const BrandLogo = ({ variant }: IBrandLogo) => {
  const commonClasses = cn('max-h-[4rem] max-w-[13.875rem]');
  switch (variant) {
    case 'light':
      return (
        <div className={commonClasses}>
          <LightLogo />
        </div>
      );
    default:
      return (
        <div className={commonClasses}>
          <DefaultLogo />
        </div>
      );
  }
};
