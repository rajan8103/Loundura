import { Outlet } from "react-router-dom";
import { AppShell } from "@mantine/core";

import Navbar from "./Navbar";
import Footer from "./Footer";

const MainLayout = () => {
  return (
    <AppShell
      header={{ height: 80 }}
      padding={0}
    >
      <AppShell.Header>
        <Navbar />
      </AppShell.Header>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>

      <Footer />
    </AppShell>
  );
};

export default MainLayout;