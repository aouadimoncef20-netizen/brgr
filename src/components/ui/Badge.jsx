const Badge = ({ children, color = "bg-secondary-container", className = "" }) => {
  return <span className={`px-unit py-1 rounded-full font-label-lg text-[14px] shadow-md ${color} ${className}`}>{children}</span>;
};

export default Badge;
