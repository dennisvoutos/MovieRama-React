import React, { useState } from "react";
import { Layout, Drawer, Menu, Button, Typography, Image } from "antd";
import {
  MenuOutlined,
  VideoCameraOutlined,
  PlaySquareOutlined,
  FireOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { APP_CONFIG, MENU_ITEMS } from "./constants";
import SearchBar from "./components/SearchBar";
import ContentContainer from "./components/ContentContainer";
import MovieModal from "./components/movieModal";
import {
  useSearch,
  useModal,
  useUserPreferences,
  useRecentlyViewed,
} from "./hooks";
import styles from "./App.module.css";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const [drawerVisible, setDrawerVisible] = useState(false);

  // Use custom hooks for state management
  const [userPreferences, setUserPreferences] = useUserPreferences();
  const { searchResults, clearSearch, isSearchActive } = useSearch();
  const { modalState, openModal, closeModal } = useModal();
  const { addRecentItem } = useRecentlyViewed();

  const selectedMenu = userPreferences.selectedCategory || "movies";

  const showDrawer = () => {
    setDrawerVisible(true);
  };

  const onDrawerClose = () => {
    setDrawerVisible(false);
  };

  const handleMenuClick = (e) => {
    const newCategory = e.key;
    setUserPreferences((prev) => ({
      ...prev,
      selectedCategory: newCategory,
    }));
    setDrawerVisible(false);

    // Clear search when switching categories
    if (isSearchActive) {
      clearSearch();
    }
  };

  const handleSearchSelect = (item) => {
    openModal(item);
    addRecentItem(item);
  };

  const handleItemClick = (item) => {
    openModal(item);
    addRecentItem(item);
  };

  const getMenuIcon = (iconName) => {
    const icons = {
      VideoCameraOutlined: <VideoCameraOutlined />,
      PlaySquareOutlined: <PlaySquareOutlined />,
      FireOutlined: <FireOutlined />,
      TrophyOutlined: <TrophyOutlined />,
    };
    return icons[iconName];
  };

  return (
    <Layout className={styles.layout}>
      <Header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.leftSection}>
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={showDrawer}
              className={styles.menuButton}
            />
            <div className={styles.headerLogoContainer}>
              <Image
                src="logo.png"
                alt={APP_CONFIG.appName}
                className={styles.headerLogo}
                preview={false}
                width={60}
                height={60}
              />
            </div>
          </div>

          <div className={styles.searchContainer}>
            <SearchBar
              onSelectResult={handleSearchSelect}
              placeholder="Search movies, TV shows..."
            />
          </div>
        </div>
      </Header>

      <Content className={styles.content}>
        <div className={styles.mainContent}>
          <div className={styles.contentHeader}>
            <div className={styles.logoContainer}>
              <Title level={3} className={styles.title}>
                {APP_CONFIG.title}
              </Title>
            </div>
          </div>

          <div className={styles.cardsContainer}>
            <ContentContainer
              category={selectedMenu}
              onItemClick={handleItemClick}
              searchResults={searchResults}
              isSearchActive={isSearchActive}
            />
          </div>
        </div>
      </Content>

      <Drawer
        title={APP_CONFIG.appName}
        placement="left"
        onClose={onDrawerClose}
        open={drawerVisible}
        className={styles.drawer}
      >
        <Menu
          mode="vertical"
          selectedKeys={[selectedMenu]}
          onClick={handleMenuClick}
          className={styles.drawerMenu}
        >
          {MENU_ITEMS.map((item) => (
            <Menu.Item key={item.key} icon={getMenuIcon(item.icon)}>
              {item.label}
            </Menu.Item>
          ))}
        </Menu>
      </Drawer>

      <MovieModal
        visible={modalState.visible}
        onClose={closeModal}
        item={modalState.item}
        onItemClick={handleItemClick}
      />
    </Layout>
  );
}

export default App;
