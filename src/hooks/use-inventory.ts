import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Painting } from '@/data/paintings';

export function useInventory() {
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInventory() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('paintings')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        
        // Map database fields to application interface if necessary
        const mappedData = (data || []).map(item => ({
          ...item,
          image: item.image_url // Assuming DB uses image_url
        })) as Painting[];

        setPaintings(mappedData);
      } catch (err: any) {
        setError(err.message);
        console.error('Error fetching inventory:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchInventory();

    // Set up Realtime subscription
    const channel = supabase
      .channel('inventory_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'paintings' }, 
        () => {
          fetchInventory(); // Re-fetch on change
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { paintings, loading, error };
}
