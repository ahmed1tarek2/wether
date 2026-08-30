import { Box, Text, Flex } from "@chakra-ui/react";

function MainWeatherCard() {
  return (
    <Box
      bgImage={{
        base: "url('/assets/images/bg-today-small.svg')  ",
        md: "url('/assets/images/bg-today-large.svg')",
      }}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      borderRadius="2xl"
      p={6}
      position="relative"
      overflow="hidden"
    >
      <Text color="white" fontWeight="bold" fontSize="xl">
        Berlin, Germany
      </Text>
      <Text color="whiteAlpha.800" fontSize="sm" mb={4}>
        Tuesday, Aug 5, 2025
      </Text>

      <Flex justify="flex-end" align="center" gap={3}>
        <Text fontSize="4xl">☀️</Text>
        <Text color="white" fontSize="6xl" fontWeight="bold">
          68°
        </Text>
      </Flex>
    </Box>
  );
}

export default MainWeatherCard;
