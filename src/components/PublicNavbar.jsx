// src/components/PublicNavbar.jsx
import React from "react";
import {
  Box,
  Flex,
  Button,
  HStack,
  IconButton,
  useDisclosure,
  Stack,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerBody,
  Text,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { HamburgerIcon } from "@chakra-ui/icons";

export default function PublicNavbar() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      {/* NAVBAR */}
      <Box
        w="100%"
        bgGradient="linear(to-r, blue.700, blue.900)"
        py={4}
        px={6}
        color="white"
        shadow="md"
        position="sticky"
        top="0"
        zIndex="1000"
      >
        <Flex
          maxW="1200px"
          mx="auto"
          align="center"
          justify="space-between"
        >
          {/* LOGO */}
          <Text fontWeight="bold" fontSize="xl" letterSpacing="wide">
            Bostadsplattformen
          </Text>

          {/* Desktop Menu */}
          <HStack
            spacing={6}
            display={{ base: "none", md: "flex" }}
            fontWeight="medium"
          >
            <Button
              as={Link}
              to="/"
              variant="ghost"
              color="white"
              _hover={{ bg: "whiteAlpha.300" }}
            >
              Hem
            </Button>

            <Button
              as={Link}
              to="/login"
              variant="outline"
              borderColor="whiteAlpha.700"
              color="white"
              _hover={{ bg: "whiteAlpha.200" }}
            >
              Logga in
            </Button>

            <Button
              as={Link}
              to="/register"
              bg="white"
              color="blue.700"
              _hover={{ bg: "blue.100" }}
            >
              Registrera dig
            </Button>
          </HStack>

          {/* Mobile Menu Button */}
          <IconButton
            aria-label="Menu"
            icon={<HamburgerIcon />}
            display={{ base: "flex", md: "none" }}
            onClick={onOpen}
            bg="whiteAlpha.300"
            _hover={{ bg: "whiteAlpha.400" }}
          />
        </Flex>
      </Box>

      {/* MOBILE DRAWER */}
      <Drawer placement="right" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent bg="blue.900" color="white">
          <DrawerCloseButton mt={2} />

          <DrawerBody>
            <Stack spacing={6} mt={10}>
              <Button
                as={Link}
                to="/"
                variant="ghost"
                color="white"
                _hover={{ bg: "whiteAlpha.300" }}
                onClick={onClose}
              >
                Hem
              </Button>

              <Button
                as={Link}
                to="/login"
                variant="outline"
                borderColor="whiteAlpha.700"
                color="white"
                _hover={{ bg: "whiteAlpha.200" }}
                onClick={onClose}
              >
                Logga in
              </Button>

              <Button
                as={Link}
                to="/register"
                bg="white"
                color="blue.700"
                _hover={{ bg: "blue.100" }}
                onClick={onClose}
              >
                Registrera dig
              </Button>
            </Stack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}
