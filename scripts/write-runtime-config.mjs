import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const development = process.argv.includes('--development');
const values = { ...(await readDotEnv(resolve(root, '.env'))), ...process.env };
const apiUrl = values.MOTIFY_API_URL?.trim();
if (!apiUrl) {
  throw new Error('MOTIFY_API_URL must be set in .env or the build environment.');
}
const config = {
  motifyApiUrl: apiUrl,
  motifyEditorUrl: values.MOTIFY_EDITOR_URL || (development ? 'http://localhost:5173/' : 'https://app.motify.video/'),
  // The waitlist posts straight to Supabase's REST API. The anon key is public by
  // design: the database only lets it call join_waitlist(), never read the table.
  supabaseUrl: values.SUPABASE_URL?.trim() || 'https://xdiehbtbmymbnaegwkof.supabase.co',
  supabaseAnonKey: values.SUPABASE_ANON_KEY?.trim() || '',
};
if (!config.supabaseAnonKey) {
  console.warn('SUPABASE_ANON_KEY is not set: the waitlist form will not be able to save sign-ups.');
}

await writeFile(
  resolve(root, 'public', 'motify-config.js'),
  `window.__MOTIFY_CONFIG__ = ${JSON.stringify(config)};\n`,
  'utf8',
);

async function readDotEnv(path) {
  try {
    const text = await readFile(path, 'utf8');
    return Object.fromEntries(text.split(/\r?\n/).flatMap((line) => {
      const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
      if (!match || match[2].startsWith('#')) return [];
      const value = match[2].replace(/^(['"])(.*)\1$/, '$2');
      return [[match[1], value]];
    }));
  } catch (error) {
    if (error?.code === 'ENOENT') return {};
    throw error;
  }
}
