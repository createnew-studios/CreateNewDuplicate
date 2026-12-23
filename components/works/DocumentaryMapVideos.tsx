import LongVideos from "./LongVideos";

const documentaryVideos = [
  {
    title: "Editorial Documentary Maps",
    poster: "/documentaryMapVideos/editorial-documentary-maps.jpg",
    url: "https://youtu.be/WWkZPi3iDOQ"
  },
  {
    title: "Terrain & Regional Map Showreel",
    poster: "/documentaryMapVideos/terrain-regional-maps.jpg",
    url: "https://youtu.be/_89YYh8vEWQ"
  },
  {
    title: "Geopolitical Borders & Territories",
    poster: "/documentaryMapVideos/geopolitical-borders.jpg",
    url: "https://youtu.be/YI3d8a9XE5w"
  },
  {
    title: "Documentary Map Animation Showcase",
    poster: "/documentaryMapVideos/documentary-showcase.jpg",
    url: "https://youtu.be/wYlIIqKtxz8"
  },
  {
    title: "Animated Routes & Global Connections",
    poster: "/documentaryMapVideos/global-connections.jpg",
    url: "https://youtu.be/XlUkkz6Kdns"
  },
  {
    title: "Vox-Style Geographic Animation",
    poster: "/documentaryMapVideos/vox-style-geography.jpg",
    url: "https://youtu.be/6Y62man9mhA"
  }
];

export default function DocumentaryMapVideos() {
  return (
    <LongVideos
      title="Documentary Map Animation"
      description="Custom cartography, geographic visuals and map styles."
      videos={documentaryVideos}
    />
  );
}
