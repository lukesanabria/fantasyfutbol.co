import { ANDROID_PACKAGE, ANDROID_SHA256_CERT_FINGERPRINTS } from '@/lib/app-links';

// Android fetches this to verify the app's autoVerify intent filter for
// https://fantasyfutbol.co/join*. If the fingerprint list is ever emptied it
// returns 404 rather than an invalid statement.
export const dynamic = 'force-static';

export function GET() {
  if (ANDROID_SHA256_CERT_FINGERPRINTS.length === 0) {
    return new Response('Not found', { status: 404 });
  }

  return Response.json([
    {
      relation: ['delegate_permission/common.handle_all_urls'],
      target: {
        namespace: 'android_app',
        package_name: ANDROID_PACKAGE,
        sha256_cert_fingerprints: ANDROID_SHA256_CERT_FINGERPRINTS,
      },
    },
  ]);
}
