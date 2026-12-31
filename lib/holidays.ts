type AngolaHoliday = {
  date: string;
  name: string;
  type: string;
};

type OpeningStatus = {
  isOpen: boolean;
  holiday: AngolaHoliday | null;
  weekday: number;
  minutes: number;
  closesAt: string | null;
};

const MONTH_NAMES = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const WEEKDAY_NUMBERS: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

// Horário de atendimento (minutos desde a meia-noite)
export const OPENING_HOURS = {
  weekdays: { start: 7 * 60 + 30, end: 17 * 60 },
  saturday: { start: 7 * 60 + 30, end: 13 * 60 },
};

function padDate(value: number | string): string {
  return String(value).padStart(2, "0");
}

function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${padDate(month)}-${padDate(day)}`;
}

function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function addUtcDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

function getWeekdayNumber(shortName: string): number {
  return WEEKDAY_NUMBERS[shortName] ?? 0;
}

export function getAngolaHoliday(dateKey: string): AngolaHoliday | null {
  const year = Number(dateKey.slice(0, 4));
  const easter = getEasterSunday(year);
  const [monthName, dayName] = dateKey.slice(5).split("-");
  const monthNames = MONTH_NAMES;
  const dateLabel = `${Number(dayName)} ${monthNames[Number(monthName) - 1]}`;

  const fixedHolidays: Array<[number, number, string, string]> = [
    [1, 1, "Ano Novo", "Feriado nacional e internacional"],
    [2, 4, "Dia dos Mártires da Colonização", "Feriado nacional"],
    [3, 8, "Dia da Mulher", "Feriado nacional e internacional"],
    [4, 4, "Dia da Paz", "Feriado nacional"],
    [4, 5, "Fundação da vIRos Lab's", "Aniversário da empresa"],
    [5, 1, "Dia do Trabalhador", "Feriado nacional e internacional"],
    [6, 1, "Dia Mundial da Criança", "Feriado internacional"],
    [7, 25, "Dia da Criança Africana", "Feriado internacional"],
    [9, 17, "Dia dos Heróis", "Feriado nacional"],
    [11, 2, "Dia dos Fiéis Defuntos", "Feriado nacional"],
    [11, 11, "Dia da Independência", "Feriado nacional"],
    [12, 25, "Natal e Dia da Família", "Feriado nacional e internacional"],
  ];

  const easterHolidays: Array<[Date, string]> = [
    [addUtcDays(easter, -2), "Sexta-feira Santa"],
    [easter, "Domingo de Páscoa"],
    [addUtcDays(easter, -48), "Carnaval"],
  ];

  for (const [month, day, name, type] of fixedHolidays) {
    if (dateKey === toDateKey(year, month, day)) {
      return { date: dateLabel, name, type };
    }
  }

  for (const [date, name] of easterHolidays) {
    if (
      dateKey ===
      toDateKey(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())
    ) {
      return { date: dateLabel, name, type: "Feriado nacional" };
    }
  }

  return null;
}

export function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function getOpeningHoursSpecification() {
  return [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: formatMinutes(OPENING_HOURS.weekdays.start),
      closes: formatMinutes(OPENING_HOURS.weekdays.end),
    },
    {
      dayOfWeek: "Saturday",
      opens: formatMinutes(OPENING_HOURS.saturday.start),
      closes: formatMinutes(OPENING_HOURS.saturday.end),
    },
  ];
}

export function getCurrentOpeningStatus(): OpeningStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Luanda",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value] as const),
  );

  const dateKey = `${values.year}-${values.month}-${values.day}`;
  const minutes = Number(values.hour) * 60 + Number(values.minute);
  const holiday = getAngolaHoliday(dateKey);
  const weekday = getWeekdayNumber(values.weekday);

  let isOpen = false;
  let closesAt: string | null = null;

  if (!holiday && weekday >= 1 && weekday <= 5) {
    isOpen =
      minutes >= OPENING_HOURS.weekdays.start && minutes < OPENING_HOURS.weekdays.end;
    closesAt = formatMinutes(OPENING_HOURS.weekdays.end);
  } else if (!holiday && weekday === 6) {
    isOpen = minutes >= OPENING_HOURS.saturday.start && minutes < OPENING_HOURS.saturday.end;
    closesAt = formatMinutes(OPENING_HOURS.saturday.end);
  }

  return { isOpen, holiday, weekday, minutes, closesAt };
}
