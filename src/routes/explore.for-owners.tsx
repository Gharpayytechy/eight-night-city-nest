import { createFileRoute } from '@tanstack/react-router';
import { OwnersPage } from '@/features/explore/owners';
import { exploreHead } from '@/lib/explore-meta';
export const Route = createFileRoute('/explore/for-owners')({
head: () => exploreHead('Become a Gharpayy Xplore Super Owner', 'List PGs, co-living, flats, studios and hotels for 3–28 night stays. No partnership fee for first 30 nights. On-the-spot payouts.'),
component: OwnersPage
});

