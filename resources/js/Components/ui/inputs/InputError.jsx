import Text from '@/Components/ui/text/Text';

/** Small error message shown under a form field. Renders nothing when there is no message. */
export default function InputError({ message, className = '', ...rest }) {
    if (!message) return null;

    return (
        <Text as="p" size="sm" weight="medium" color="danger" className={className} {...rest}>
            {message}
        </Text>
    );
}
