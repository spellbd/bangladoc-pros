
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from '@/App';
import { mockOffice } from '../mocks/officeMock';

// Mock child components to isolate App logic
vi.mock('@/components/Dashboard', () => ({
  default: ({ setActiveView }) => <div data-testid="dashboard"><button onClick={() => setActiveView('spell')}>Go to Spell</button></div>,
}));
vi.mock('@/components/SpellCheckerPanel', () => ({
  default: () => <div data-testid="spell-panel">Spell Panel</div>,
}));
vi.mock('@/components/StructuralPanel', () => ({
  default: () => <div data-testid="structure-panel">Structure Panel</div>,
}));
vi.mock('@/components/SettingsPanel', () => ({
  default: () => <div data-testid="settings-panel">Settings Panel</div>,
}));

describe('App', () => {
  beforeEach(() => {
    mockOffice();
    // Mock online status
    Object.defineProperty(navigator, 'onLine', {
        value: true,
        configurable: true,
    });
  });

  it('renders the Dashboard view by default', () => {
    render(<App />);
    expect(screen.getByTestId('dashboard')).toBeInTheDocument();
    expect(screen.getByText('BanglaDoc Pro')).toBeInTheDocument();
  });

  it('navigates to the Spelling panel when the nav button is clicked', async () => {
    render(<App />);
    const spellNavButton = screen.getByRole('button', { name: /Spelling/i });
    fireEvent.click(spellNavButton);
    expect(await screen.findByTestId('spell-panel')).toBeInTheDocument();
    expect(screen.queryByTestId('dashboard')).not.toBeInTheDocument();
  });

  it('navigates to the Structure panel when the nav button is clicked', async () => {
    render(<App />);
    const structureNavButton = screen.getByRole('button', { name: /Structure/i });
    fireEvent.click(structureNavButton);
    expect(await screen.findByTestId('structure-panel')).toBeInTheDocument();
  });
  
  it('navigates to the Settings panel when the nav button is clicked', async () => {
    render(<App />);
    const settingsNavButton = screen.getByRole('button', { name: /Settings/i });
    fireEvent.click(settingsNavButton);
    expect(await screen.findByTestId('settings-panel')).toBeInTheDocument();
  });
  
  it('navigates back to the Home/Dashboard panel', async () => {
    render(<App />);
    // Go to another panel first
    fireEvent.click(screen.getByRole('button', { name: /Settings/i }));
    expect(await screen.findByTestId('settings-panel')).toBeInTheDocument();
    
    // Go back home
    fireEvent.click(screen.getByRole('button', { name: /Home/i }));
    expect(await screen.findByTestId('dashboard')).toBeInTheDocument();
  });
});
