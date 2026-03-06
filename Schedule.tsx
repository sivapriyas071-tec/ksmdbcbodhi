@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800;900&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 35 30% 97%;
    --foreground: 20 30% 12%;

    --card: 35 25% 95%;
    --card-foreground: 20 30% 12%;

    --popover: 35 30% 97%;
    --popover-foreground: 20 30% 12%;

    --primary: 24 85% 48%;
    --primary-foreground: 0 0% 100%;

    --secondary: 10 65% 38%;
    --secondary-foreground: 0 0% 100%;

    --muted: 35 20% 90%;
    --muted-foreground: 20 10% 45%;

    --accent: 45 90% 55%;
    --accent-foreground: 20 30% 12%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 30 20% 85%;
    --input: 30 20% 85%;
    --ring: 24 85% 48%;

    --radius: 0.5rem;

    --sidebar-background: 35 25% 95%;
    --sidebar-foreground: 20 30% 12%;
    --sidebar-primary: 24 85% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 35 20% 90%;
    --sidebar-accent-foreground: 20 30% 12%;
    --sidebar-border: 30 20% 85%;
    --sidebar-ring: 24 85% 48%;

    --font-heading: 'Playfair Display', serif;
    --font-body: 'Source Sans 3', sans-serif;

    --gradient-warm: linear-gradient(135deg, hsl(24 85% 48%), hsl(10 65% 38%));
    --gradient-gold: linear-gradient(135deg, hsl(45 90% 55%), hsl(35 80% 50%));
    --shadow-warm: 0 10px 40px -10px hsl(24 85% 48% / 0.25);
  }

  .dark {
    --background: 20 30% 8%;
    --foreground: 35 20% 92%;
    --card: 20 25% 12%;
    --card-foreground: 35 20% 92%;
    --popover: 20 25% 12%;
    --popover-foreground: 35 20% 92%;
    --primary: 24 85% 55%;
    --primary-foreground: 0 0% 100%;
    --secondary: 10 55% 45%;
    --secondary-foreground: 0 0% 100%;
    --muted: 20 15% 18%;
    --muted-foreground: 35 15% 60%;
    --accent: 45 80% 50%;
    --accent-foreground: 20 30% 12%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 20 15% 22%;
    --input: 20 15% 22%;
    --ring: 24 85% 55%;
    --sidebar-background: 20 25% 10%;
    --sidebar-foreground: 35 20% 92%;
    --sidebar-primary: 24 85% 55%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 20 15% 18%;
    --sidebar-accent-foreground: 35 20% 92%;
    --sidebar-border: 20 15% 22%;
    --sidebar-ring: 24 85% 55%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-family: var(--font-body);
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
  }
}

@layer components {
  .section-heading {
    @apply text-3xl md:text-4xl font-bold text-foreground tracking-tight;
    font-family: var(--font-heading);
  }

  .section-subheading {
    @apply text-lg text-muted-foreground max-w-2xl;
    font-family: var(--font-body);
  }

  .gradient-text {
    background: var(--gradient-warm);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .warm-card {
    @apply rounded-xl border bg-card p-6 shadow-sm transition-all duration-300;
  }

  .warm-card:hover {
    box-shadow: var(--shadow-warm);
    @apply -translate-y-1;
  }
}
