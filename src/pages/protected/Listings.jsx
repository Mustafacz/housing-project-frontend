// src/pages/protected/Listings.jsx
import { useState, useEffect } from "react";
import { Box, Heading, Input, Button, VStack, Text } from "@chakra-ui/react";
import * as listingApi from "../../api/listingApi";
import { useAuth } from "../../context/AuthContext";

export default function Listings() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [newListing, setNewListing] = useState({ title: "", description: "" });

  const fetchListings = async () => {
    const data = await listingApi.getAllListings(); // optional: filter by brokerId
    setListings(data.filter(l => l.brokerId === user.id));
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleCreate = async () => {
    await listingApi.createListing({ ...newListing, brokerId: user.id });
    setNewListing({ title: "", description: "" });
    fetchListings();
  };

  return (
    <Box>
      <Heading mb={4}>My Listings</Heading>

      <VStack spacing={2} mb={4}>
        <Input
          placeholder="Title"
          value={newListing.title}
          onChange={(e) => setNewListing({ ...newListing, title: e.target.value })}
        />
        <Input
          placeholder="Description"
          value={newListing.description}
          onChange={(e) => setNewListing({ ...newListing, description: e.target.value })}
        />
        <Button onClick={handleCreate} colorScheme="teal">
          Create Listing
        </Button>
      </VStack>

      {listings.map((l) => (
        <Box key={l.id} p={3} borderWidth={1} borderRadius="md" mb={2}>
          <Text fontWeight="bold">{l.title}</Text>
          <Text>{l.description}</Text>
        </Box>
      ))}
    </Box>
  );
}
