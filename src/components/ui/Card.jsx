export default function Card({ children, className = '', as: Component = 'div' }) {
  return (
    <Component className={`rounded-[2rem] border border-blush/70 bg-white/80 shadow-[0_10px_28px_rgba(112,84,91,0.08)] ${className}`}>
      {children}
    </Component>
  );
}
