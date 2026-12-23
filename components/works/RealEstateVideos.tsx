import LongVideos from "./LongVideos";

// Real estate portfolio videos, shown in the studio's preferred order.
// Each local 16:9 poster is stored in public/realEstateVideos.
const realEstateVideos = [
  {
    title: "Real Estate Animation Showreel",
    poster: "/realEstateVideos/real-estate-showreel.jpg",
    url: "https://youtu.be/etUM_GKxEEU",
  },
  {
    title: "Hawaii Luxury Mansion Showcase",
    poster: "/realEstateVideos/hawaii-luxury-mansion.jpg",
    url: "https://youtu.be/qnG0L6hT3m0",
  },
  {
    title: "Aerial Land & Property Boundaries",
    poster: "/realEstateVideos/aerial-land-boundaries.jpg",
    url: "https://youtu.be/Kf9u90eK_AU",
  },
  {
    title: "Land for Sale: Parcel Visualization",
    poster: "/realEstateVideos/land-parcel-visualization.jpg",
    url: "https://youtu.be/H5DYdyq8VSk",
  },
  {
    title: "3D Terrain & Location Animation",
    poster: "/realEstateVideos/3d-terrain-location.jpg",
    url: "https://youtu.be/Or10lWVEsLc",
  },
  {
    title: "Property & Neighborhood Mapping",
    poster: "/realEstateVideos/property-neighborhood-mapping.jpg",
    url: "https://youtu.be/AVWMoYU1Mbw",
  },
  {
    title: "Google Earth Property Visualization",
    poster: "/realEstateVideos/google-earth-property.jpg",
    url: "https://youtu.be/Q68Kv5IKJw0",
  }
];

export default function RealEstateVideos() {
  return (
    <LongVideos
      title="Real Estate"
      description="Property and location animations."
      videos={realEstateVideos}
    />
  );
}
