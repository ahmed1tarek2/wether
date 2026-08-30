import { Box, Text, Grid, VStack, HStack } from "@chakra-ui/react";

const dailyData = [
  { day: "Tue", icon: "🌦️", max: 68, min: 57 },
  { day: "Wed", icon: "🌧️", max: 70, min: 59 },
  { day: "Thu", icon: "☀️", max: 75, min: 57 },
  { day: "Fri", icon: "⛅", max: 77, min: 55 },
  { day: "Sat", icon: "⛈️", max: 70, min: 59 },
  { day: "Sun", icon: "☁️", max: 77, min: 61 },
  { day: "Mon", icon: "🌫️", max: 75, min: 59 },
];

function DailyForecast() {
  return (
    <Box>
      <Text color="white" fontWeight="bold" mb={3}>
        Daily forecast
      </Text>
      <Grid templateColumns="repeat(7, 1fr)" gap={3}>
        {dailyData.map((d, i) => (
          <VStack key={i} bg="whiteAlpha.100" borderRadius="lg" p={3} gap={2}>
            <Text color="whiteAlpha.700" fontSize="sm">
              {d.day}
            </Text>
            <Text fontSize="xl">{d.icon}</Text>
            <HStack gap={1}>
              <Text color="white" fontSize="sm">
                {d.max}°
              </Text>
              <Text color="whiteAlpha.500" fontSize="sm">
                {d.min}°
              </Text>
            </HStack>
          </VStack>
        ))}
      </Grid>
    </Box>
  );
}

export default DailyForecast;