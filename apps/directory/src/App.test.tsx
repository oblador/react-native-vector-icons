import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import App from './App';
import IconFamilies from './generated/glyphmapIndex.json';

test('renders directory link', () => {
  render(<App />);
  const linkElement = screen.getByText(/react-native-vector-icons directory/i);
  expect(linkElement).toBeInTheDocument();
});

test('copies an icon name when its card is clicked', async () => {
  const writeText = jest.fn().mockResolvedValue(undefined);
  Object.assign(navigator, { clipboard: { writeText } });
  const family = Object.keys(IconFamilies).sort()[0];
  const name = Object.keys(IconFamilies[family as keyof typeof IconFamilies])[0];

  render(<App />);
  fireEvent.click(screen.getAllByTitle(`Copy "${name}"`)[0]);

  await waitFor(() => expect(writeText).toHaveBeenCalledWith(name));
  expect(await screen.findByText('Copied!')).toBeInTheDocument();
});
