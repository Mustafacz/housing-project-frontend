// src/layouts/ProtectedLayout.jsx
import { Outlet } from "react-router-dom";
import Navbar from "../components/ProtectedNavbar";
import { Box } from "@chakra-ui/react";

export default function ProtectedLayout() {
  return (
    <>
      <Navbar />
      <Box p={6}>
        <Outlet />
      </Box>
    </>
  );
}
