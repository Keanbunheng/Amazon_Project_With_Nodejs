import React, {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { Drawer, Flex } from 'antd';
import { useLocation } from 'react-router-dom';
import MenuComponent from '@/components/sidebar/menuAdmin/MenuComponent';
import {
  itemsUser,
  itemsAdmin,
  getItem,
  adminRoute,
} from '@/Data/sideBarData/SideBarData';
import './SideBarStyle.css';
import { getMainCategories } from './SideBarSupportive';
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
  const [adminCategoryItems, setAdminCategoryItems] = useState<
    ReturnType<typeof getItem>[]
  >([]);

  const productManagementMenu = itemsAdmin[2] as any;
  const interfaceMenu = isAdminDashboard
    ? [
        ...itemsAdmin.slice(0, 2),
        {
          ...productManagementMenu,
          children: [
            ...(productManagementMenu.children ?? []),
            ...adminCategoryItems,
          ],
        },
        ...itemsAdmin.slice(3),
      ]
    : itemsUser;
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

    // Always return to the main menu when switching dashboards.
    setIsMainMenu(true);
    setState({
      curr_menu_label: '',
      curr_menu_key: '',
      curr_menu_item: [],
    });

    async function fetchCategories() {
      const categories = await getMainCategories();

      if (cancelled || !categories) return;

      const categoryItems = categories.data.map((category) => {
        const subCategoryItems = (category.children ?? []).map(
          (subCategory) => {
            const products = (subCategory.products ?? []).map((product) => {
              const items = (product.items ?? []).map((item) => {
                return getItem(
                  `C: ${item.attributes?.color} - Package: ${item.attributes?.packSize} - Price: ${item?.price}$`,
                  `${adminRoute}${category.slug}/${subCategory.slug}/${product.id}/${item.id}`,
                );
              });
              return getItem(
                product.name,
                `${adminRoute}${category.slug}/${subCategory.slug}/${product.id}`,
                items,
              );
            });
            return getItem(
              subCategory.categoryName,
              adminRoute + category.slug + '/' + subCategory.slug,
              products,
            );
          },
        );
        return getItem(
          category.categoryName,
          adminRoute + category.slug,
          subCategoryItems,
        );
      });
      setAdminCategoryItems(categoryItems);
    }

    if (isAdminDashboard) {
      fetchCategories();
    } else {
      setAdminCategoryItems([]);
    }

    return () => {
      cancelled = true;
    };
  }, [isAdminDashboard]);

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
