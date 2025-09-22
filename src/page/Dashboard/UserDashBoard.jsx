import styled from "styled-components";
import React, { useState } from "react";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";
import { Outlet, useNavigate } from "react-router-dom";
const { Header, Sider, Content } = Layout;
import { MdMovieCreation } from "react-icons/md";
import { CgProfile } from "react-icons/cg";

const UserDashBoard = () => {
  const nav = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <UserDashboardStyle>
      <Layout className="Layout_Holder">
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <div className="demo-logo-vertical" />
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={[
              {
                key: "1",
                icon: <MdMovieCreation />,
                label: "All Movies",
                onClick: () => nav(""),
              },
              {
                key: "2",
                icon: <CgProfile />,
                label: "Profile",
                onClick: () => nav("profile"),
              },
              {
                key: "3",
                icon: <UploadOutlined />,
                label: "nav 3",
              },
            ]}
          />
        </Sider>
        <Layout>
          <Header style={{ padding: 0, background: colorBgContainer }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: "16px",
                width: 64,
                height: 64,
              }}
            />
          </Header>
          <Content
            className="content_holder"
            style={{
              margin: "24px 16px",
              padding: 24,
              // minHeight: 280,
              background: "#001529",
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </UserDashboardStyle>
  );
};

export default UserDashBoard;

const UserDashboardStyle = styled.div`
  width: 100%;
  height: 100vh;

  .Layout_Holder {
    width: 100%;
    height: 100%;
  }

  .content_holder {
    height: max-content;
    overflow-y: auto;
  }
`;
