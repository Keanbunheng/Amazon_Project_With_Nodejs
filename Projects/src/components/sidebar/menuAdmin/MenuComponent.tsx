import React, { useEffect, useMemo, useState } from 'react';
import type { MenuProps } from 'antd';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa6';
import { RiArrowRightSLine } from 'react-icons/ri';
import {
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp,
} from 'react-icons/md';

type AntMenuItem = NonNullable<MenuProps['items']>[number];

type SidebarMenuItem = {
  key?: React.Key;
  label?: React.ReactNode;
  route?: string;
  children?: SidebarMenuItem[];
};

interface MenuComponentProps {
  items?: MenuProps['items'];
  title?: string;
  menuKey: string;
  isMainMenu: boolean;
  onClick?: (subData: SidebarMenuItem, key: string, label: string) => void;
}

interface MenuLevel {
  title?: string;
  items: SidebarMenuItem[];
}

const isMenuItem = (item: AntMenuItem): item is AntMenuItem & SidebarMenuItem =>
  Boolean(item && typeof item === 'object' && 'key' in item);

const normalizeItems = (items?: MenuProps['items']): SidebarMenuItem[] =>
  (items ?? []).filter(isMenuItem) as SidebarMenuItem[];

const MenuComponent: React.FC<MenuComponentProps> = ({
  items,
  title,
  menuKey,
  isMainMenu,
  onClick,
}) => {
  const rootItems = useMemo(() => normalizeItems(items), [items]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [nestedLevels, setNestedLevels] = useState<MenuLevel[]>([]);

  useEffect(() => {
    setIsExpanded(false);
    setNestedLevels([]);
  }, [menuKey, isMainMenu]);

  const currentLevel = nestedLevels[nestedLevels.length - 1];
  const currentItems = currentLevel?.items ?? rootItems;
  const currentTitle = currentLevel?.title ?? title;
  const hasParentLevel = nestedLevels.length > 0;
  const shouldPaginate = isMainMenu && currentItems.length > 5;
  const visibleItems =
    shouldPaginate && !isExpanded ? currentItems.slice(0, 5) : currentItems;
  const hasMoreItems = shouldPaginate;

  const openNestedLevel = (item: SidebarMenuItem) => {
    if (!item.children?.length) return;

    setNestedLevels((previous) => [
      ...previous,
      {
        title: String(item.label ?? ''),
        items: item.children ?? [],
      },
    ]);
    setIsExpanded(false);
  };

  const goBack = () => {
    if (hasParentLevel) {
      setNestedLevels((previous) => previous.slice(0, -1));
      setIsExpanded(false);
      return;
    }

    onClick?.({ children: currentItems }, '', '');
  };

  return (
    <nav
      key={`${menuKey}-${nestedLevels.length}`}
      aria-label={currentTitle}
      className={`relative mb-0.5 h-auto min-w-[260px] max-w-[340px] border-b border-[#d5dbdb] bg-white text-xs text-[#111] transition-[max-height,opacity] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] last:border-b-0 ${
        hasMoreItems && !isExpanded
          ? 'max-h-[234px] overflow-hidden'
          : 'max-h-none overflow-visible'
      } ${
        !isMainMenu || hasParentLevel
          ? 'animate-[slideInFromRight_0.35s_ease-in-out_forwards] motion-reduce:animate-none'
          : ''
      }`}
    >
      {(!isMainMenu || hasParentLevel) && (
        <button
          type="button"
          onClick={goBack}
          className="flex min-h-[42px] w-full items-center gap-1.5 border-b border-[#d5dbdb] pl-9 pr-5 py-2 text-left text-sm font-semibold uppercase leading-4 text-[#111] transition-colors hover:bg-[#eaeded] min-[1440px]:pl-[22px] min-[1440px]:text-xs"
        >
          <FaArrowLeft className="text-[#6e6e6e]" />
          main menu
        </button>
      )}

      {currentTitle && (
        <div className="whitespace-nowrap pb-2 pl-9 pr-5 pt-[13px] text-base font-bold leading-6 text-[#111] min-[1440px]:pb-2 min-[1440px]:pl-[22px] min-[1440px]:text-sm">
          {currentTitle}
        </div>
      )}

      <ul className="relative m-0 list-none p-0">
        {visibleItems.map((item, index) => {
          const hasChildren = Boolean(item.children?.length);
          const route = item.route || '#';

          return (
            <li
              key={String(item.key ?? `${menuKey}-${index}`)}
              className="group relative min-h-[38px] text-xs text-[#111] transition-colors hover:bg-[#eaeded] min-[1440px]:pl-[22px]"
              style={{ color: '#111' }}
            >
              <Link
                to={route}
                onClick={(event) => {
                  if (!hasChildren) return;

                  event.preventDefault();
                  if (isMainMenu && !hasParentLevel) {
                    onClick?.(
                      item,
                      String(item.key ?? ''),
                      String(item.label ?? ''),
                    );
                  } else {
                    openNestedLevel(item);
                  }
                }}
                className={`flex min-h-[38px] w-full items-center justify-between gap-3 pr-[15px] leading-4 no-underline ${
                  item.route ? 'py-2.5' : 'py-2'
                }`}
                style={{ color: '#111' }}
              >
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {hasChildren && (
                  <RiArrowRightSLine className="shrink-0 text-[small] italic text-[#6e6e6e] transition-all" />
                )}
              </Link>
            </li>
          );
        })}

        {hasMoreItems && (
          <li
            className={`menu-sidebar-show-list w-full px-0 ${
              isExpanded
                ? 'static bg-transparent'
                : 'absolute bottom-0 left-0 bg-[#eaeded]'
            }`}
          >
            <button
              type="button"
              onClick={() => setIsExpanded((previous) => !previous)}
              className="flex min-h-[38px] w-full items-center justify-center gap-1 px-4 text-xs text-[#111] transition-colors hover:bg-[#eaeded]"
            >
              {isExpanded ? 'See less' : 'See all'}
              {isExpanded ? (
                <MdOutlineKeyboardArrowUp />
              ) : (
                <MdOutlineKeyboardArrowDown />
              )}
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default MenuComponent;
