import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const PLACE_QUERY = 'V Fitness, Krishna Square, near SBI Bank, Sayan, Gujarat 394130';

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

function EmbedFallbackFrame({ apiKey }: { apiKey: string }) {
  const params = new URLSearchParams({
    key: apiKey,
    q: PLACE_QUERY,
    zoom: '16',
    solution_id: ATTRIBUTION_ID,
  });

  return (
    <iframe
      title="V Fitness Location on Google Maps"
      src={`https://www.google.com/maps/embed/v1/place?${params.toString()}`}
      className="h-full w-full border-0"
      style={{ border: 0, minHeight: 360 }}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}

function StaticMapFallbackCard() {
  return (
    <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-[#111317] p-8 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C4F82A]/40 bg-[#C4F82A]/10 text-[#C4F82A]">
        <MapPin className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold tracking-wide text-white">
        {GYM_INFO.name}
      </h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#B0B6C2]">{GYM_INFO.address}</p>
      <a
        href={GYM_INFO.mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C4F82A] px-5 py-2.5 text-sm font-semibold text-[#0A0B0D] transition-colors hover:bg-[#D4FF52]"
      >
        <Navigation className="h-4 w-4" />
        Open in Google Maps
      </a>
    </div>
  );
}

function InteractiveGymMap({ onFallback }: { onFallback: () => void }) {
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const fetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<Promise<void> | null>(null);
  const onFallbackRef = useRef(onFallback);

  useEffect(() => {
    onFallbackRef.current = onFallback;
  }, [onFallback]);

  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      onFallbackRef.current();
    }
  }, [status]);

  useEffect(() => {
    if (!placesLib || fetchedKeyRef.current === PLACE_QUERY || inFlightRef.current) return;

    let cancelled = false;

    const searchPromise = (async () => {
      try {
        const PlaceClass = placesLib.Place as unknown as {
          searchByText: (request: {
            textQuery: string;
            fields: string[];
            maxResultCount: number;
          }) => Promise<{
            places?: Array<{
              location?: { lat: () => number; lng: () => number };
              displayName?: string;
              formattedAddress?: string;
              googleMapsURI?: string;
            }>;
          }>;
        };

        const response = await PlaceClass.searchByText({
          textQuery: PLACE_QUERY,
          fields: ['location', 'displayName', 'formattedAddress', 'googleMapsURI'],
          maxResultCount: 1,
        });

        const first = response.places?.[0];
        if (!cancelled) {
          fetchedKeyRef.current = PLACE_QUERY;
          if (first?.location) {
            setPlace({
              lat: first.location.lat(),
              lng: first.location.lng(),
              displayName: first.displayName || GYM_INFO.name,
              formattedAddress: first.formattedAddress || GYM_INFO.address,
              googleMapsURI: first.googleMapsURI,
            });
          } else {
            setLookupError(true);
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          fetchedKeyRef.current = PLACE_QUERY;
          setLookupError(true);
          onFallbackRef.current();
        }
      } finally {
        inFlightRef.current = null;
      }
    })();

    inFlightRef.current = searchPromise;
    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (lookupError) {
    return <EmbedFallbackFrame apiKey={MAPS_API_KEY} />;
  }

  if (!place) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-[#111317] p-6 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-[#C4F82A]" />
        <p className="mt-3 text-sm text-[#9CA3AF]">Loading map of Sayan…</p>
      </div>
    );
  }

  const position = { lat: place.lat, lng: place.lng };

  return (
    <GoogleMap
      defaultCenter={position}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      colorScheme="DARK"
      gestureHandling="cooperative"
      disableDefaultUI={false}
      internalUsageAttributionIds={[ATTRIBUTION_ID]}
      style={{ width: '100%', height: '100%', minHeight: 360 }}
    >
      <AdvancedMarker
        position={position}
        title={place.displayName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#C4F82A" borderColor="#0A0B0D" glyphColor="#0A0B0D" />
      </AdvancedMarker>

      {infoOpen && (
        <InfoWindow position={position} onCloseClick={() => setInfoOpen(false)}>
          <div className="max-w-[220px] p-1 text-[#0A0B0D]">
            <p className="font-semibold text-sm leading-tight">{place.displayName}</p>
            <p className="mt-1 text-xs leading-snug text-neutral-700">{place.formattedAddress}</p>
            <a
              href={place.googleMapsURI || GYM_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 underline underline-offset-2"
            >
              Get directions
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function GymMap() {
  const [useEmbedFallback, setUseEmbedFallback] = useState(false);

  if (!MAPS_API_KEY) {
    return (
      <div className="h-[380px] w-full overflow-hidden rounded-xl border border-white/10 lg:h-full lg:min-h-[420px]">
        <StaticMapFallbackCard />
      </div>
    );
  }

  return (
    <div className="h-[380px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#111317] lg:h-full lg:min-h-[420px]">
      {useEmbedFallback ? (
        <EmbedFallbackFrame apiKey={MAPS_API_KEY} />
      ) : (
        <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN">
          <InteractiveGymMap onFallback={() => setUseEmbedFallback(true)} />
        </APIProvider>
      )}
    </div>
  );
}
