import { useState } from "react";
import { Box, Button, Textarea, VStack, Heading, Text, Input, HStack } from "@chakra-ui/react";
import { useAuth } from "../context/AuthContext";

import * as authApi from "../api/authApi";
import * as userApi from "../api/userApi";
import * as brokerApi from "../api/brokerApi";
import * as listingApi from "../api/listingApi";
import * as searchProfileApi from "../api/searchProfileApi";
import * as matchingApi from "../api/matchingApi";

export default function ApiTestPage() {
  const { login, logout } = useAuth();
  const [globalOutput, setGlobalOutput] = useState("");

  // Local outputs per test
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginOutput, setLoginOutput] = useState("");

  const [registerUserData, setRegisterUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
    adress: "",
  });
  const [registerUserOutput, setRegisterUserOutput] = useState("");

  const [registerBrokerData, setRegisterBrokerData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
    adress: "",
    companyName: "",
    subscriptionActive: true,
  });
  const [registerBrokerOutput, setRegisterBrokerOutput] = useState("");

  const [searchProfileData, setSearchProfileData] = useState({
    userId: 1,
    title: "",
    description: "",
  });
  const [searchProfileOutput, setSearchProfileOutput] = useState("");

  const [listingData, setListingData] = useState({
    brokerId: 1,
    title: "",
    description: "",
  });
  const [listingOutput, setListingOutput] = useState("");

  const [matchListingId, setMatchListingId] = useState("");
  const [matchOutput, setMatchOutput] = useState("");

  async function runTest(name, func, setLocalOutput) {
    try {
      const result = await func();
      const str = `✅ ${name}: ${JSON.stringify(result, null, 2)}`;
      setLocalOutput(str);
      setGlobalOutput((prev) => prev + "\n" + str);
    } catch (err) {
      const str = `❌ ${name}: ${err.message}`;
      setLocalOutput(str);
      setGlobalOutput((prev) => prev + "\n" + str);
    }
  }

  return (
    <Box p={8}>
      <Heading mb={6}>API TEST PAGE</Heading>
      <VStack align="start" spacing={6}>

        {/* AUTH */}
        <Heading size="md">AUTH</Heading>
        <HStack>
          <Input
            placeholder="Email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
          />
          <Input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <Button
            colorScheme="teal"
            onClick={() =>
              runTest(
                "LOGIN",
                async () => login(loginEmail, loginPassword),
                setLoginOutput
              )
            }
          >
            Test Login
          </Button>
        </HStack>
        {loginOutput && <Text fontFamily="monospace">{loginOutput}</Text>}

        <Heading size="sm">Register User</Heading>
        <HStack>
          <Input
            placeholder="First Name"
            value={registerUserData.firstName}
            onChange={(e) => setRegisterUserData({ ...registerUserData, firstName: e.target.value })}
          />
          <Input
            placeholder="Last Name"
            value={registerUserData.lastName}
            onChange={(e) => setRegisterUserData({ ...registerUserData, lastName: e.target.value })}
          />
          <Input
            placeholder="Email"
            value={registerUserData.email}
            onChange={(e) => setRegisterUserData({ ...registerUserData, email: e.target.value })}
          />
          <Input
            type="password"
            placeholder="Password"
            value={registerUserData.password}
            onChange={(e) => setRegisterUserData({ ...registerUserData, password: e.target.value })}
          />
          <Button
            colorScheme="green"
            onClick={() =>
              runTest(
                "REGISTER USER",
                async () => authApi.registerUser(registerUserData),
                setRegisterUserOutput
              )
            }
          >
            Register User
          </Button>
        </HStack>
        {registerUserOutput && <Text fontFamily="monospace">{registerUserOutput}</Text>}

        <Heading size="sm">Register Broker</Heading>
        <HStack>
          <Input
            placeholder="First Name"
            value={registerBrokerData.firstName}
            onChange={(e) => setRegisterBrokerData({ ...registerBrokerData, firstName: e.target.value })}
          />
          <Input
            placeholder="Last Name"
            value={registerBrokerData.lastName}
            onChange={(e) => setRegisterBrokerData({ ...registerBrokerData, lastName: e.target.value })}
          />
          <Input
            placeholder="Email"
            value={registerBrokerData.email}
            onChange={(e) => setRegisterBrokerData({ ...registerBrokerData, email: e.target.value })}
          />
          <Input
            type="password"
            placeholder="Password"
            value={registerBrokerData.password}
            onChange={(e) => setRegisterBrokerData({ ...registerBrokerData, password: e.target.value })}
          />
          <Input
            placeholder="Company Name"
            value={registerBrokerData.companyName}
            onChange={(e) => setRegisterBrokerData({ ...registerBrokerData, companyName: e.target.value })}
          />
          <Button
            colorScheme="purple"
            onClick={() =>
              runTest(
                "REGISTER BROKER",
                async () => authApi.registerBroker(registerBrokerData),
                setRegisterBrokerOutput
              )
            }
          >
            Register Broker
          </Button>
        </HStack>
        {registerBrokerOutput && <Text fontFamily="monospace">{registerBrokerOutput}</Text>}

        {/* SEARCH PROFILE */}
        <Heading size="md">SEARCH PROFILE</Heading>
        <HStack>
          <Input
            placeholder="User ID"
            value={searchProfileData.userId}
            onChange={(e) => setSearchProfileData({ ...searchProfileData, userId: e.target.value })}
          />
          <Input
            placeholder="Title"
            value={searchProfileData.title}
            onChange={(e) => setSearchProfileData({ ...searchProfileData, title: e.target.value })}
          />
          <Input
            placeholder="Description"
            value={searchProfileData.description}
            onChange={(e) => setSearchProfileData({ ...searchProfileData, description: e.target.value })}
          />
          <Button
            colorScheme="blue"
            onClick={() =>
              runTest(
                "CREATE SEARCH PROFILE",
                async () => searchProfileApi.createProfile(searchProfileData),
                setSearchProfileOutput
              )
            }
          >
            Create Profile
          </Button>
        </HStack>
        {searchProfileOutput && <Text fontFamily="monospace">{searchProfileOutput}</Text>}

        {/* LISTINGS */}
        <Heading size="md">LISTINGS</Heading>
        <HStack>
          <Input
            placeholder="Broker ID"
            value={listingData.brokerId}
            onChange={(e) => setListingData({ ...listingData, brokerId: e.target.value })}
          />
          <Input
            placeholder="Title"
            value={listingData.title}
            onChange={(e) => setListingData({ ...listingData, title: e.target.value })}
          />
          <Input
            placeholder="Description"
            value={listingData.description}
            onChange={(e) => setListingData({ ...listingData, description: e.target.value })}
          />
          <Button
            colorScheme="orange"
            onClick={() =>
              runTest(
                "CREATE LISTING",
                async () => listingApi.createListing(listingData),
                setListingOutput
              )
            }
          >
            Create Listing
          </Button>
        </HStack>
        {listingOutput && <Text fontFamily="monospace">{listingOutput}</Text>}

        {/* MATCHING */}
        <Heading size="md">MATCHING</Heading>
        <HStack>
          <Input
            placeholder="Listing ID"
            value={matchListingId}
            onChange={(e) => setMatchListingId(e.target.value)}
          />
          <Button
            colorScheme="pink"
            onClick={() =>
              runTest(
                "MATCH LISTING",
                async () => matchingApi.findMatchesForListing(matchListingId),
                setMatchOutput
              )
            }
          >
            Match Listing
          </Button>
        </HStack>
        {matchOutput && <Text fontFamily="monospace">{matchOutput}</Text>}
      </VStack>

      <Textarea
        mt={8}
        height="400px"
        value={globalOutput}
        readOnly
        fontFamily="monospace"
      />
      <Text mt={4} fontSize="sm" opacity={0.6}>
        This page is for testing only and will be removed before production.
      </Text>
    </Box>
  );
}
