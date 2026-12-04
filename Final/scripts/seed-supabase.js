import dotenv from 'dotenv';
import { readFile } from 'node:fs/promises';
import { createSupabaseStore } from '../backend/supabase-store.js';

dotenv.config({ path: '.env.local' });

const source = await readFile(new URL('../backend/data/store.json', import.meta.url), 'utf8');
const data = JSON.parse(source);
await createSupabaseStore().write(data);
console.log('CampusCare data seeded into Supabase.');
