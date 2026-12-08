/* IncluEd Admin — data layer (Supabase)
   Thin wrapper around the Supabase JS client so pages call the same
   Store.all / insert / update / remove shape as before — just async now.
   Requires js/supabase-config.js to be loaded first. */

const Store = {
  async all(table) {
    const { data, error } = await supabaseClient.from(table).select('*');
    if (error) { console.error(table, error); throw error; }
    return data || [];
  },

  // Like all(), but degrades to [] on error (e.g. a not-yet-created table).
  // Used by display pages so one missing table doesn't blank the whole view.
  async safe(table) {
    const { data, error } = await supabaseClient.from(table).select('*');
    if (error) { console.warn(table, error.message); return []; }
    return data || [];
  },

  async insert(table, obj) {
    const { data, error } = await supabaseClient.from(table).insert(obj).select().single();
    if (error) { console.error(table, error); throw error; }
    return data;
  },

  async update(table, id, fields) {
    const { data, error } = await supabaseClient.from(table).update(fields).eq('id', id).select().single();
    if (error) { console.error(table, error); throw error; }
    return data;
  },

  async remove(table, id) {
    const { error } = await supabaseClient.from(table).delete().eq('id', id);
    if (error) { console.error(table, error); throw error; }
  },

  async removeWhere(table, key, value) {
    const { error } = await supabaseClient.from(table).delete().eq(key, value);
    if (error) { console.error(table, error); throw error; }
  },
};

/* ---- small in-memory helpers for working with already-fetched rows ----
   Keys are normalized to strings: Supabase can return bigint columns
   (teachers.id, teacher_enrollments.teacher_id, ...) as strings while the
   URL id is coerced to a number, so a strict Map lookup / === comparison
   would silently miss and the teacher view would come back empty. */
function indexBy(rows, key = 'id') {
  const m = new Map();
  (rows || []).forEach(r => m.set(String(r[key]), r));
  return m;
}
function filterBy(rows, key, value) {
  return (rows || []).filter(r => String(r[key]) === String(value));
}
