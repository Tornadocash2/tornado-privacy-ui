import { Image } from 'expo-image';

// Keep the original PNG byte-for-byte and bundle it with the application.
export function TornadoBrandMark({ size = 35 }: { size?: number }) {
  // nw-keep(third-party-style-api): expo-image uses style for intrinsic sizing.
  return (
    <Image
      source={require('@/assets/images/tornado-privacy-logo.png')}
      accessible={false}
      contentFit="contain"
      style={{ width: size, height: size }}
    />
  );
}
