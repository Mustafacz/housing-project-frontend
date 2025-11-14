import React from "react";
import { Box, Flex, Button, HStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function PublicNavbar() {
  return (
    <Box bg="blue.900" p={4} color="white">
      <Flex align="center" justify="space-between" maxW="1200px" mx="auto">
        <Box fontWeight="bold">Bostadsplattform</Box>
        <HStack spacing={4}>
          <Button as={Link} to="/" colorScheme="white" variant="ghost" _hover={{ bg: "whiteAlpha.300" }}>
            Hem
          </Button>
          <Button as={Link} to="/login" colorScheme="white" variant="ghost" _hover={{ bg: "whiteAlpha.300" }}>
            Logga in
          </Button>
          <Button as={Link} to="/register" colorScheme="white" variant="ghost" _hover={{ bg: "whiteAlpha.300" }}>
            Registrera dig
          </Button>
        </HStack>
      </Flex>
    </Box>
  );
}
