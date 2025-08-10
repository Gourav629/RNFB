const fs = require("fs");
const path = require("path");

const gradleFilePath = path.join(
  __dirname,
  "../node_modules/@voximplant/react-native-foreground-service/android/build.gradle"
);

try {
  let gradleContent = fs.readFileSync(gradleFilePath, "utf8");

  gradleContent = gradleContent
    .replace(/compileSdkVersion\s+\d+/g, "compileSdkVersion 35")
    .replace(/targetSdkVersion\s+\d+/g, "targetSdkVersion 35")
    .replace(/minSdkVersion\s+\d+/g, "minSdkVersion 24");

  fs.writeFileSync(gradleFilePath, gradleContent, "utf8");
  console.log("✅ Patched @voximplant/react-native-foreground-service build.gradle");
} catch (err) {
  console.error("❌ Failed to patch build.gradle:", err);
}
