import React from "react";
import { Box, Heading, Text, Button, Stack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

export default function CTASection() {
  return (
    <Box bg="blue.900" color="white" py={12}>
      <Stack maxW="900px" mx="auto" px={4} align="center" spacing={4}>
        <Heading>Redo att börja leta efter drömhemmet?</Heading>
        <Text textAlign="center" maxW="700px">Skapa ett konto och börja skapa din sökprofil — mäklare hittar dig när de har en match.</Text>
        <Stack direction="row">
          <Button as={RouterLink} to="/register" colorScheme="yellow">Skapa konto</Button>
          <Button as={RouterLink} to="/login" variant="outline" colorScheme="whiteAlpha">Logga in</Button>
        </Stack>
      </Stack>
    </Box>
  );
}
