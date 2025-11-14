import { Box, Flex, Button, Spacer, HStack, Spinner } from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedNavbar() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Show spinner while loading auth
  if (loading) {
    return (
      <Box bg="blue.900" p={4} color="white">
        <Flex align="center" justify="center">
          <Spinner color="white" />
        </Flex>
      </Box>
    );
  }

  // Don't render navbar if user is not authenticated
  if (!user) return null;

  return (
    <Box bg="blue.900" p={4} color="white">
      <Flex align="center">
        <HStack spacing={4}>
          {/* Dashboard always visible */}
          <Button
            as={Link}
            to="/dashboard"
            colorScheme="whiteAlpha"
            variant="ghost"
          >
            Dashboard
          </Button>

          {/* USER-specific links */}
          {user?.role === "USER" && (
            <>
              <Button
                as={Link}
                to="/searchprofiles"
                colorScheme="whiteAlpha"
                variant="ghost"
              >
                My Search Profiles
              </Button>
              <Button
                as={Link}
                to="/messages"
                colorScheme="whiteAlpha"
                variant="ghost"
              >
                Messages
              </Button>
              <Button
                as={Link}
                to="/profile"
                colorScheme="whiteAlpha"
                variant="ghost"
              >
                Profile
              </Button>
            </>
          )}

          {/* BROKER-specific links */}
          {user?.role === "BROKER" && (
            <>
              <Button
                as={Link}
                to="/listings"
                colorScheme="whiteAlpha"
                variant="ghost"
              >
                Listings
              </Button>
              <Button
                as={Link}
                to="/matches"
                colorScheme="whiteAlpha"
                variant="ghost"
              >
                Matches
              </Button>
              <Button
                as={Link}
                to="/messages"
                colorScheme="whiteAlpha"
                variant="ghost"
              >
                Messages
              </Button>
              <Button
                as={Link}
                to="/profile"
                colorScheme="whiteAlpha"
                variant="ghost"
              >
                Profile
              </Button>
            </>
          )}
        </HStack>

        <Spacer />

        {/* Logout button */}
        <Button onClick={handleLogout} colorScheme="red" variant="outline">
          Logout
        </Button>
      </Flex>
    </Box>
  );
}
