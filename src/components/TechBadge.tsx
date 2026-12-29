const TechBadge = ({ label, variant = "primary" }: { label: string; variant?: "primary" | "secondary" | "muted" }) => {
  const styles = {
    primary: "border-primary/30 text-primary bg-primary/10 hover:bg-primary/20",
    secondary: "border-secondary/30 text-secondary bg-secondary/10 hover:bg-secondary/20",
    muted: "border-border text-muted-foreground bg-muted/50 hover:bg-muted",
  };
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border transition-colors ${styles[variant]}`}>
      {label}
    </span>
  );
};

export default TechBadge;
