const TechBadge = ({
  label,
  variant = "primary",
  size = "sm",
}: {
  label: string;
  variant?: "primary" | "secondary" | "muted";
  size?: "sm" | "lg";
}) => {
  const styles = {
    primary: "border-primary/25 text-primary bg-primary/10 hover:bg-primary/20 hover:border-primary/50",
    secondary: "border-secondary/25 text-secondary bg-secondary/10 hover:bg-secondary/20 hover:border-secondary/50",
    muted: "border-border text-muted-foreground bg-muted/50 hover:bg-muted",
  };
  const sizes = { sm: "px-3 py-1 text-xs", lg: "px-5 py-2.5 text-sm whitespace-nowrap" };
  return (
    <span className={`inline-block rounded-full font-medium border transition-colors ${sizes[size]} ${styles[variant]}`}>
      {label}
    </span>
  );
};

export default TechBadge;
