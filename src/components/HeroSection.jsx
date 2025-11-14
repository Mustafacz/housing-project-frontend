// src/components/HeroSection.jsx
import { Box, Flex, Heading, Text, Button, Image, Stack } from "@chakra-ui/react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <Flex
      direction={{ base: "column", md: "row" }}
      height="64vh" // minskad från 80vh
      align="center"
      justify="center"
      bg="brand.100"
      px={{ base: 6, md: 16 }}
      py={8} // lite mindre padding
    >
      {/* Left Section */}
      <Box flex="1" textAlign={{ base: "center", md: "left" }}>
        <Heading
          as={motion.h1}
          fontSize={{ base: "3xl", md: "5xl" }}
          fontWeight="bold"
          color="brand.700"
          mb={4}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Hitta ditt framtida hem
        </Heading>

        <Text
          fontSize={{ base: "lg", md: "xl" }}
          color="brand.600"
          mb={6}
          maxW="500px"
          mx={{ base: "auto", md: "0" }}
        >
          Skapa en drömprofil och matchas automatiskt med bostäder som uppfyller
          dina kriterier.
        </Text>

        <Stack direction={{ base: "column", sm: "row" }} spacing={4} justify={{ base: "center", md: "flex-start" }}>
          {/* Kom igång button */}
          <Button
            as={motion.button}
            bg="white"
            color="brand.500"
            size="lg"
            _hover={{ bg: "gray.100" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (window.location.href = "/register")}
          >
            Kom igång
          </Button>

          {/* Login button */}
          <Button
            as={motion.button}
            bg="white"
            color="brand.500"
            size="lg"
            _hover={{ bg: "gray.100" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (window.location.href = "/login")}
          >
            Logga in
          </Button>
        </Stack>
      </Box>

      {/* Right Section — Home Interior Image */}
      <Box flex="1" display={{ base: "none", md: "block" }}>
        <Image
          as={motion.img}
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Modern Home Interior"
          borderRadius="2xl"
          boxShadow="xl"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        />
      </Box>
    </Flex>
  );
}
