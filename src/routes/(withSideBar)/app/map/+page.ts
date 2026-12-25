import { fetchGeoStations } from '#lib/radio-browser.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ fetch }) => {
	return {
		stations: fetchGeoStations(fetch)
	};
};
