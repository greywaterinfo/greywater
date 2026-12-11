/* config.js — shared Supabase configuration
   ⚠️  Replace the URL and anon key with your project's values.
   The anon key is safe to expose publicly — RLS protects your data. */

window.GW_CONFIG = {
  SUPABASE_URL:      'https://noywfccvkfmvzpxsdaay.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_XDE6dTx1AMYRgiTkS94zpw_Oxp-e-am',

  BUCKET:      'article-thumbnails',
  PUBLIC_BASE: '/articles/',     // public article URL prefix

  LOGIN_PATH:  '/login.html',
  ADMIN_PATH:  '/admin.html',
  HOME_PATH:   '/',
};

/* Create the shared Supabase client as soon as the SDK is ready. */
if (window.supabase && window.GW_CONFIG) {
  window.db = window.supabase.createClient(
    window.GW_CONFIG.SUPABASE_URL,
    window.GW_CONFIG.SUPABASE_ANON_KEY
  );
}
