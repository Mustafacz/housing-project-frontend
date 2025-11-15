// src/layouts/SidebarLayout.jsx
import React from "react";
import {
  Avatar,
  Box,
  Flex,
  Icon,
  Text,
  Drawer,
  DrawerContent,
  DrawerOverlay,
  IconButton,
  Button,
  useDisclosure,
  useColorModeValue
} from "@chakra-ui/react";

import { FiMenu } from "react-icons/fi";
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { BsFolder2 } from "react-icons/bs";
import { FiMail, FiList, FiSearch } from "react-icons/fi";

import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SidebarLayout() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const navigate = useNavigate();
  const { user, logout } = useAuth(); // added logout

  return (
    <Box as="section" bg={useColorModeValue("gray.50", "gray.700")} minH="100vh">
      {/* Sidebar for desktop */}
      <SidebarContent display={{ base: "none", md: "block" }} />

      {/* Sidebar drawer for mobile */}
      <Drawer isOpen={isOpen} onClose={onClose} placement="left">
        <DrawerOverlay />
        <DrawerContent>
          <SidebarContent onNavigate={onClose} />
        </DrawerContent>
      </Drawer>

      {/* MAIN CONTENT */}
      <Box ml={{ base: 0, md: 60 }} transition=".3s ease">
        {/* TOP NAVBAR */}
        <Flex
          as="header"
          align="center"
          justifyContent="space-between"
          w="full"
          px="6"
          h="16"
          borderBottomWidth="1px"
          bg={useColorModeValue("white", "gray.800")}
          boxShadow="sm"
        >
          {/* Mobile menu button */}
          <IconButton
            aria-label="Menu"
            display={{ base: "inline-flex", md: "none" }}
            onClick={onOpen}
            icon={<FiMenu />}
            size="md"
          />

          {/* Logo text */}
          <Text
            fontSize="xl"
            fontWeight="bold"
            cursor="pointer"
            onClick={() => navigate("/dashboard")}
          >
            Bostadsplattformen
          </Text>

          {/* Avatar + Logout */}
          <Flex align="center" gap={4}>
            <Avatar
              size="sm"
              name={user?.firstName || "User"}
              cursor="pointer"
              onClick={() => navigate("/profile")}
            />
            <Button
              colorScheme="red"
              variant="outline" 
              size="sm"
              onClick={() => {
                logout(); // call logout from AuthContext
                navigate("/login"); // redirect to login page
              }}
            >
              Logout
            </Button>
          </Flex>
        </Flex>

        {/* PAGE CONTENT */}
        <Box as="main" p={8}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

/* SIDEBAR */
const SidebarContent = ({ onNavigate, ...props }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <Box
      pos="fixed"
      top="0"
      left="0"
      h="full"
      pb="10"
      w="60"
      overflowY="auto"
      bg={useColorModeValue("blue.900", "white")}
      borderRightWidth="1px"
      {...props}
    >
      {/* Logo */}
      <Flex px="4" py="5" align="center">
        <Text fontSize="2xl" ml="2" fontWeight="semibold">
          Meny
        </Text>
      </Flex>

      {/* NAVIGATION ITEMS */}
      <Flex direction="column" as="nav" fontSize="md" color="white">
        <NavItem icon={AiOutlineHome} to="/dashboard" onNavigate={onNavigate}>
          Dashboard
        </NavItem>
        <NavItem icon={AiOutlineUser} to="/profile" onNavigate={onNavigate}>
          Profil
        </NavItem>
        <NavItem icon={FiMail} to="/messages" onNavigate={onNavigate}>
          Meddelanden
        </NavItem>
        {user?.role === "USER" && (
          <NavItem icon={FiSearch} to="/searchprofiles" onNavigate={onNavigate}>
            Sökprofiler
          </NavItem>
        )}
        {user?.role === "BROKER" && (
          <>
            <NavItem icon={FiList} to="/listings" onNavigate={onNavigate}>
              Mina annonser
            </NavItem>
            <NavItem icon={BsFolder2} to="/matches" onNavigate={onNavigate}>
              Matcher
            </NavItem>
          </>
        )}
      </Flex>
    </Box>
  );
};

/* NAV ITEM */
const NavItem = ({ icon, children, to, onNavigate }) => {
  const navigate = useNavigate();

  return (
    <Flex
      align="center"
      px="4"
      py="3"
      cursor="pointer"
      transition=".15s ease"
      _hover={{ bg: "gray.100", color: "gray.900" }}
      onClick={() => {
        navigate(to);
        if (onNavigate) onNavigate();
      }}
    >
      {icon && <Icon as={icon} boxSize="5" mr="3" />}
      {children}
    </Flex>
  );
};
