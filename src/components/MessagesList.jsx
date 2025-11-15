// src/components/MessagesList.jsx
import React, { Fragment } from 'react';
import {
  Container,
  Flex,
  Stack,
  VStack,
  Avatar,
  Text,
  Divider,
  useColorModeValue
} from '@chakra-ui/react';
import { BsDot } from 'react-icons/bs';

const notifications = [
  {
    notification: "Lisa skickade ett meddelande angående din sökprofil.",
    dateTime: "2 hours ago",
    userName: "Lisa",
    userAvatar: "https://bit.ly/lisa-avatar",
    isOnline: true
  },
  {
    notification: "Anna är intresserad av din bostadsannons.",
    dateTime: "1 day ago",
    userName: "Anna",
    userAvatar: "https://bit.ly/anna-avatar",
    isOnline: false
  }
];

const MessagesList = () => {
  return (
    <Container maxW="5xl" p={{ base: 5, md: 10 }}>
      <VStack
        boxShadow={useColorModeValue(
          '2px 6px 8px rgba(160, 174, 192, 0.6)',
          '2px 6px 8px rgba(9, 17, 28, 0.9)'
        )}
        bg={useColorModeValue('gray.100', 'gray.800')}
        rounded="md"
        overflow="hidden"
        spacing={0}
      >
        {notifications.map((notification, index) => (
          <Fragment key={index}>
            <Flex
              w="100%"
              justifyContent="space-between"
              alignItems="center"
              _hover={{ bg: useColorModeValue('gray.200', 'gray.700') }}
            >
              <Stack spacing={0} direction="row" alignItems="center">
                <Flex p={4}>
                  <Avatar size="md" name={notification.userName} src={notification.userAvatar} />
                </Flex>
                <Flex direction="column" p={2}>
                  <Text
                    color={useColorModeValue('black', 'white')}
                    fontSize={{ base: 'sm', sm: 'md', md: 'lg' }}
                  >
                    {notification.notification}
                  </Text>
                  <Text
                    color={useColorModeValue('gray.400', 'gray.200')}
                    fontSize={{ base: 'sm', sm: 'md' }}
                  >
                    {notification.dateTime}
                  </Text>
                </Flex>
              </Stack>
              {notification.isOnline && (
                <Flex p={4}>
                  <BsDot size="40px" color="blue" />
                </Flex>
              )}
            </Flex>
            {notifications.length - 1 !== index && <Divider m={0} />}
          </Fragment>
        ))}
      </VStack>
    </Container>
  );
};

export default MessagesList;
