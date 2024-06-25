'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '@/public/brand/logo';
import { MenuItems } from './sub-components/menu-items';
import { ScrollArea } from '@/components/ui/scroll-area';
import { HamBurgerButton } from './sub-components/hamburger-button';
import { cn } from '@/lib/shadcn/utils';
import { IHeader } from './interface';

/** This is the header section. This should render at the top of every page. */
export function Header({ menuLinks, cta, variants = 'white' }: IHeader) {
  const [sticky, setSticky] = useState<
    'scrollUp' | 'scrollDown' | 'scrollHideArea' | 'scrolledTop'
  >('scrolledTop');
  const [showMenu, setShowMenu] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const navbarClasses = cn(
    'w-full left-0 right-0 top-0 absolute bg-transparent py-8 z-444 transition-all duration-700',
    {
      'top-0 bg-white shadow-1 duration-1000 py-6 fixed': sticky == 'scrollUp',
      '-top-[calc(var(--header-height)+2rem)] fixed':
        sticky == 'scrollDown' || sticky == 'scrollHideArea',
      'max-lg:top-0 fixed': sticky == 'scrollUp' || showMenu,
    },
    [variants == 'white' && 'bg-white']
  );

  useEffect(() => {
    if (window) {
      let lastScrollTop = 0;
      const handleScroll = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop) {
          setSticky('scrollDown');
        } else if (scrollTop < 200) {
          setSticky('scrolledTop');
        } else if (scrollTop < 500) {
          setSticky('scrollHideArea');
        } else {
          setSticky('scrollUp');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
      };

      window.addEventListener('scroll', handleScroll);

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [showMenu]);

  useEffect(() => {
    const updateHeaderHeight = () => {
      const headerHeight = headerRef.current?.clientHeight || 157;
      if (document) {
        document.documentElement.style.setProperty(
          '--header-height',
          `${headerHeight}px`
        );
      }
    };

    // Update the height initially
    updateHeaderHeight();
    // Update the height each time the window is resized
    window.addEventListener('scrollend', updateHeaderHeight);
    return () => {
      window.removeEventListener('scrollend', updateHeaderHeight);
    };
  }, [headerRef]);

  return (
    <header className={navbarClasses} ref={headerRef}>
      <nav>
        <div className="container flex w-full items-center justify-between gap-12">
          <div className="z-111 w-[6.4375rem] md:w-[9.375rem]">
            <Link href="/">
              <div className="hidden lg:block">
                <BrandLogo
                  variant={
                    sticky == 'scrollUp' || variants == 'white'
                      ? 'default'
                      : 'light'
                  }
                />
              </div>
              <div className="block lg:hidden">
                <BrandLogo
                  variant={
                    showMenu ||
                    (sticky != 'scrollUp' && variants == 'transparent')
                      ? 'light'
                      : 'default'
                  }
                />
              </div>
            </Link>
          </div>
          <div className="hidden lg:block">
            <MenuItems
              sticky={sticky == 'scrollUp'}
              menuLinks={menuLinks}
              cta={cta}
              variants={variants}
            />
          </div>
          <HamBurgerButton
            sticky={sticky == 'scrollUp'}
            showMenu={showMenu}
            variants={variants}
            clickHandler={() => setShowMenu((prev) => !prev)}
          />
        </div>
        {showMenu && (
          <div
            className={cn(
              'z-99 absolute left-0 top-0 block h-fit w-full origin-top-right overflow-hidden bg-gradient-1 pt-[var(--header-height)] transition-all animate-in lg:hidden',
              showMenu ? 'scale-100' : 'scale-0'
            )}
          >
            <div className="container">
              <ScrollArea
                scrollBarClassName="pt-4 pb-4 mr-1"
                viewportClassName="relative h-[calc(100vh-var(--header-height))] w-full pb-8"
              >
                <MenuItems
                  sticky={sticky == 'scrollUp'}
                  menuLinks={menuLinks}
                  cta={cta}
                  variants="transparent"
                  clickHandler={() => setShowMenu(false)}
                />
              </ScrollArea>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
