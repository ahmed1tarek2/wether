import { Grid, Box, Text } from "@chakra-ui/react";

function StatsRow({ dataT, isErrorT, isLoadingT }) {
  console.log(dataT,"data")
  const stats = [
    { label: "Feels Like", value: dataT?.current?.apparent_temperature },
    { label: "Humidity", value: dataT?.current?.relative_humidity_2m },
    { label: "Wind", value: dataT?.current?.wind_speed_10m },
    { label: "Precipitation", value: dataT?.current?.precipitation },
  ];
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
