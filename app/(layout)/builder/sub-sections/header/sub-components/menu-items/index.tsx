import { CustomButton } from '@/components/button';
import { cn } from '@/lib/shadcn/utils';
import { IMenuItems } from './interface';
import styles from './menu-items.module.css';
import { IconStore } from '@/components/icon-store';
import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from '@/components/ui/accordion';
import { SubMenuItems } from '../sub-menu-items';

export function MenuItems({
  menuLinks,
  cta,
  variants,
  sticky,
  clickHandler,
}: IMenuItems) {
  const [activeId, setActiveId] = useState('');

  return (
    <div className="flex w-full flex-col items-start gap-10 lg:relative lg:w-auto lg:flex-row lg:items-center lg:gap-7 xl:gap-9">
      {menuLinks && !!menuLinks.length && (
        <ul className="flex flex-col items-start gap-9 lg:flex-row lg:items-center lg:gap-5 xl:gap-7">
          {menuLinks.map((link, i) => {
            const ID = `id-${i}`;
            return (
              <li
                className={cn(
                  // Layout
                  // Note: Here using the extra mt-2 for match the design
                  'lg:font-medium group box-border cursor-pointer text-xl font-normal lg:mt-2 lg:cursor-default lg:text-base',
                  // Color
                  sticky || variants == 'white'
                    ? 'text-white lg:text-black lg:hover:text-white'
                    : 'text-white'
                )}
                key={i}
              >
                {'title' in link ? (
                  /** Menu Item with sub-menu **/
                  <span
                    className={cn(
                      // Layout
                      // Note: Here using the extra pb-2 for match the design
                      'relative block rounded-t-xl lg:px-3 lg:pb-6 lg:pt-4',
                      // Animation
                      'lg:group-hover:bg-primary transition-all animate-in lg:group-hover:text-white'
                    )}
                    onClick={() =>
                      setActiveId((prev) => (prev == ID ? '' : ID))
                    }
                  >
                    <span
                      className={cn(
                        // Layout
                        'absolute -right-6 bottom-0 hidden h-5 w-6 lg:block',
                        // Animation
                        'invisible opacity-0 transition-all animate-in group-hover:visible group-hover:opacity-100',
                        styles['sub-menu-curve']
                      )}
                    />
                    <span className="z-111 relative flex select-none items-center">
                      {link.title}
                      <IconStore
                        iconName="chevron-right"
                        className={cn(
                          'block text-xl transition-all animate-in lg:hidden',
                          activeId == ID ? 'rotate-90' : 'rotate-0'
                        )}
                      />
                    </span>
                    {/* Render SubMenuItems multiple for desktop and mobile */}
                    {link.items && !!link.items.length && (
                      <>
                        <span className="hidden lg:block">
                          <SubMenuItems
                            items={link.items}
                            clickHandler={clickHandler}
                          />
                        </span>
                        <Accordion
                          className="block lg:hidden"
                          type="multiple"
                          value={[activeId]}
                        >
                          <AccordionItem className="border-0" value={ID}>
                            <AccordionContent>
                              <SubMenuItems
                                items={link.items}
                                clickHandler={clickHandler}
                              />
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </>
                    )}
                  </span>
                ) : (
                  /** Single Menu Item **/
                  <CustomButton
                    colorScheme="secondary"
                    type="action"
                    onButtonClick={() => clickHandler}
                    {...link}
                    // Note: Here using the extra pb-2 for match the design
                    className="lg:hover:text-primary block transition-all animate-in lg:px-3 lg:pb-6 lg:pt-4"
                  >
                    {link.label}
                  </CustomButton>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {cta && (
        <>
          <div className="hidden lg:block">
            <CustomButton
              type="link"
              colorScheme={
                sticky || variants == 'white' ? 'primary' : 'secondary'
              }
              {...cta}
            >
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
