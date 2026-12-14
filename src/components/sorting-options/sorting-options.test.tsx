import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SortingOptions from './sorting-options';
import { SortType } from '../../const';

describe('SortingOptions', () => {
  it('should render current sort label', () => {
    render(<SortingOptions currentSort={SortType.Popular} onSortChange={vi.fn()} />);
    expect(screen.getByText('Sort by')).toBeInTheDocument();
  });

  it('should call onSortChange when option clicked', async () => {
    const onSortChange = vi.fn();
    const user = userEvent.setup();
    render(<SortingOptions currentSort={SortType.Popular} onSortChange={onSortChange} />);

    await user.click(screen.getByText('Price: low to high'));
    expect(onSortChange).toHaveBeenCalledWith(SortType.PriceLowToHigh);
  });
});
