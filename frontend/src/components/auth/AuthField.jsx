import { useState } from 'react';
import { IconEye, IconEyeOff } from './AuthIcons';

/**
 * Reusable dark cybernetic input field matching the SPOT Stitch auth prototypes.
 */
export default function AuthField({
  id,
  label,
  labelIcon,
  rightMeta,
  leftIcon,
  rightSlot,
  type = 'text',
  rounded = 'rounded-xl',
  accent = 'cyan',
  className = '',
  inputClassName = '',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const focusClass =
    accent === 'violet'
      ? 'group-focus-within:text-violet-300 focus:border-brand-violet/60 focus:ring-brand-violet/20'
      : 'group-focus-within:text-brand-cyan focus:border-brand-cyan/60 focus:ring-brand-cyan/20';

  const iconFocusColor =
    accent === 'violet' ? 'group-focus-within:text-violet-300' : 'group-focus-within:text-brand-cyan';

  return (
    <div className={`space-y-1.5 text-left ${className}`}>
      {(label || rightMeta) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={id}
              className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#c9c4d8]"
            >
              {labelIcon}
              <span>{label}</span>
            </label>
          )}
          {rightMeta}
        </div>
      )}

      <div className="group relative flex items-center">
        {leftIcon && (
          <span
            className={`pointer-events-none absolute left-3.5 text-[#8f8a9f] transition-colors duration-200 ${iconFocusColor}`}
          >
            {leftIcon}
          </span>
        )}

        <input
          id={id}
          type={resolvedType}
          className={[
            'w-full border border-white/[0.06] bg-[#1d1c22]/85 py-3 text-sm text-[#e7e4ef] shadow-inner placeholder:text-[#6f6b7d]',
            'transition-all duration-200 hover:bg-[#23222a]/90 focus:bg-[#262530] focus:outline-none focus:ring-2',
            rounded,
            leftIcon ? 'pl-11' : 'pl-4',
            isPassword || rightSlot ? 'pr-11' : 'pr-4',
            focusClass,
            inputClassName,
          ].join(' ')}
          {...props}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#9c97ab] transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
          >
            {showPassword ? <IconEyeOff /> : <IconEye />}
          </button>
        ) : (
          rightSlot && <div className="absolute right-3.5 flex items-center">{rightSlot}</div>
        )}
      </div>
    </div>
  );
}
