import React from "react";
import { Box, Heading, SimpleGrid, Text, Stack } from "@chakra-ui/react";

const steps = [
  { title: "Skapa konto", text: "Registrera dig som användare eller mäklare." },
  { title: "Skapa sökprofil", text: "Som användare beskriver du ditt drömhem." },
  { title: "Mäklare skapar annons", text: "Mäklare lägger upp listningar." },
  { title: "Match & kontakt", text: "Mäklare ser matchande sökprofiler och kontaktar användaren." }
];

export default function HowItWorks() {
  return (
    <Box py={12} maxW="1200px" mx="auto" px={4}>
      <Heading mb={6} textAlign="center">Så här fungerar det</Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        {steps.map((s, i) => (
          <Stack key={i} p={6} borderWidth="1px" borderRadius="md" bg="gray.50">
            <Heading size="md">{`${i + 1}. ${s.title}`}</Heading>
            <Text color="gray.600">{s.text}</Text>
          </Stack>
        ))}
      </SimpleGrid>
    </Box>
  );
}
