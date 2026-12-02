import React, {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { Drawer, Flex } from 'antd';
import { useLocation } from 'react-router-dom';
import MenuComponent from '@/components/sidebar/menuComponent/MenuComponent';
import { itemsUser, itemsAdmin, getItem } from '@/Data/sideBarData/SideBarData';
import './SideBarStyle.css';
import { request } from '@/Utils/request';
import {
  getMainCategories,
  type CategoryWithSubcategories,
} from './SideBarSupportive';
const siderStyle: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  bottom: 0,
  insetInlineStart: 0,
  zIndex: 10,
  overflowX: 'hidden',
  overflowY: 'auto',
  width: 'auto',
  backgroundColor: '#fff',
};
interface SideBar {
  open?: boolean;
  setOpen?: Dispatch<SetStateAction<boolean>>;
}
const SideBar: React.FC<SideBar> = ({ open, setOpen }) => {
  const { pathname } = useLocation();
  const [isMainMenu, setIsMainMenu] = React.useState(true);
  const [state, setState] = React.useState({
    curr_menu_label: '',
    curr_menu_key: '',
    curr_menu_item: [],
  });
  const isAdminDashboard = pathname.startsWith('/admin');
  // const interfaceMenu =
  const [interfaceMenu, setInterfaceMenu] = useState(
    isAdminDashboard ? itemsAdmin : itemsUser,
  );
  const dashboardTitle = isAdminDashboard
    ? 'Admin Dashboard'
    : 'User Dashboard';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleShowSubListItem = (sub_item: any, key: string, label: any) => {
    setIsMainMenu(false);
    console.log('Sub Item : ', sub_item);
    setState((prev) => ({
      ...prev,
      curr_menu_label: label,
      curr_menu_key: key,
      curr_menu_item: sub_item?.children,
    }));
  };
  const handleCloseSubListItem = () => {
    setIsMainMenu(true);
  };
  const onClose = () => {
    setOpen?.(false);
  };

  /**Loading Data into admin Dashboard */
  // const [categories, setCategories] = useState<CategoryWithSubcategories[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function fetchCategories() {
      const res = await getMainCategories();
      if (cancelled || !res?.data) return;
      const testData = itemsAdmin[2];
      res?.data.map((ele) => {
        testData.children.push(getItem(ele.categoryName, ele.slug));
      });
      // console.log();
      setInterfaceMenu(testData);
    }
    if (dashboardTitle == 'Admin Dashboard') {
      fetchCategories();
    } else {
      return;
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    // <div className="sidebar-container">
    <Drawer
      title={dashboardTitle}
      closable={{ 'aria-label': 'Close Button' }}
      placement="left"
      onClose={onClose}
      open={open}
      style={siderStyle}
      styles={{
        header: {
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          height: '50px',
          minHeight: '50px',
          width: '100%',
          backgroundColor: '#232f3e',
          color: '#fff',
          marginBottom: 4,
        },
        body: {
          padding: 0,
        },
      }}
    >
      {isMainMenu ? (
        <Flex
          key={isAdminDashboard ? 'admin-menu' : 'user-menu'}
          className="menu-list dashboard-menu-transition"
          vertical
        >
          {interfaceMenu?.map((ele, index) => (
            <MenuComponent
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              items={(ele as any)?.children}
              key={`menu-list${index}`}
              menuKey={`menu-list${index}`}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              title={(ele as any)?.label}
              onClick={handleShowSubListItem}
              isMainMenu={true}
            />
          ))}
        </Flex>
      ) : (
        <Flex className="sub-menu-list submenu-slide-in" vertical>
          <MenuComponent
            items={state?.curr_menu_item}
            title={state?.curr_menu_label}
            menuKey={state?.curr_menu_key}
            onClick={() => handleCloseSubListItem()}
            isMainMenu={false}
          />
        </Flex>
      )}
    </Drawer>
    // </div>
  );
};

export default SideBar;
