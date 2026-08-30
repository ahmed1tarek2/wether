import React from "react";
import { Outlet } from "react-router-dom";
import Navebar from "../components/Navebar";
import { Box } from "@chakra-ui/react";

function Layout() {
  return (
    <Box bgColor="hsl(243, 70%, 7%)" minH="100vh">
      <Navebar />
      <Outlet />
    </Box>
  );
}

export default Layout;
