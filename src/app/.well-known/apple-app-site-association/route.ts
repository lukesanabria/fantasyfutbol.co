import { APPLE_TEAM_ID, IOS_BUNDLE_ID, JOIN_PATH_PREFIX } from '@/lib/app-links';

// Apple fetches this when the app is installed to verify the
// applinks:fantasyfutbol.co entitlement. It must be served as JSON, with no
// redirect and no .json extension.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(
    {
      applinks: {
        details: [
          {
            appIDs: [`${APPLE_TEAM_ID}.${IOS_BUNDLE_ID}`],
            components: [{ '/': `${JOIN_PATH_PREFIX}/*` }],
          },
        ],
      },
    },
    { headers: { 'Content-Type': 'application/json' } },
  );
}
