import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import PrivacyPolicyPage from './PrivacyPolicyPage';

const ECRAN_PRECEDENT = 'écran précédent';

function renderPage(initialEntries) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/origine" element={<p>{ECRAN_PRECEDENT}</p>} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('PrivacyPolicyPage (ML-165)', () => {
  it('revient à la page précédente quand un historique existe', () => {
    renderPage(['/origine', { pathname: '/privacy-policy', key: 'suivante' }]);

    fireEvent.click(screen.getByRole('button', { name: 'Revenir à la page précédente' }));

    expect(screen.getByText(ECRAN_PRECEDENT)).toBeInTheDocument();
  });

  it('propose un repli quand la page est la première de l’onglet', () => {
    renderPage(['/privacy-policy']);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Aller à l’accueil MedLink' })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('affiche l’adresse de contact réelle', () => {
    renderPage(['/privacy-policy']);

    expect(screen.getByRole('link', { name: 'medlink-app@protonmail.com' })).toHaveAttribute(
      'href',
      'mailto:medlink-app@protonmail.com',
    );
  });
});
