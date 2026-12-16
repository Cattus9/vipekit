# Vipekit content and Supabase

Collection reads published rows from `public.collection_links`. Docs and Showcase read published rows from `public.site_entries`. Admin access uses Supabase email and password plus an explicit Supabase Auth user ID in `public.vipekit_admins`. Visitors can only read published entries.

1. Apply the migrations in `supabase/migrations` to the intended Supabase project. If earlier migrations were already applied manually, run only the outstanding migration in the SQL Editor or reconcile the migration history before using `supabase db push`.
2. Set the project URL and publishable key in `.env.local` using `.env.example`, and restart the application. Keep service-role credentials out of public environment variables.
3. Create or identify your account under **Authentication → Users**. Use its UUID in the SQL Editor to grant access.

   ```sql
   insert into public.vipekit_admins (user_id)
   values ('<YOUR_AUTH_USER_UUID>'::uuid)
   on conflict (user_id) do nothing;
   ```

4. Open `/login` directly and sign in. In Admin, create a draft, then check **Published** and save to make it visible on its public page. Docs and Showcase body content renders as plain text and can include an optional external link field.

To revoke access, remove that UUID from `public.vipekit_admins`. The next admin request checks the database membership again.
