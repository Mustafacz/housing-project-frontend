import React from "react";
import { Box, SimpleGrid, Icon, Text, Heading, Stack } from "@chakra-ui/react";
import { FaBolt, FaShieldAlt, FaUsers } from "react-icons/fa";

const features = [
  { title: "Snabb matchning", desc: "Se snabbt vilka annonser som matchar dina kriterier.", icon: FaBolt },
  { title: "Säker kommunikation", desc: "Skicka meddelanden via plattformen utan att dela privata uppgifter.", icon: FaShieldAlt },
  { title: "Gemenskap & stöd", desc: "Anslut till lokala mäklare och användare.", icon: FaUsers }
];

export default function FeaturesSection() {
  return (
    <Box py={12} bg="white">
      <Stack maxW="1200px" mx="auto" px={4}>
        <Heading textAlign="center" mb={6}>Funktioner</Heading>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          {features.map((f, i) => (
            <Box key={i} p={6} borderWidth="1px" borderRadius="md" bg="gray.50">
              <Stack direction="row" align="center" spacing={4}>
                <Icon as={f.icon} boxSize={8} color="teal.400" />
                <Box>
                  <Heading size="md">{f.title}</Heading>
                  <Text mt={2} color="gray.600">{f.desc}</Text>
                </Box>
              </Stack>
            </Box>
          ))}
        </SimpleGrid>
      </Stack>
    </Box>
  );
}
