type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const baseClass = 'rounded-xl px-4 py-2 font-semibold transition';
  const variantClass = variant === 'primary' ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-slate-200 text-slate-900 hover:bg-slate-300';

  return <button className={`${baseClass} ${variantClass} ${className}`.trim()} {...props} />;
}