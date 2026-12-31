export type AppRoute = {
  path: string;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
};

export const APP_ROUTES: AppRoute[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
];
