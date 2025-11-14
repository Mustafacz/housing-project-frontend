// src/pages/protected/SearchProfiles.jsx
import { useState, useEffect } from "react";
import { Box, Heading, Input, Button, VStack, Text } from "@chakra-ui/react";
import * as searchProfileApi from "../../api/searchProfileApi";
import { useAuth } from "../../context/AuthContext";

export default function SearchProfiles() {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [newProfile, setNewProfile] = useState({ title: "", description: "" });

  const fetchProfiles = async () => {
    const data = await searchProfileApi.getProfilesByUser(user.id);
    setProfiles(data);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleCreate = async () => {
    await searchProfileApi.createProfile({ ...newProfile, userId: user.id });
    setNewProfile({ title: "", description: "" });
    fetchProfiles();
  };

  return (
    <Box>
      <Heading mb={4}>My Search Profiles</Heading>

      <VStack spacing={2} mb={4}>
        <Input
          placeholder="Title"
          value={newProfile.title}
          onChange={(e) => setNewProfile({ ...newProfile, title: e.target.value })}
        />
        <Input
          placeholder="Description"
          value={newProfile.description}
          onChange={(e) => setNewProfile({ ...newProfile, description: e.target.value })}
        />
        <Button onClick={handleCreate} colorScheme="teal">
          Create Search Profile
        </Button>
      </VStack>

      {profiles.map((p) => (
        <Box key={p.id} p={3} borderWidth={1} borderRadius="md" mb={2}>
          <Text fontWeight="bold">{p.title}</Text>
          <Text>{p.description}</Text>
        </Box>
      ))}
    </Box>
  );
}
