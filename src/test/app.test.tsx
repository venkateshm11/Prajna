import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { LearningProvider } from '../context/LearningContext';
import { AppRoutes } from '../App';
import { clearAllUserData } from '../lib/db';

function renderAt(initialRoute: string) {
  return render(
    <LearningProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </LearningProvider>
  );
}

describe('Prajna End-to-End UI Flows', () => {
  beforeEach(async () => {
    await clearAllUserData();
    document.documentElement.classList.remove('dark');
  });

  it('renders Dashboard, bottom YouTube-style navigation, and subject progress grid', async () => {
    renderAt('/');
    expect(await screen.findByText(/Unified Study Library Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Subject-Wise Syllabus Progress/i)).toBeInTheDocument();
    const bottomNav = screen.getByRole('navigation', { name: /Bottom navigation/i });
    expect(bottomNav).toBeInTheDocument();
    expect(bottomNav).toHaveTextContent(/Home/i);
    expect(bottomNav).toHaveTextContent(/Subjects/i);
    expect(bottomNav).toHaveTextContent(/Practice/i);
    expect(bottomNav).toHaveTextContent(/Revision/i);
  });

  it('loads Topic Reader, updates completion, bookmarks, highlights, and saves personal note', async () => {
    renderAt('/subjects/polity/topics/pol-preamble-basic-structure');

    expect(
      await screen.findByRole('heading', {
        name: /Preamble, Salient Features & Basic Structure Doctrine/i,
      })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mark as Completed/i }));
    expect(await screen.findByRole('button', { name: /Completed \(Toggle\)/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Bookmark Topic/i }));
    expect(await screen.findByRole('button', { name: /Bookmarked Topic/i })).toBeInTheDocument();

    const highlightBtns = screen.getAllByRole('button', { name: /Highlight Paragraph/i });
    fireEvent.click(highlightBtns[0]);
    expect(await screen.findByText(/Highlights \(1\)/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Personal note title/i), {
      target: { value: 'Key Case' },
    });
    fireEvent.change(screen.getByLabelText(/Personal note content/i), {
      target: { value: 'Kesavananda Bharati 1973' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Add Note/i }));

    expect(await screen.findByText(/Personal Notes \(1\)/i)).toBeInTheDocument();
    expect(screen.getByText('Key Case')).toBeInTheDocument();
    const matches = await screen.findAllByText('Kesavananda Bharati 1973');
    expect(matches.length).toBeGreaterThanOrEqual(1);
  });

  it('scores Practice MCQs and displays detailed explanation', async () => {
    renderAt('/practice/bank-digital-payments');

    expect(await screen.findByText(/Practice MCQs: Digital Payment Systems/i)).toBeInTheDocument();

    const optionBtn = screen.getByRole('button', { name: /₹2,00,000; December 2020/i });
    fireEvent.click(optionBtn);

    expect(await screen.findByText(/Correct!/i)).toBeInTheDocument();
    expect(screen.getByText(/minimum transaction value of ₹2,00,000/i)).toBeInTheDocument();
  });

  it('renders Syllabus Coverage Registry & Gap Report on Progress page', async () => {
    renderAt('/progress');

    fireEvent.click(screen.getByRole('button', { name: /Syllabus Registry & Coverage Report/i }));
    expect(
      await screen.findByText(/Automated Syllabus Completeness & Integrity Report/i)
    ).toBeInTheDocument();
  });

  it('filters global search results from Search page', async () => {
    renderAt('/search');
    const input = await screen.findByLabelText(/Search study library/i);
    fireEvent.change(input, { target: { value: 'Basel III' } });
    expect(
      await screen.findByText(/Non-Performing Assets \(NPAs\), Asset Classification, IBC & Basel III Capital Norms/i)
    ).toBeInTheDocument();
  });

  it('toggles dark mode from Settings page', async () => {
    renderAt('/settings');

    fireEvent.click(await screen.findByRole('button', { name: /^dark$/i }));
    await waitFor(() => {
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
  });
});
