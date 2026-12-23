import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Wishlist from './Wishlist';
import en from '@/i18n/en.json';

const mocks = vi.hoisted(() => ({ insert: vi.fn(), items: [] as unknown[] }));
vi.mock('@/hooks/useAuthGuard', () => ({ useAuthGuard: () => ({ user: { id: 'user' }, isAuthenticated: true, loading: false }) }));
vi.mock('@/i18n', () => ({ useI18n: () => ({ t: (key: string) => key.split('.').reduce((value, part) => value?.[part], en as any) || key }) }));
vi.mock('@tanstack/react-query', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@tanstack/react-query')>();
  return { ...actual, useQuery: ({ queryKey }: { queryKey: string[] }) => ({
    isLoading: false,
    data: queryKey[0] === 'wishlists' ? [{ id: 'list', title: 'My list', event_id: 'event' }]
      : queryKey[0] === 'wishlist-items' ? mocks.items : [],
  }) };
});
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: (table: string) => table === 'participants'
  ? { select: () => ({ eq: () => ({ single: async () => ({ data: { id: 'participant' }, error: null }) }) }) }
  : { insert: mocks.insert } } }));
vi.mock('@/components/ui/select', () => ({
  Select: ({ children, onValueChange }: any) => <div><button onClick={() => onValueChange('list')}>Choose test list</button>{children}</div>,
  SelectTrigger: ({ children }: any) => <div>{children}</div>,
  SelectValue: () => null,
  SelectContent: () => null,
  SelectItem: () => null,
}));

function openManualDialog() {
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}><Wishlist /></QueryClientProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Choose test list' }));
  fireEvent.click(screen.getByRole('button', { name: /^Add manually$/ }));
}

describe('manual wishlist popup', () => {
  beforeEach(() => {
    cleanup();
    mocks.items = [];
    mocks.insert.mockReset().mockResolvedValue({ error: null });
  });
  it('saves title and entry notes without a URL from an empty wishlist', async () => {
    openManualDialog();
    expect(screen.getByRole('dialog')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Add to list' })).toBeDisabled();
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Scarf' } });
    fireEvent.change(screen.getByLabelText('Notes (optional)'), { target: { value: ' Blue please ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add to list' }));
    await waitFor(() => expect(mocks.insert).toHaveBeenCalledWith(expect.objectContaining({ title: 'Scarf', notes: 'Blue please', raw_url: null, affiliate_url: null, wishlist_id: 'list', event_id: 'event' })));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });
  it('opens the same popup from a populated wishlist', () => {
    mocks.items = [{ id: 'item', title: 'Existing gift', wishlist_id: 'list', notes: null }];
    openManualDialog();
    expect(screen.getByRole('dialog')).toBeVisible();
    expect(screen.getByLabelText('Notes (optional)')).toBeVisible();
  });
  it('retains entered values and stays open when saving fails', async () => {
    mocks.insert.mockResolvedValue({ error: { message: 'Save failed' } });
    openManualDialog();
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Scarf' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add to list' }));
    await waitFor(() => expect(mocks.insert).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Add to list' })).toBeEnabled());
    expect(screen.getByRole('dialog')).toBeVisible();
    expect(screen.getByLabelText('Title')).toHaveValue('Scarf');
  });
  it('clears the form when cancelled', () => {
    openManualDialog();
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Discarded' } });
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    fireEvent.click(screen.getByRole('button', { name: /^Add manually$/ }));
    expect(screen.getByLabelText('Title')).toHaveValue('');
  });
});