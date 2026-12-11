import React, { useRef, useState } from 'react';
import { IoMenu, IoClose } from 'react-icons/io5';
import { useOutsideClick } from '../../hooks/use-outside-click';
import NavigationMenuItem from './NavigationMenuItem';
import './NavigationMenu.css';
import { MERCH_ENABLED } from '../lib/features';

function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useOutsideClick(menuRef, () => setIsOpen(false));

  const navigationLinks = {
    'Home': '/',
    'About': '/about',
    'Events': '/events',
    ...(MERCH_ENABLED ? { 'Merch': '/merch' } : {}),
    'Resources': '/resources',
    'Elections': '/elections',
    'Photos': 'https://www.flickr.com/photos/137141057@N04/albums/',
  };

  // Shown in the orange accent on every page.
  const featuredLinks = new Set(['Home', 'Elections']);

  return (
    <>
      <div className='navigation-menu-container'>
        {
          Object.entries(navigationLinks)
            .map(([label, link], key) => {
              return <NavigationMenuItem
                label={label}
                link={link}
                featured={featuredLinks.has(label)}
                key={key}
              />;
            })
        }
      </div>

      <div className='md:hidden relative' ref={menuRef}>
        <div
          className='navigation-menu-icon'
          onClick={() => setIsOpen(!isOpen)}
        >
          {
            !isOpen
              ? <IoMenu className='h-10 w-auto' />
              : <IoClose className='h-10 w-auto' />
          }
        </div>
        <div className={`navigation-menu-dropdown ${!isOpen ? 'hidden' : ''}`}>
          {
            Object.entries(navigationLinks)
              .map(([label, link], key) => {
                return <NavigationMenuItem
                  label={label}
                  link={link}
                  dropdown={true}
                  featured={featuredLinks.has(label)}
                  onClick={() => setIsOpen(false)}
                  key={key}
                />;
              })
          }
        </div>
      </div>
    </>
  );
}

export default NavigationMenu;
