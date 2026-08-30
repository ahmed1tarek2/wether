import React from "react";
import { Box, Text, HStack, VStack, Flex } from "@chakra-ui/react";

const hourlyData = [
  { time: "3 PM", temp: 68, icon: "☁️" },
  { time: "4 PM", temp: 68, icon: "⛅" },
  { time: "5 PM", temp: 68, icon: "☀️" },
  { time: "6 PM", temp: 66, icon: "☁️" },
  { time: "7 PM", temp: 66, icon: "🌧️" },
  { time: "8 PM", temp: 64, icon: "🌫️" },
  { time: "9 PM", temp: 63, icon: "🌧️" },
  { time: "10 PM", temp: 63, icon: "☁️" },
];

function HourlyTemp() {
  return (
    <Box
      bg="#1e1e3f"
      borderRadius="2xl"
      p={5}
      maxW="340px"
      border="1px solid"
      borderColor="whiteAlpha.100"
    >
      <Flex justify="space-between" align="center" mb={4}>
        <Text color="white" fontWeight="bold" fontSize="lg">
          Hourly forecast
        </Text>

        <HStack
          bg="whiteAlpha.200"
          px={3}
          py={1.5}
          borderRadius="md"
          cursor="pointer"
        >
          <Text color="white" fontSize="sm">
            Tuesday
          </Text>
          <Text color="white" fontSize="xs">
            ▼
          </Text>
        </HStack>
      </Flex>

      <VStack gap={2} align="stretch" maxH="420px" overflowY="auto">
        {hourlyData.map((item, index) => (
          <Flex
            key={index}
            justify="space-between"
            align="center"
            bg="whiteAlpha.100"
            borderRadius="lg"
            px={4}
            py={3}
          >
            <HStack gap={3}>
              <Text fontSize="xl">{item.icon}</Text>
              <Text color="white" fontSize="md">
                {item.time}
              </Text>
            </HStack>

            <Text color="white" fontSize="md">
              {item.temp}°
            </Text>
          </Flex>
        ))}
      </VStack>
    </Box>
  );
}

export default HourlyTemp;
