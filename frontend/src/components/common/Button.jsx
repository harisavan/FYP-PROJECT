import { Link } from 'react-router-dom';

const BASE =
  'inline-flex items-center justify-center font-semibold transition-all duration-200 ' +
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-black ' +
  'disabled:cursor-not-allowed disabled:opacity-50';

const VARIANTS = {
  // Gradient call-to-action (blue to violet) with glow
  primary: 'rounded-lg bg-hero-cta px-7 py-3 text-sm tracking-wide text-white btn-hero-glow',
  // Glassy outline button
  glass:
    'rounded-lg border border-white/20 bg-white/[0.04] px-7 py-3 text-sm tracking-wide text-gray-200 ' +
    'hover:border-white/40 hover:bg-white/[0.08]',
  // Small pill used in the navbar
  nav:
    'rounded-full bg-gradient-to-r from-brand-blue to-brand-violet px-4 py-2 text-xs uppercase tracking-wider text-white ' +
    'shadow-[0_0_15px_rgba(123,92,255,0.4)] hover:shadow-[0_0_20px_rgba(123,92,255,0.7)]',
  // Plain text link style
  ghost: 'px-2 py-1 text-xs uppercase tracking-wider text-gray-300 hover:text-white',
};

/**
 * <Button to="/signup">  renders a router <Link>
 * <Button href="#x">     renders a normal <a>
 * <Button onClick={..}>  renders a <button>
 */
export default function Button({ variant = 'primary', to, href, className = '', children, ...rest }) {
  const classes = `${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}