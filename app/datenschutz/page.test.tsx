/// <reference types="vitest" />
import { render, screen } from '@testing-library/react';
import Datenschutz from './page';

describe('Datenschutz page', () => {
  it('covers hosting, contact, the registration form, the map and fonts', () => {
    render(<Datenschutz />);
    for (const name of [
      'Hosting',
      'Kontakt per E-Mail oder Telefon',
      'Anmeldeformular Klein-Montmartre',
      'Google Maps',
      'Schriftarten',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeVisible();
    }
  });

  it('names the email service and links to the Google privacy policy', () => {
    render(<Datenschutz />);
    expect(screen.getByText(/Plus Five Five, Inc\./)).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'https://policies.google.com/privacy' })
    ).toHaveAttribute('href', 'https://policies.google.com/privacy');
  });
});
