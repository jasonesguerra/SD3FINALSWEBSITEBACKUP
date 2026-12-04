import { createClient } from '@supabase/supabase-js';

export function createSupabaseStore() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.');
  }

  const supabase = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return {
    async read() {
      const { data, error } = await supabase
        .from('campuscare_store')
        .select('data')
        .eq('id', 1)
        .single();

      if (error) throw error;
      return data.data;
    },

    async write(value) {
      const { error } = await supabase
        .from('campuscare_store')
        .upsert({ id: 1, data: value });

      if (error) throw error;
    },
  };
}
