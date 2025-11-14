// src/pages/protected/Matches.jsx
import { useEffect, useState } from "react";
import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import * as matchingApi from "../../api/matchingApi";

export default function Matches() {
  const [matches, setMatches] = useState([]);

  const fetchMatches = async () => {
    // Example: fetch all listings and find matches for each
    const listings = await matchingApi.getAllListings(); // or broker-specific
    let allMatches = [];

    for (const listing of listings) {
      const matchedProfiles = await matchingApi.findMatchesForListing(listing.id);
      matchedProfiles.forEach(profile => {
        allMatches.push({ listing, profile });
      });
    }
    setMatches(allMatches);
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  return (
    <Box>
      <Heading mb={4}>Matches</Heading>
      <VStack spacing={3} align="start">
        {matches.map((m, i) => (
          <Box key={i} p={3} borderWidth={1} borderRadius="md" w="100%">
            <Text fontWeight="bold">Listing: {m.listing.title}</Text>
            <Text>Profile: {m.profile.title}</Text>
            <Text>Description: {m.profile.description}</Text>
            {/* TODO: add percentage if backend provides */}
          </Box>
        ))}
      </VStack>
    </Box>
  );
}
