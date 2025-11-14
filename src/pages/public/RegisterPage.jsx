import React, { useState } from "react";
import {
  Flex,
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Select,
  Button,
  VStack,
  Text,
  Image,
  useColorModeValue,
} from "@chakra-ui/react";
import API from "../../api/axios"; // Adjust path if needed

export default function RegisterModule() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "user",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      const endpoint =
        formData.role === "broker" ? "/auth/register/broker" : "/auth/register/user";

      const payload = {
        username: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
      };

      const response = await API.post(endpoint, payload);
      setMessage(`✅ Registered ${formData.role}: ${response.data.username || "Success"}`);
    } catch (error) {
      setMessage(`❌ Error: ${error.response?.data?.message || "Registration failed"}`);
    }
  };

  return (
    <Flex
      minH="80vh"
      direction={{ base: "column", md: "row" }}
      bg={useColorModeValue("gray.50", "gray.800")}
    >
      {/* Left Section — Image */}
      <Box flex="1" display={{ base: "none", md: "block" }}>
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Modern Home Interior"
          objectFit="cover"
          w="100%"
          h="100%"
        />
      </Box>

      {/* Right Section — Form */}
      <Flex
        flex="1"
        align="center"
        justify="center"
        px={{ base: 4, md: 16 }}
        py={10}
      >
        <Box w="100%" maxW="400px">
          <Heading mb={6}>Skapa konto</Heading>
          <VStack spacing={4} align="stretch">
            <FormControl id="firstName" isRequired>
              <FormLabel>Förnamn</FormLabel>
              <Input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Förnamn"
              />
            </FormControl>

            <FormControl id="lastName" isRequired>
              <FormLabel>Efternamn</FormLabel>
              <Input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Efternamn"
              />
            </FormControl>

            <FormControl id="email" isRequired>
              <FormLabel>Email</FormLabel>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
              />
            </FormControl>

            <FormControl id="password" isRequired>
              <FormLabel>Lösenord</FormLabel>
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Lösenord"
              />
            </FormControl>

            <FormControl id="role" isRequired>
              <FormLabel>Roll</FormLabel>
              <Select name="role" value={formData.role} onChange={handleChange}>
                <option value="user">User</option>
                <option value="broker">Broker</option>
              </Select>
            </FormControl>

            <Button colorScheme="blue" w="full" onClick={handleSubmit}>
              Skapa konto
            </Button>

            {message && (
              <Text mt={3} color={message.startsWith("✅") ? "green.500" : "red.500"}>
                {message}
              </Text>
            )}
          </VStack>
        </Box>
      </Flex>
    </Flex>
  );
}
