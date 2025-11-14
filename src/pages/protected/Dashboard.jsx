import { Box, Heading, Text, VStack, Button } from "@chakra-ui/react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <Box textAlign="center" py={20}>
      <Heading>Welcome, {user?.email}</Heading>
      <Text mt={2}>You are logged in as: {user?.role}</Text>

      <VStack mt={6} spacing={4}>
        {user?.role === "broker" && (
          <Button as={Link} to="/listings" colorScheme="teal" width="200px">
            Manage Listings
          </Button>
        )}

        {user?.role === "user" && (
          <Button as={Link} to="/searchprofiles" colorScheme="blue" width="200px">
            My Search Profiles
          </Button>
        )}

        <Button colorScheme="red" onClick={logout} width="200px">
          Logout
        </Button>
      </VStack>
    </Box>
  );
}
