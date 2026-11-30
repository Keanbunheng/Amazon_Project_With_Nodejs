import React, { type Dispatch, type SetStateAction } from "react";
import { Drawer, Flex } from "antd";
import MenuComponent from "@/components/sidebar/menuComponent/MenuComponent";
import { items } from "@/Data/sideBarData/SideBarData";
import "./SideBarStyle.css";
const siderStyle: React.CSSProperties = {
  position: "absolute",
  top: 0,
  bottom: 0,
  insetInlineStart: 0,
  zIndex: 10,
  overflowX: "hidden",
  overflowY: "auto",
  width: "auto",
  backgroundColor: "#fff",
};
interface SideBar {
  open?: boolean;
  setOpen?: Dispatch<SetStateAction<boolean>>;
}
const SideBar: React.FC<SideBar> = ({ open, setOpen }) => {
  const [isMainMenu, setIsMainMenu] = React.useState(true);
  const [state, setState] = React.useState({
    interfaceMenu: [...items],
    curr_menu_label: "",
    curr_menu_key: "",
    curr_menu_item: [],
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleShowSubListItem = (sub_item: any, key: string, label: any) => {
    setIsMainMenu(false);
    console.log("Sub Item : ", sub_item);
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
    setOpen(false);
  };
  return (
    // <div className="sidebar-container">
    <Drawer
      title="Test"
      closable={{ "aria-label": "Close Button" }}
      placement="left"
      onClose={onClose}
      open={open}
      style={siderStyle}
      styles={{
        header: {
          position: "relative",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          height: "50px",
          minHeight: "50px",
          width: "100%",
          backgroundColor: "#232f3e",
          color: "#fff",
          marginBottom: 4,
        },
        body: {
          padding: 0,
        },
      }}
    >
      {isMainMenu ? (
        <Flex className="menu-list menu-slide-in" vertical>
          {state?.interfaceMenu.map((ele, index) => (
            <MenuComponent
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              items={(ele as any)?.children}
              key={`menu-list${index}`}
              menuKey={`menu-list${index}`}
              route={ele?.route}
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
