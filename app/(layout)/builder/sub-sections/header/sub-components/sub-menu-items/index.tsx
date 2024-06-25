import { cn } from '@/lib/shadcn/utils';
import { ISubMenu } from '../../interface';
import Link from 'next/link';

export const SubMenuItems = ({
  items,
  clickHandler,
}: Pick<ISubMenu, 'items' | 'clickHandler'>) => {
  return (
    <ul
      className={cn(
        // Layout
        'z-99 left-0 top-full w-auto min-w-[16rem] list-disc flex-col items-start justify-start gap-8 rounded-b-2xl rounded-tr-2xl px-5 pt-8 text-md font-bold lg:absolute lg:list-none lg:gap-2 lg:p-4 lg:text-base lg:font-normal',
        // Color
        ' bg-transparent text-white lg:bg-gradient-1',
        // Animation
        'flex origin-top lg:invisible lg:flex lg:opacity-0 lg:transition-all lg:animate-in lg:group-hover:visible lg:group-hover:opacity-100'
      )}
    >
      {items?.map((subLink, j) => (
        <li key={j}>
          <Link
            {...subLink}
            className="animated-underline"
            onClick={clickHandler}
          >
            {subLink.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};
