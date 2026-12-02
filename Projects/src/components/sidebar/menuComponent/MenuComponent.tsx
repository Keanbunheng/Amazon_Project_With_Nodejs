import React, { useEffect, useState } from 'react';
import { RiArrowRightSLine } from 'react-icons/ri';
import './MenuStyle.css';
import { Flex } from 'antd';
import { Link } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { FaArrowLeft } from 'react-icons/fa6';
import {
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp,
} from 'react-icons/md';
interface MenuComponentProps {
  items?: MenuProps['items']; // Allows Ant Design's exact item structure including nulls
  title?: string;
  menuKey: string;
  isMainMenu: boolean;
  onClick?: (sub_data: any, key: string, label: string) => void;
}

const MenuComponent: React.FC<MenuComponentProps> = ({
  items,
  title,
  menuKey,
  isMainMenu = true,
  onClick,
}) => {
  const [isSeeAll, setIsSeeAll] = useState(false);
  const overSizeItem = () => {
    setIsSeeAll(!isSeeAll);
  };
  useEffect(() => {
    console.log('The children: ', items);
  }, [items]);

  return (
    <nav
      className={`menu-items-container b-bottom-border ${isSeeAll ? 'animation_list' : ''}`}
      key={menuKey}
    >
      {!isMainMenu && (
        <Flex
          className="menu-sidebar-return b-bottom-border"
          align="center"
          gap={6}
          onClick={onClick}
        >
          <FaArrowLeft />
          main menu
        </Flex>
      )}
      <div className="menu-sidebar-title" style={{ whiteSpace: 'nowrap' }}>
        {title}
      </div>
      <ul className="menu-sidebar-content">
        {items?.map((ele, index) => (
          <li
            className={`menu-sidebar-items menu-sidebar-item${index} m_p25`}
            onClick={() => {
              // if(ele?.key == 'admin'){

              // }
              if (isMainMenu && !ele?.route) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onClick?.(ele, (ele as any)?.key, (ele as any)?.label);
              }
            }}
            key={`menu-sidebar-item${index}`}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data-key={(ele as any)?.key}
            style={{
              marginBottom:
                isMainMenu && index === 3 && (items?.length ?? 0) > 5 ? 4 : 0,
            }}
          >
            <Flex className="c_space_between sidebar-items-content​​​​">
              <Link
                to={`${ele?.route}`}
                className={`sidebar-items-link ${ele?.route ? 'sidebar-items-route' : ''}`}
              >
                {ele?.label}
              </Link>
              {ele?.children && (
                <RiArrowRightSLine className="right-arrow-sidebar" />
              )}
            </Flex>
            {isMainMenu && index === 3 && (items?.length ?? 0) > 5 && (
              <div
                style={{
                  width: '80%',
                  borderBottom: '1px solid #d5dbdb',
                  position: 'absolute',
                  bottom: -2,
                }}
              />
            )}
          </li>
        ))}
        {isMainMenu && (items?.length ?? 0) > 5 && (
          <li
            className="menu-sidebar-items menu-sidebar-show-list m_p25"
            style={{
              backgroundColor: isSeeAll ? 'transparent' : '#eaeded',
              position: !isSeeAll ? 'absolute' : 'static',
              bottom: !isSeeAll ? 0 : '',
            }}
          >
            <Flex
              className="sidebar-items-content"
              gap={6}
              align="center"
              onClick={overSizeItem}
            >
              {!isSeeAll ? 'See all' : 'See less'}
              {!isSeeAll ? (
                <MdOutlineKeyboardArrowDown />
              ) : (
                <MdOutlineKeyboardArrowUp />
              )}
            </Flex>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default MenuComponent;
