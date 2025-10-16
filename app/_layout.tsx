/* import GetUserLocation from "@/components/geolocationPermission"; */
import CheckAdvertisement from "@/components/checkAdvertisement";
import OfflineNotice from "@/components/offlineNotice";
import AppUpdateChecker from "@/components/versionCheck";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: true, // hide the default header
          animation: "fade", // transition effect
        }}
      />
      <OfflineNotice></OfflineNotice>
      <AppUpdateChecker></AppUpdateChecker>
      <CheckAdvertisement></CheckAdvertisement>
      {/* <GetUserLocation></GetUserLocation> */}
    </>
  );
}

/* From React Navigation’s stack:
"default" (platform default) 
"fade"
"flip"
"simple_push"
"slide_from_right"
"slide_from_left"
"slide_from_bottom"
"fade_from_bottom" */

/* 🎨 Header options
headerShown: true,                // show/hide header
  headerTitle: "My Page",           // text title
    headerTitleAlign: "center",       // left | center
      headerStyle: { backgroundColor: "#ff385c" }, // bg color
headerTintColor: "#fff",          // color for back button & title
  headerTitleStyle: { fontSize: 18, fontWeight: "bold" }, // title styling
headerShadowVisible: false,       // remove bottom border/shadow
  headerBackTitleVisible: false,    // hide "Back" text on iOS
    headerTransparent: false,         // make header transparent
      headerLargeTitle: true,           // iOS large title
        headerRight: () => <MyButton />,  // custom right button
          headerLeft: () => <BackIcon />,   // custom left button

🔄 Animation & Transition
animation: "default",       // default | fade | fade_from_bottom | fade_from_right | fade_from_left | simple_push | slide_from_right | slide_from_left | slide_from_bottom | ios_from_right | ios_from_left | ios_from_bottom
  animationDuration: 300,     // ms (Android only)
    animationTypeForReplace: "push", // pop | push (when replacing routes)
      presentation: "card",       // card | modal | transparentModal | fullScreenModal | containedModal
        gestureEnabled: true,       // allow swipe back (iOS)
          gestureDirection: "horizontal", // horizontal | vertical | vertical-inverted 


          Screen Layout
          contentStyle: { backgroundColor: "#fff" }, // bg behind screen
    orientation: "portrait",      // lock orientation
    statusBarHidden: false,       // hide/show status bar
    statusBarStyle: "light",      // auto | light | dark | inverted
    statusBarAnimation: "fade",   // fade | slide | none


    📝 Example with multiple options
<Stack
  screenOptions={{
    headerShown: true,
    headerTitle: "Dashboard",
    headerTitleAlign: "center",
    headerStyle: { backgroundColor: "#6200ee" },
    headerTintColor: "#fff",
    headerShadowVisible: false,

    animation: "slide_from_right",
    presentation: "card",
    gestureEnabled: true,

    contentStyle: { backgroundColor: "#f9f9f9" },
    statusBarStyle: "light",
  }}
>

*/
