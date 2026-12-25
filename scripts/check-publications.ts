/// <reference types="node" />
import { appendFile, readdir, readFile } from 'node:fs/promises';
import { parsePublications } from '../src/lib/publication.ts';

const folder = new URL('../publishing/requests/', import.meta.url);
const names = (await readdir(folder)).filter((name) => name.endsWith('.json')).sort();
const files = await Promise.all(names.map(async (name) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(name)) throw new Error(`Use a lowercase, hyphenated request filename: ${name}`);
  try {
    return [name, JSON.parse(await readFile(new URL(name, folder), 'utf8'))] as const;
  } catch (error) {
    throw new Error(`Invalid JSON in ${name}`, { cause: error });
  }
}));

const requests = parsePublications(Object.fromEntries(files));
const lines = requests.flatMap(({ name, youtube, instagram }) => [
  ...(youtube ? [`- ${name}, YouTube: ${youtube.publishedUrl ? 'URL recorded' : 'selected'}`] : []),
  ...(instagram ? [`- ${name}, Instagram: ${instagram.publishedUrl ? 'URL recorded' : 'selected'}`] : []),
]);
const summary = ['## Social publishing requests', '', ...(lines.length ? lines : ['No requests yet.']), '', 'This run validates requests and deploys the website. Social uploads require connected accounts and a separate publishing workflow.', ''].join('\n');
console.log(summary);
const summaryPath = process.env.GITHUB_STEP_SUMMARY;
if (summaryPath) await appendFile(summaryPath, summary);
