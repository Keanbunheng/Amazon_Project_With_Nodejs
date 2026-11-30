import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { StyleProvider } from '@ant-design/cssinjs';
import { Layout, Spin } from 'antd';
import './MainLayoutStyle.css';
import Navbar from '@/components/header/HeaderComponent';
import Footer from '@/components/footer/Footer';
import SideBar from '@/components/sidebar/SideBar';
import { useHomeStore } from '@/store/generalStore';

const { Header, Content } = Layout;

function MainLayoutPage() {
  const [open, setOpen] = useState(false);
  const loading = useHomeStore((state) => state.loading);

  return (
    <StyleProvider layer>
      <Spin spinning={loading}>
        <Layout className="relative min-h-screen bg-white">
          <SideBar open={open} setOpen={setOpen} />
          <Layout className="bg-transparent">
            {/* <Header className="sticky top-0 z-[100] flex min-h-[100px] max-h-[160px] items-center bg-[#211315] p-0 text-end"> */}
            <Navbar onClick={() => setOpen(!open)} />
            {/* </Header> */}

            <Content className="mx-4 mt-6 max-h-[120vh] overflow-auto bg-white">
              <div className="rounded-[20px]">
                <Outlet />
              </div>
            </Content>

            <Footer />
          </Layout>
        </Layout>
      </Spin>
    </StyleProvider>
  );
}

export default MainLayoutPage;
