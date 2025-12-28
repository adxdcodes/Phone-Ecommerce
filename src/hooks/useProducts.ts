import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Product {
  id: string;
  name: string;
  brand_id: string | null;
  price: number;
  original_price: number | null;
  image: string | null;
  images: string[] | null;
  storage: string | null;
  color: string | null;
  rating: number;
  reviews: number;
  description: string | null;
  specifications: Record<string, string>;
  features: string[] | null;
  is_new: boolean;
  is_deal: boolean;
  discount: number | null;
  created_at: string;
  updated_at: string;
  brand?: Brand;
}

export interface Brand {
  id: string;
  name: string;
  logo: string | null;
  description: string | null;
  product_count: number;
  created_at: string;
  updated_at: string;
}

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, brand:brands(*)')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Product[];
    },
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['products', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, brand:brands(*)')
        .eq('id', id)
        .maybeSingle();
      
      if (error) throw error;
      return data as Product | null;
    },
    enabled: !!id,
  });
};

export const useProductsByBrand = (brandId: string) => {
  return useQuery({
    queryKey: ['products', 'brand', brandId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, brand:brands(*)')
        .eq('brand_id', brandId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Product[];
    },
    enabled: !!brandId,
  });
};

export const useNewProducts = () => {
  return useQuery({
    queryKey: ['products', 'new'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, brand:brands(*)')
        .eq('is_new', true)
        .order('created_at', { ascending: false })
        .limit(8);
      
      if (error) throw error;
      return data as Product[];
    },
  });
};

export const useDealProducts = () => {
  return useQuery({
    queryKey: ['products', 'deals'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, brand:brands(*)')
        .eq('is_deal', true)
        .order('created_at', { ascending: false })
        .limit(8);
      
      if (error) throw error;
      return data as Product[];
    },
  });
};

export const useFeaturedProducts = () => {
  return useQuery({
    queryKey: ['products', 'featured'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, brand:brands(*)')
        .order('rating', { ascending: false })
        .limit(8);
      
      if (error) throw error;
      return data as Product[];
    },
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (product: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'brand'>) => {
      const { data, error } = await supabase
        .from('products')
        .insert(product)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...product }: Partial<Product> & { id: string }) => {
      const { data, error } = await supabase
        .from('products')
        .update(product)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    },
  });
};
