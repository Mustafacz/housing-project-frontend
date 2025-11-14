import { Link, Outlet } from "react-router-dom";
import { Box, Flex, Button, Spacer } from "@chakra-ui/react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { logout, token } = useAuth();

  return (
    <Box minH="100vh">
      <Flex bg="teal.500" p={4} color="white" align="center">
        <Link to="/dashboard"><Button variant="link" color="white">Dashboard</Button></Link>
        <Link to="/profile"><Button variant="link" color="white">Profile</Button></Link>
        <Link to="/searchprofiles"><Button variant="link" color="white">Search Profiles</Button></Link>
        <Link to="/listings"><Button variant="link" color="white">Listings</Button></Link>
        <Link to="/matches"><Button variant="link" color="white">Matches</Button></Link>
        <Link to="/messages"><Button variant="link" color="white">Messages</Button></Link>
        <Link to="/notifications"><Button variant="link" color="white">Notifications</Button></Link>
        <Spacer />
        {token && <Button colorScheme="red" size="sm" onClick={logout}>Logout</Button>}
      </Flex>

      {/* Render nested page */}
      <Box p={6}>
        <Outlet />
      </Box>
    </Box>
  );
}
