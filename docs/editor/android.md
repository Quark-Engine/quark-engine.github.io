# Building for Android

The editor builds a signed APK or an Android App Bundle (AAB) for Android 8.0
(API 26) and newer without Android Studio or Gradle. The game runs on OpenGL ES 3.0, so the phone or the
emulator has to support it.

## Tools the build needs

| Tool | What it is for |
|---|---|
| JDK 17 or newer | Signing the APK or AAB |
| Android SDK Platform 26+ and Build-Tools | Packing and aligning the APK |
| Android NDK | Compiling the scripts of the game for Android |
| Platform-Tools | Installing the game with **Build & Run** |
| bundletool | Only for App Bundles: packing the AAB and installing it with **Build & Run** |
| Quark Engine Android runtime | The engine libraries, shipped in `toolchain/Android` next to the editor |

The editor looks for them in the usual places:

- the SDK in `ANDROID_HOME`, `ANDROID_SDK_ROOT` or the folder Android Studio
  uses (`%LOCALAPPDATA%\Android\Sdk` on Windows, `~/Android/Sdk` on Linux,
  `~/Library/Android/sdk` on macOS);
- the NDK in `ANDROID_NDK_HOME`, `ANDROID_NDK_ROOT` or the `ndk` folder of the
  SDK;
- the JDK in `JAVA_HOME`, the JDK of Android Studio or the one the editor
  installed.

If Android Studio is installed, the editor usually finds everything by itself.

## Install the tools from the editor

1. Open **File > Build Settings...** and select **Android**.
2. The **Android Tools** section lists what is missing. Press
   **Install Android Tools...**.
3. The window lists what will be downloaded and shows the Android SDK License
   Agreement. Read it, tick the box and press **Install**.

The editor downloads:

- Eclipse Temurin JDK 17 from Adoptium (GPLv2 with Classpath Exception) into
  `QuarkEngine/Android/jdk` in the local application data folder;
- the Android SDK Command-line Tools from Google;
- the missing SDK packages: NDK, Build-Tools, Platform and Platform-Tools;
- bundletool 1.18.3 from Google (Apache-2.0) into `QuarkEngine/Android/bundletool`,
  when the output is an App Bundle.

Every download is checked against the checksum Google or Adoptium publish, or
the one built into the editor for bundletool. The
NDK is large, so the first installation takes several minutes. You can close
the window; the installation goes on and its progress stays visible in Build
Settings.

## Build the game

![Build Settings](../images/build-settings.png)

**File > Build Settings...** lists the platforms on the left. The one the
project builds for is marked **Active**.

1. Select **Android** and press **Switch Platform**.
2. Pick the **Output**: **APK** to install the game yourself, or
   **Android App Bundle (.aab)** to upload it to Google Play.
3. Press **Build** to make the file, or **Build & Run** to install it on a
   connected phone or a running emulator and start it. Both save the settings
   first. **File > Build** and **File > Build & Run** do the same with the saved
   settings.

The file is written to `Build/<Product Name>-Android/<Product Name>.apk` (or
`.aab`) in the project folder. On a phone, turn on USB debugging in the
developer options first. **Player Settings...** opens the Android settings
below.

## App Bundles for Google Play

Google Play accepts only App Bundles for new apps. An AAB holds the code and
the libraries for every architecture; Google Play makes from it an APK that
fits each device, so players download less.

An AAB cannot be installed directly. **Build & Run** turns it into APKs for the
connected device with bundletool and installs them, signed with the debug key.

Sign the bundle you upload with your own keystore (see [Signing](#signing)):
Google Play refuses bundles signed with the debug key. With Play App Signing,
this key is your upload key and Google signs the APKs it delivers.

## Android Settings

The Android part of the player settings is in
**Edit > Project Settings... > Player > Android Settings**.

![Android Settings](../images/android-settings.png)

| Setting | What it does |
|---|---|
| **Package Name** | The application id, such as `com.studio.game`. Empty means `com.<company>.<product>` |
| **Version Code** | A whole number that must grow with every release you upload |
| **Orientation** | Landscape, Portrait or Auto (follows the rotation of the device) |
| **Icon (PNG)** | The launcher icon; the file is copied into the project |
| **Target Architectures** | ARM64 for phones, x86_64 for the emulator and Chromebooks. Each one makes the APK bigger |
| **Keystore**, **Key Alias** | The key that signs a release. Empty means the debug key |
| **Keystore Password**, **Key Password** | Kept in memory only and never written to the project |

The **Version** of the player settings becomes the version name of the APK.

## Signing

Without a keystore the APK or AAB is signed with the debug key in
`~/.android/debug.keystore`, which the editor creates when it is missing. This
is enough for testing, but Google Play needs your own key. Create one with the
`keytool` of the JDK:

```
keytool -genkeypair -keystore release.jks -alias game -keyalg RSA -keysize 2048 -validity 10000
```

Keep the keystore and its passwords safe: an update of a published game has to
be signed with the same key.

For builds from the command line (`--build-game`), pass the passwords in the
environment variables `QUARK_ANDROID_KEYSTORE_PASSWORD` and
`QUARK_ANDROID_KEY_PASSWORD`.

## Touch and the screen

On a phone the game is always full screen. Fingers are read with
`Input::GetTouch`, see [Input](../sdk/input.md#touch). To try touch controls in
the editor, turn on **Simulate Touch** in the Game view.

## Build the Android runtime yourself

Release builds of the editor already contain `toolchain/Android`. If you build
the editor from source, make the runtime with:

```
ANDROID_HOME=/path/to/sdk JAVA_HOME=/path/to/jdk bash scripts/build_android_runtime.sh
```

The script downloads SDL, FreeType, Assimp and OpenAL Soft, checks their
checksums, builds them and the engine for `arm64-v8a` and `x86_64` with the NDK,
and writes the result to `toolchain/Android`. The next build of the editor copies
it next to the executable. Set `QUARK_ANDROID_ABIS` to build fewer
architectures.

## Limits

- Only OpenGL ES 3.0 is supported; Vulkan will come later.
- iOS builds are not supported.
