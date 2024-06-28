import { CustomButton } from '@/components/button';
import { cn } from '@/lib/shadcn/utils';
import { IMenuItems } from './interface';
import Link from 'next/link';

export function MenuItems({
  menuLinks,
  cta,
  variants,
  clickHandler,
}: IMenuItems) {
  return (
    <div className="flex w-full flex-col items-start gap-10 lg:relative lg:w-auto lg:flex-row lg:items-center lg:gap-7 xl:gap-9">
      {menuLinks && !!menuLinks.length && (
        <ul className="flex flex-col items-start gap-9 lg:flex-row lg:items-center lg:gap-5 xl:gap-7">
          {menuLinks.map((link, i) => {
            return (
              <li
                className={cn(
                  // Layout
                  // Note: Here using the extra mt-2 for match the design
                  'lg:font-medium group box-border cursor-pointer text-xl font-normal lg:mt-2 lg:cursor-default lg:text-base',
                  // Color
                  variants == 'white'
                    ? 'text-white lg:text-black lg:hover:text-primary-dark'
                    : 'text-white'
                )}
                key={i}
                onClick={clickHandler}
              >
                <Link {...link} target="_blank">
                  {link.label}{' '}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {cta && (
        <>
          <div className="hidden lg:block">
            <CustomButton type="link" colorScheme={'primary'} {...cta}>
              {cta.label}
            </CustomButton>
          </div>
          <div className="block lg:hidden">
            <CustomButton colorScheme="secondary" type="link" {...cta}>
              {cta.label}
            </CustomButton>
          </div>
        </>
      )}
    </div>
  );
}
