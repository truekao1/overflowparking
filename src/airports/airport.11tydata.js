export default {
  eleventyComputed: {
    breadcrumbs(data) {
      const airport = data.airport;
      if (!airport) return;
      return [
        { name: "Home", url: "/" },
        {
          name: airport.airportCode,
          url: `/${String(airport.state).toLowerCase()}/${airport.citySlug}/`,
        },
      ];
    },
  },
};
