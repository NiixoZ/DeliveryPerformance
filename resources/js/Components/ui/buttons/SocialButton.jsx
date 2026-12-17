import cn from '@/Components/ui/utils/cn';

import AppleLogo from '@assets/svg/logo/social/apple.svg';
import DiscordLogo from '@assets/svg/logo/social/discord.svg';
import GithubLogo from '@assets/svg/logo/social/github.svg';
import GoogleLogo from '@assets/svg/logo/social/google.svg';
import InstagramLogo from '@assets/svg/logo/social/instagram.svg';
import TiktokLogo from '@assets/svg/logo/social/tiktok.svg';
import TwitterLogo from '@assets/svg/logo/social/twitter.svg';
import YoutubeLogo from '@assets/svg/logo/social/youtube.svg';

/**
 * Brand catalog. `bg`/`text` carry each provider's official palette; `google`
 * stays theme-aware (surface + ink) since its mark is multi-color and reads on
 * both light and dark. Add a provider by dropping its SVG in
 * `resources/assets/svg/logo/social/` and adding a row here.
 */
const PROVIDERS = {
    apple: { label: 'Apple', Logo: AppleLogo, bg: 'bg-black', text: 'text-white' },
    discord: { label: 'Discord', Logo: DiscordLogo, bg: 'bg-[#5865F2]', text: 'text-white' },
    github: { label: 'GitHub', Logo: GithubLogo, bg: 'bg-[#24292e]', text: 'text-white' },
    google: { label: 'Google', Logo: GoogleLogo, bg: 'bg-card', text: 'text-ink' },
    instagram: {
        label: 'Instagram',
        Logo: InstagramLogo,
        bg: 'bg-[radial-gradient(circle_at_30%_107%,#fd5_0%,#fd5_10%,#ff543e_50%,#c837ab_75%,#3771c8_100%)]',
        text: 'text-white',
    },
    tiktok: { label: 'TikTok', Logo: TiktokLogo, bg: 'bg-black', text: 'text-white' },
    twitter: { label: 'X', Logo: TwitterLogo, bg: 'bg-black', text: 'text-white' },
    youtube: { label: 'Youtube', Logo: YoutubeLogo, bg: 'bg-[#FF0033]', text: 'text-white' },
};

const SIZES = {
    sm: 'px-[18px] py-[10px] text-[15px]',
    md: 'px-[22px] py-[14px] text-[17px]',
    lg: 'px-[28px] py-[18px] text-[19px]',
};

/**
 * A single social / OAuth provider button, styled to the Solaris system.
 * Renders a `<button>` by default; pass `as="a"` (with `href`) for the OAuth
 * redirect link. `iconOnly` drops the label, `square` swaps the pill for a
 * soft-rounded square.
 */
export default function SocialButton({
    as: Tag = 'button',
    provider = 'google',
    label,
    size = 'md',
    iconOnly = false,
    disabled = false,
    className,
    square = false,
    ...props
}) {
    const p = PROVIDERS[provider] ?? PROVIDERS.google;
    const isButton = Tag === 'button';

    return (
        <Tag
            disabled={isButton ? disabled : undefined}
            aria-disabled={!isButton && disabled ? true : undefined}
            data-cursor
            className={cn(
                'inline-flex items-center justify-center gap-2.5',
                'font-display font-bold tracking-[0.01em] rounded-full border border-line',
                'cursor-pointer whitespace-nowrap no-underline select-none outline-none',
                'shadow-warm transition-[transform,box-shadow] duration-150 ease-out',
                !disabled && 'hover:-translate-y-0.5 active:translate-y-0',
                // Prop-based (not the `disabled:` variant) so it also applies to as="a",
                // which can't carry the HTML disabled attribute.
                disabled && 'opacity-45 pointer-events-none grayscale',
                p.bg,
                p.text,
                iconOnly ? 'p-3' : (SIZES[size] ?? SIZES.md),
                square && '!rounded-[12px]',
                className,
            )}
            {...props}
        >
            <img width={20} height={20} src={p.Logo} alt="" aria-hidden="true" />
            {!iconOnly && <span>{label ?? p.label}</span>}
        </Tag>
    );
}
