import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Button, Layout, Spin } from "antd";
import "./MainLayoutStyle.css";
import Navbar from "@/components/header/HeaderComponent";
// import FooterComponent from "@/components/footer/FooterComponent";
import Footer from "@/components/footer/Footer";
import SideBar from "@/components/sidebar/SideBar";
import { useHomeStore } from "@/store/generalStore";
const { Header, Content } = Layout;

function MainLayoutPage() {
  const [open, setOpen] = useState(false);
  const layoutStyle: React.CSSProperties = {
    position: "relative",
    height: "auto",
    backgroundColor: "#fff",
  };
  const loading = useHomeStore((state) => state.loading);

  return (
    <Spin spinning={loading}>
      <Layout style={layoutStyle}>
        <SideBar open={open} setOpen={setOpen} />
        <Layout style={{ height: "auto" }}>
          <Header
            className="bg-[#131921] flex align-center"
            style={{
              minHeight: 100,
              maxHeight: 160,
              textAlign: "end",
              padding: 0,
              position: "sticky",
              top: 0,
              zIndex: 100,
            }}
          >
            <Navbar onClick={() => setOpen(!open)} />
          </Header>

          <Content
            style={{
              margin: "24px 16px 0",
              backgroundColor: "#fff",
              height: "auto",
              maxHeight: "120vh",
              overflow: "scroll",
            }}
          >
            <div
              style={{
                borderRadius: 20,
              }}
            >
              <Outlet />
            </div>
          </Content>
          <Footer />
        </Layout>
      </Layout>
    </Spin>
  );
}

export default MainLayoutPage;
