import { Outlet } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import PublicNavbar from "../components/PublicNavbar";

export default function PublicLayout() {
  return (
    <Box>
      <PublicNavbar />
      <Box p={6}>
        <Outlet />
      </Box>
    </Box>
  );
}
