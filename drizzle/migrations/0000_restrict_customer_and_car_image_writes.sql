DROP POLICY IF EXISTS "Anyone can sign up" ON public.customers;
REVOKE INSERT ON public.customers FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.customers TO service_role;
DROP POLICY IF EXISTS "Anyone can upload car images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can update car images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can delete car images" ON storage.objects;