// src/pages/protected/Messages.jsx
import React, { useState } from 'react';
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Avatar,
  Input,
  IconButton,
  Image,
  StackDivider,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiSend } from 'react-icons/fi';

export default function Messages() {
  // Dummy chat threads
  const chatThreads = [
    {
      id: 1,
      user: {
        name: 'Broker Anna',
        avatar: 'https://bit.ly/anna-avatar',
      },
      property: {
        title: '2 rooms – Stockholm',
        image: 'https://images.unsplash.com/photo-1560185127-6e4a3f184e71',
      },
      messages: [
        { fromMe: false, text: 'Hej! Finns denna tillgänglig?' },
        { fromMe: true, text: 'Ja, den är fortfarande ledig.' },
      ],
    },
    {
      id: 2,
      user: {
        name: 'Broker Erik',
        avatar: 'https://bit.ly/erik-avatar',
      },
      property: {
        title: '3 rooms – Göteborg',
        image: 'https://images.unsplash.com/photo-1572120360610-d971b9b63929',
      },
      messages: [
        { fromMe: false, text: 'Hej, intresserad av visning.' },
        { fromMe: true, text: 'Vi kan boka en tid nästa vecka.' },
      ],
    },
  ];

  const [selectedChat, setSelectedChat] = useState(chatThreads[0]);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (!newMessage) return;
    const updatedChat = { ...selectedChat };
    updatedChat.messages.push({ fromMe: true, text: newMessage });
    setSelectedChat(updatedChat);
    setNewMessage('');
  };

  return (
    <Flex
      ml={{ base: 0, md: 50 }}
      mt="14"
      h="calc(100vh - 56px)"
      px={{ base: 2, md: 6 }}
      gap={4}
    >
      {/* Chat list */}
      <VStack
        w={{ base: '40%', md: '25%' }}
        spacing={0}
        borderRight="1px solid"
        borderColor={useColorModeValue('gray.200', 'gray.700')}
        overflowY="auto"
        divider={<StackDivider borderColor={useColorModeValue('gray.200', 'gray.700')} />}
      >
        {chatThreads.map((chat) => (
          <Flex
            key={chat.id}
            p={4}
            w="full"
            cursor="pointer"
            bg={chat.id === selectedChat.id ? useColorModeValue('blue.50', 'gray.700') : 'transparent'}
            _hover={{ bg: useColorModeValue('blue.100', 'gray.600') }}
            onClick={() => setSelectedChat(chat)}
            align="center"
            gap={3}
          >
            <Avatar src={chat.user.avatar} name={chat.user.name} size="md" />
            <Box>
              <Text fontWeight="bold">{chat.user.name}</Text>
              <Text fontSize="sm" color="gray.500" isTruncated maxW="150px">
                {chat.property.title}
              </Text>
            </Box>
          </Flex>
        ))}
      </VStack>

      {/* Chat panel */}
      <Flex
        direction="column"
        w={{ base: '60%', md: '75%' }}
        h="full"
        borderRadius="md"
        bg={useColorModeValue('gray.50', 'gray.800')}
        overflow="hidden"
      >
        {/* Chat header */}
        <Flex p={4} borderBottom="1px solid" borderColor={useColorModeValue('gray.200', 'gray.700')} align="center" gap={3}>
          <Image
            src={selectedChat.property.image}
            alt={selectedChat.property.title}
            boxSize="60px"
            objectFit="cover"
            borderRadius="md"
          />
          <Box>
            <Text fontWeight="bold">{selectedChat.property.title}</Text>
            <Text fontSize="sm" color="gray.500">
              {selectedChat.user.name}
            </Text>
          </Box>
        </Flex>

        {/* Messages area */}
        <VStack
          p={4}
          spacing={3}
          flex="1"
          overflowY="auto"
          alignItems="stretch"
        >
          {selectedChat.messages.map((msg, index) => (
            <Flex
              key={index}
              justify={msg.fromMe ? 'flex-end' : 'flex-start'}
            >
              <Box
                bg={msg.fromMe ? 'blue.500' : useColorModeValue('gray.200', 'gray.700')}
                color={msg.fromMe ? 'white' : 'inherit'}
                px={4}
                py={2}
                borderRadius="md"
                maxW="70%"
              >
                {msg.text}
              </Box>
            </Flex>
          ))}
        </VStack>

        {/* Input box */}
        <Flex p={4} borderTop="1px solid" borderColor={useColorModeValue('gray.200', 'gray.700')}>
          <Input
            placeholder="Skriv ett meddelande..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            mr={2}
          />
          <IconButton
            colorScheme="blue"
            icon={<FiSend />}
            onClick={handleSend}
            aria-label="Send message"
          />
        </Flex>
      </Flex>
    </Flex>
  );
}
