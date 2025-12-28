# Supabase Storage Setup Instructions

This project uses Supabase Storage to store brand logos and product images.

## Setting Up Storage Buckets

You need to create two storage buckets in your Supabase project:

### Option 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **Storage** in the left sidebar
3. Click **New bucket**
4. Create the following buckets:

   **Bucket 1: brands**

   - Name: `brands`
   - Public bucket: ✅ Yes
   - Click "Create bucket"

   **Bucket 2: products**

   - Name: `products`
   - Public bucket: ✅ Yes
   - Click "Create bucket"

5. Configure policies for each bucket:
   - Click on the bucket name
   - Go to **Policies** tab
   - Click **New policy**
   - Select the following policies:
     - ✅ SELECT (Public can view)
     - ✅ INSERT (Authenticated users can upload)
     - ✅ UPDATE (Authenticated users can update)
     - ✅ DELETE (Authenticated users can delete)

### Option 2: Using SQL Migration

Alternatively, you can run the migration file:

1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase/migrations/20251228_storage_buckets.sql`
3. Paste and run the SQL

### Option 3: Using Supabase CLI

If you have Supabase CLI installed:

```bash
# Link your project
supabase link --project-ref your-project-ref

# Push migrations
supabase db push
```

## Verifying Setup

After setup, you should see:

- Two buckets: `brands` and `products` in Storage
- Both buckets should be marked as "Public"
- Policies should allow public viewing and authenticated uploads

## Usage

The app will automatically:

- Upload brand logos to `brands/logos/` folder
- Upload product images to `products/images/` folder
- Generate unique filenames for each upload
- Validate file types (images only) and size (max 5MB)
- Store public URLs in the database

## Troubleshooting

If uploads fail:

1. Check that buckets exist and are public
2. Verify that storage policies are set correctly
3. Ensure you're logged in as admin when uploading
4. Check browser console for detailed error messages
