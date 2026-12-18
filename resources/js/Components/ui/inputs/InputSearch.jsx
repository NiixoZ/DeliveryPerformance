import { forwardRef } from 'react';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import IconField from '@/Components/ui/inputs/IconField';
import Button from '@/Components/ui/buttons/Button';
import cn from '@/Components/ui/utils/cn';

/**
 * Search field with a leading icon and an attached "Rechercher" button.
 * Pass 'onSearch' to handle the submit; omit 'buttonLabel' to hide the button
 * and use it as a plain live-search field instead.
 */
const InputSearch = forwardRef(function InputSearch({ error = false, onSearch, buttonLabel = 'Rechercher', className, ...rest }, ref) {
    return (
        <div className={cn('flex gap-2', className)}>
            <IconField icon={<HiMagnifyingGlass />} error={error} className="flex-1" inputProps={{ type: 'search', ref, ...rest }} />
            {buttonLabel && (
                <Button type="button" size="md" variant="primary" onClick={onSearch} className="flex-none">
                    {buttonLabel}
                </Button>
            )}
        </div>
    );
});

export default InputSearch;
