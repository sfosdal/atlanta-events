#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://atlanta.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/atlanta-events/archive/events-archive.json',
});
