import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavigationMenuItem.css';

interface NavigationMenuItemProps {
  link: string;
  label: string;
  dropdown?: boolean;
  /** Always shown in the orange accent, whatever page you are on. */
  featured?: boolean;
  onClick?: () => void;
}

function NavigationMenuItem(props: NavigationMenuItemProps) {
  return (
    <NavLink
      to={props.link}
      // Home only counts as current on '/', not on every page under it.
      end={props.link === '/'}
      onClick={props.onClick}
      className={({ isActive }) => `
        navigation-menu-item
        ${props.dropdown ? 'p-4 hover:rounded-md hover:bg-gray-100' : ''}
        ${props.featured ? 'is-featured' : ''}
        ${isActive ? 'is-active' : ''}
      `}
    >
      {props.label}
    </NavLink>
  );
}

export default NavigationMenuItem;
