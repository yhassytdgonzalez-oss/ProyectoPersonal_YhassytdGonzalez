import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

export type Movement = {
  id: string;
  user_id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  created_at: string;
};

type MovementsContextType = {
  movements: Movement[];
  balance: number;
  isLoading: boolean;
  addMovement: (type: 'income' | 'expense', amount: string, category: string) => Promise<void>;
  refreshMovements: () => Promise<void>;
};

const MovementsContext = createContext<MovementsContextType | undefined>(undefined);

export function MovementsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth(); 
  const [movements, setMovements] = useState<Movement[]>([]);
  const [balance, setBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMovements = useCallback(async () => {
    if (!user) return;
    
    setIsLoading(true);
    const { data, error } = await supabase
      .from('movements')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setMovements(data);
      const total = data.reduce((acc, mov) => {
        return mov.type === 'income' 
          ? acc + Number(mov.amount) 
          : acc - Number(mov.amount);
      }, 0);
      setBalance(total);
    }
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    fetchMovements();
  }, [fetchMovements]);

  const addMovement = async (type: 'income' | 'expense', amount: string, category: string) => {
    if (!user) return;

    const { error } = await supabase.from('movements').insert({
      user_id: user.id,
      type,
      amount: Number(amount),
      category,
    });

    if (error) throw error;
    await fetchMovements();
  };

  return (
    <MovementsContext.Provider value={{ movements, balance, isLoading, addMovement, refreshMovements: fetchMovements }}>
      {children}
    </MovementsContext.Provider>
  );
}

export const useMovements = () => {
  const context = useContext(MovementsContext);
  if (!context) throw new Error('useMovements debe usarse dentro de MovementsProvider');
  return context;
};