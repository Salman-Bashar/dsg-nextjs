import { cn } from '@/lib/shadcn/utils';
import { IHeader } from '../../interface';

interface IHamBurgerButton extends Pick<IHeader, 'variants'> {
  sticky: boolean;
  showMenu: boolean;
  clickHandler: () => void;
}

export const HamBurgerButton = ({
  sticky,
  showMenu,
  clickHandler,
  variants = 'white',
}: IHamBurgerButton) => {
  return (
    <button
      className="z-111 relative block h-9 w-10 p-2 lg:hidden"
      onClick={clickHandler}
    >
      <span className="relative block h-full w-full">
        <span
          className={cn(
            'absolute left-0 top-0 block h-[2px] w-full origin-left bg-black transition-all animate-in',
            variants == 'transparent' && !sticky && 'bg-white',
            showMenu ? 'scale-x-0 bg-white' : 'scale-x-100'
          )}
        />
        <span
          className={cn(
            'absolute top-[calc(50%-1px)] block h-[2px] w-full bg-black transition-all animate-in',
            variants == 'transparent' && !sticky && 'bg-white',
            showMenu ? '-rotate-45 bg-white' : 'rotate-0'
          )}
        />
        <span
          className={cn(
            'absolute top-[calc(50%-1px)] block h-[2px] w-full bg-black transition-all animate-in',
            variants == 'transparent' && !sticky && 'bg-white',
            showMenu ? 'rotate-45 bg-white' : 'rotate-0'
          )}
        />
        <span
          className={cn(
            'absolute bottom-0 left-0 block h-[2px] w-full origin-right bg-black transition-all animate-in',
            variants == 'transparent' && !sticky && 'bg-white',
            showMenu ? 'scale-x-0 bg-white' : 'scale-x-100'
          )}
        />
      </span>
    </button>
  );
};
