// Identity of the mobile app, used by the invite-link files under
// /.well-known and by the /join/[code] fallback page. Values come from the
// app repo (frontend/app.json, league/models.py).

export const APPLE_TEAM_ID = '3875M943B4';
export const IOS_BUNDLE_ID = 'co.fantasyfutbol.ios';

export const ANDROID_PACKAGE = 'com.fantasyFutbol.frontend';

// SHA-256 of the Play "App signing key certificate" (Play Console > Setup >
// App signing), colon-separated uppercase hex. Builds installed from Play are
// signed with this key; sideloaded EAS builds use a different one and won't
// verify (their invite links open this site instead).
export const ANDROID_SHA256_CERT_FINGERPRINTS: string[] = [
  '0D:11:04:06:92:A0:9A:4B:B1:66:4D:00:DC:88:62:EB:F8:43:70:BC:EA:C8:26:35:D7:45:F8:41:39:64:DB:3E',
];

// Invite paths the app claims: https://fantasyfutbol.co/join/<CODE>
export const JOIN_PATH_PREFIX = '/join';

// League codes are 3 letters + 3 digits, e.g. "ABC-123".
export const LEAGUE_CODE_PATTERN = /^[A-Z]{3}-\d{3}$/;

// The app registers the "frontend" URL scheme; expo-router maps
// frontend://join/<CODE> to the same join screen as the https link.
export const APP_SCHEME = 'frontend';
