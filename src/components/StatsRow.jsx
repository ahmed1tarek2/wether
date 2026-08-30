import { Grid, Box, Text } from "@chakra-ui/react";

const stats = [
  { label: "Feels Like", value: "64°" },
  { label: "Humidity", value: "46%" },
  { label: "Wind", value: "9 mph" },
  { label: "Precipitation", value: "0 in" },
];

function StatsRow() {
  return (
    <Grid templateColumns="repeat(4, 1fr)" gap={4}>
      {stats.map((stat, i) => (
        <Box key={i} bg="whiteAlpha.100" borderRadius="lg" p={4}>
          <Text color="whiteAlpha.700" fontSize="xs" mb={2}>
            {stat.label}
          </Text>
          <Text color="white" fontSize="xl" fontWeight="semibold">
            {stat.value}
          </Text>
        </Box>
      ))}
    </Grid>
  );
}

export default StatsRow;