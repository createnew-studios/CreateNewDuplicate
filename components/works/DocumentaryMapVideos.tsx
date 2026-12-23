import LongVideos from "./LongVideos";

// Portfolio cards use local 16:9 posters stored in public/documentaryMapVideos.
// The array order determines the order displayed on the Works page.
const documentaryVideos = [
  // Existing documentary samples.
  {
    title: "Editorial Documentary Maps",
    poster: "/documentaryMapVideos/editorial-documentary-maps.jpg",
    url: "https://youtu.be/WWkZPi3iDOQ"
  },
  {
    title: "Geopolitical Borders & Territories",
    poster: "/documentaryMapVideos/geopolitical-borders.jpg",
    url: "https://youtu.be/YI3d8a9XE5w"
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
  },
  // New documentary and cinematic animation samples.
  {
    title: "Strategic Geography & Regional Map Animation",
    poster: "/documentaryMapVideos/strategic-geography.jpg",
    url: "https://youtu.be/3SVmwCo_CrA"
  },
  {
    title: "Southern Africa: Historical Map Animation",
    poster: "/documentaryMapVideos/southern-africa-history.jpg",
    url: "https://youtu.be/MLzDGxBt2zI"
  },
  {
    title: "Venezuela: Geopolitical Map Animation",
    poster: "/documentaryMapVideos/venezuela-geopolitics.jpg",
    url: "https://youtu.be/EH3pwqKMIvI"
  },
  {
    title: "Cinematic Iran Map Animation",
    poster: "/documentaryMapVideos/cinematic-iran-map.jpg",
    url: "https://youtu.be/JoPHcxGGSeI"
  },
  // Standalone maps appear last. Keep confirmed silent clips in this group.
  {
    title: "Middle East & North Africa Map Animation",
    poster: "/documentaryMapVideos/middle-east-north-africa.jpg",
    url: "https://youtu.be/9PzYtJYkUpU"
  },
  {
    title: "Taiwan Strait Map Animation",
    poster: "/documentaryMapVideos/taiwan-strait.jpg",
    url: "https://youtu.be/1N73bhhXyS0"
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
