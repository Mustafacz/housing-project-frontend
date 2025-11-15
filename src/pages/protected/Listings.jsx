// src/pages/protected/Listings.jsx
import { useState, useEffect } from "react";
import {
  Box,
  Heading,
  Input,
  Textarea,
  Button,
  VStack,
  Text,
  Checkbox,
  SimpleGrid,
  FormLabel,
  Select,
  Flex
} from "@chakra-ui/react";
import { useAuth } from "../../context/AuthContext";
import * as listingApi from "../../api/listingApi";

export default function Listings() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);

  const [formData, setFormData] = useState({
    address: "",
    area: "",
    price: "",
    rooms: "",
    size: "",
    floor: "",
    features: [],
    description: ""
  });

  const featuresList = [
    "Balcony",
    "Elevator",
    "Near water",
    "Parking included",
    "Modern kitchen",
    "Recently renovated",
    "Good public transport",
    "Near schools"
  ];

  const fetchListings = async () => {
    const data = await listingApi.getAllListings();
    setListings(data.filter(l => l.brokerId === user.id));
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const toggleFeature = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const handleCreate = async () => {
    await listingApi.createListing({ ...formData, brokerId: user.id });
    setFormData({
      address: "",
      area: "",
      price: "",
      rooms: "",
      size: "",
      floor: "",
      features: [],
      description: ""
    });
    fetchListings();
  };

  return (
    <Box p={{ base: 4, md: 8 }} minH="100vh" bg="gray.50">
      <Heading mb={6}>My Listings</Heading>

      {/* Create Listing Form */}
      <Box bg="white" p={6} mb={8} borderRadius="md" shadow="md">
        <VStack spacing={4} align="stretch">
          <Box>
            <FormLabel>Street Address</FormLabel>
            <Input
              placeholder="Hammarbyterrassen 15"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </Box>

          <Box>
            <FormLabel>Area/Neighborhood</FormLabel>
            <Input
              placeholder="Hammarbysjöstad"
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
            />
          </Box>

          <Box>
            <FormLabel>Asking Price (kr)</FormLabel>
            <Input
              type="number"
              placeholder="4500000"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </Box>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            <Box>
              <FormLabel>Rooms</FormLabel>
              <Select
                placeholder="Select"
                value={formData.rooms}
                onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
              >
                <option value="1">1 room</option>
                <option value="2">2 rooms</option>
                <option value="3">3 rooms</option>
                <option value="4">4 rooms</option>
                <option value="5+">5+ rooms</option>
              </Select>
            </Box>

            <Box>
              <FormLabel>Size (m²)</FormLabel>
              <Input
                type="number"
                placeholder="85"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
              />
            </Box>

            <Box>
              <FormLabel>Floor</FormLabel>
              <Input
                placeholder="e.g., 3"
                value={formData.floor}
                onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
              />
            </Box>
          </SimpleGrid>

          <Box>
            <FormLabel>Property Features</FormLabel>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={2}>
              {featuresList.map((feature) => (
                <Checkbox
                  key={feature}
                  isChecked={formData.features.includes(feature)}
                  onChange={() => toggleFeature(feature)}
                >
                  {feature}
                </Checkbox>
              ))}
            </SimpleGrid>
          </Box>

          <Box>
            <FormLabel>Property Description</FormLabel>
            <Textarea
              rows={4}
              placeholder="Describe the property, its unique features, and surrounding area..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </Box>

          <Flex gap={4}>
            <Button colorScheme="blue" onClick={handleCreate}>
              Create Listing
            </Button>
            <Button variant="outline" onClick={() => setFormData({
              address: "",
              area: "",
              price: "",
              rooms: "",
              size: "",
              floor: "",
              features: [],
              description: ""
            })}>
              Cancel
            </Button>
          </Flex>
        </VStack>
      </Box>

      {/* Listings Display */}
      <VStack spacing={4} align="stretch">
        {listings.map((l) => (
          <Box key={l.id} p={4} bg="white" borderRadius="md" shadow="sm">
            <Text fontWeight="bold">{l.address}, {l.area}</Text>
            <Text>Price: {l.price} kr | {l.rooms} rooms | {l.size} m² | Floor {l.floor}</Text>
            <Text>Features: {l.features.join(", ")}</Text>
            <Text mt={2}>{l.description}</Text>
          </Box>
        ))}
      </VStack>
    </Box>
  );
}
