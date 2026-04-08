import { ThemeProvider } from "@/context/theme-context";
import Mapbox from "@rnmapbox/maps";
import { Stack } from "expo-router";
import "../global.css";

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_API_KEY!);
export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack />;
    </ThemeProvider>
  );
}
