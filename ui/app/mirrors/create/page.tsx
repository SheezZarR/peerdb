import { ListPeersResponse } from '@/grpc_generated/route';
import CreateMirrors from './CreateMirrors';
import { fetcherFlowApi } from '@/app/utils/swr'

function fetchPeers(): Promise<ListPeersResponse> {
  return fetcherFlowApi(`/v1/peers/list`, { cache: 'no-store' }).then((res) =>
    res.json()
  );
}

export default function CreateMirrorsPage() {
  const peersPromise = fetchPeers();
  return <CreateMirrors peersPromise={peersPromise} />;
}
