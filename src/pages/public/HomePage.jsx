/* import React from "react";
import PublicNavbar from "../../components/PublicNavbar";
import HeroSection from "../../components/HeroSection";
import FeaturesSection from "../../components/FeatureSection";
import HowItWorks from "../../components/HowItWorks";
import CTASection from "../../components/CTASection";
import Footer from "../../components/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <CTASection />
      <Footer />
    </>
  );
}*/ 

// DELETE EVERYTHING IN THIS FILE
// AND PASTE THE FULL HOMEPAGE CODE I GAVE YOU

// src/pages/public/HomePage.jsx
import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  SimpleGrid,
  Flex,
  Icon,
  Stack,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

// Chakra icons
import { SearchIcon, StarIcon, TriangleUpIcon } from "@chakra-ui/icons";

import PublicNavbar from "../../components/PublicNavbar";
import Footer from "../../components/Footer";

export default function HomePage() {
  const primary = useColorModeValue("blue.600", "blue.300");
  const bgPrimary = useColorModeValue("blue.600", "blue.700");

  return (
    <>

      {/* HERO SECTION */}
      <Box
        bg="blue.900"
        color="white"
        py={{ base: 16, md: 28 }}
        textAlign="center"
      >
        <Container maxW="4xl">
          <Heading fontSize={{ base: "3xl", md: "5xl" }} fontWeight="bold" mb={4}>
            Hitta ditt drömhem i Stockholm
          </Heading>
          <Text fontSize="lg" opacity={0.9} mb={8}>
            Bostadsplattformen matchar bostadssökare med mäklare och relevanta objekt — snabbare än någonsin.
          </Text>

          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={4}
            justify="center"
          >
            <Button
              as={Link}
              to="/register"
              size="lg"
              bg="white"
              color="blue.900"
              _hover={{ bg: "gray.200" }}
            >
              Börja nu
            </Button>

            <Button
              as={Link}
              to="/login"
              size="lg"
              variant="outline"
              borderColor="white"
              color="white"
              _hover={{ bg: "whiteAlpha.300" }}
            >
              Logga in
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* FEATURES SECTION */}
      <Box py={20}>
        <Container maxW="5xl">
          <Heading textAlign="center" fontSize="3xl" mb={12}>
            Varför välja vår plattform?
          </Heading>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            {/* Feature 1 */}
            <Box textAlign="center">
              <Flex
                w={16}
                h={16}
                bg={`${primary}15`}
                borderRadius="full"
                align="center"
                justify="center"
                mx="auto"
                mb={4}
              >
                <Icon as={TriangleUpIcon} boxSize={8} color={primary} />
              </Flex>
              <Heading fontSize="xl" mb={2}>
                Smart Matchning
              </Heading>
              <Text color="gray.600">
                Algoritmer matchar bostäder med detaljerade profilinställningar.
              </Text>
            </Box>

            {/* Feature 2 */}
            <Box textAlign="center">
              <Flex
                w={16}
                h={16}
                bg={`${primary}15`}
                borderRadius="full"
                align="center"
                justify="center"
                mx="auto"
                mb={4}
              >
                <Icon as={StarIcon} boxSize={8} color={primary} />
              </Flex>
              <Heading fontSize="xl" mb={2}>
                Kvalitativa Kontakter
              </Heading>
              <Text color="gray.600">
                Koppla samman bostadssökare och mäklare — utan onödigt brus.
              </Text>
            </Box>

            {/* Feature 3 */}
            <Box textAlign="center">
              <Flex
                w={16}
                h={16}
                bg={`${primary}15`}
                borderRadius="full"
                align="center"
                justify="center"
                mx="auto"
                mb={4}
              >
                <Icon as={SearchIcon} boxSize={8} color={primary} />
              </Flex>
              <Heading fontSize="xl" mb={2}>
                Stockholms-Fokus
              </Heading>
              <Text color="gray.600">
                Utforska områden som Södermalm, Vasastan och Hammarby Sjöstad.
              </Text>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* CTA SECTION */}
      <Box
        py={20}
        bg={bgPrimary}
        color="white"
        textAlign="center"
        bgGradient="linear(to-br, blue.600, blue.700)"
      >
        <Container maxW="4xl">
          <Heading fontSize="3xl" mb={6}>
            Redo att börja?
          </Heading>
          <Text fontSize="lg" opacity={0.9} maxW="2xl" mx="auto" mb={8}>
            Gå med idag och upplev ett smartare sätt att hitta eller lista bostäder.
          </Text>

          <Stack
            direction={{ base: "column", sm: "row" }}
            spacing={4}
            justify="center"
          >
            <Button
              size="lg"
              bg="white"
              color="blue.700"
              _hover={{ bg: "gray.200" }}
              as={Link}
              to="/dashboard"
            >
              Börja söka
            </Button>

            <Button
              size="lg"
              variant="outline"
              borderColor="white"
              color="white"
              _hover={{ bg: "whiteAlpha.300" }}
              as={Link}
              to="/dashboard"
            >
              Lista en bostad
            </Button>
          </Stack>
        </Container>
      </Box>

      <Footer />
    </>
  );
}
