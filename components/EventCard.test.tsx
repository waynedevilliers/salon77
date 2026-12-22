/// <reference types="vitest" />
import { render, screen } from '@testing-library/react';
import EventCard from './EventCard';

const event = {
  title: 'Klein-Montmartre',
  date: 'Samstag, 8. Mai 2027',
  location: 'Salon77, Richard-Wagner-Straße 60, Würzburg',
  description: 'Kunsthandwerkermarkt im Hof.',
  image: '/images/test.jpg',
  buttonLink: '/veranstaltungen/klein-montmartre',
};

describe('EventCard', () => {
  it('shows title, date, location (no emoji) and a link to the event', () => {
    render(<EventCard {...event} />);
    expect(
      screen.getByRole('heading', { name: 'Klein-Montmartre' })
    ).toBeInTheDocument();
    expect(screen.getByText(event.date)).toBeInTheDocument();
    const location = screen.getByText(event.location);
    expect(location.parentElement).not.toHaveTextContent('\u{1F4CD}');
    expect(screen.getByRole('link', { name: 'Mehr Infos' })).toHaveAttribute(
      'href',
      '/veranstaltungen/klein-montmartre'
    );
  });

  it('says a date will follow when none is set', () => {
    render(<EventCard {...event} date="" />);
    expect(screen.getByText('Termin folgt in Kürze')).toBeInTheDocument();
  });
});
