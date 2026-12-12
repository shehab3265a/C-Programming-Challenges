import { syncExternalSources } from '../src/services/sources.js';

async function main() {
  const result = await syncExternalSources({ force: true });
  console.log(`Synced ${result.items.length} challenges at ${result.lastUpdated}`);
  console.log('Sources:', JSON.stringify(result.sourcesStatus));
}

main().catch((err) => {
  console.error('Sync failed:', err);
  process.exit(1);
});
