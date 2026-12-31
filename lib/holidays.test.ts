import { describe, expect, it } from "vitest";
import {
  formatMinutes,
  getAngolaHoliday,
  getOpeningHoursSpecification,
} from "./holidays";

describe("getAngolaHoliday", () => {
  it("identifica o Ano Novo", () => {
    expect(getAngolaHoliday("2025-01-01")).toMatchObject({ name: "Ano Novo" });
  });

  it("identifica o Dia dos Mártires da Colonização (4 de fevereiro)", () => {
    expect(getAngolaHoliday("2025-02-04")).toMatchObject({
      name: "Dia dos Mártires da Colonização",
    });
  });

  it("identifica o Dia da Paz (4 de abril)", () => {
    expect(getAngolaHoliday("2025-04-04")).toMatchObject({ name: "Dia da Paz" });
  });

  it("identifica a Fundação da vIRos Lab's (5 de abril)", () => {
    expect(getAngolaHoliday("2025-04-05")).toMatchObject({
      name: "Fundação da vIRos Lab's",
    });
  });

  it("identifica o Domingo de Páscoa de 2025 (20 de abril)", () => {
    expect(getAngolaHoliday("2025-04-20")).toMatchObject({
      name: "Domingo de Páscoa",
    });
  });

  it("identifica a Sexta-feira Santa de 2025 (18 de abril)", () => {
    expect(getAngolaHoliday("2025-04-18")).toMatchObject({
      name: "Sexta-feira Santa",
    });
  });

  it("identifica o Carnaval de 2025 (3 de março)", () => {
    expect(getAngolaHoliday("2025-03-03")).toMatchObject({ name: "Carnaval" });
  });

  it("retorna null para datas sem feriado", () => {
    expect(getAngolaHoliday("2025-03-15")).toBeNull();
  });
});

describe("getOpeningHoursSpecification", () => {
  it("retorna o horário de segunda a sexta e o sábado", () => {
    const spec = getOpeningHoursSpecification();
    expect(spec[0]).toMatchObject({
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "17:00",
    });
    expect(spec[1]).toMatchObject({
      dayOfWeek: "Saturday",
      opens: "07:30",
      closes: "13:00",
    });
  });
});

describe("formatMinutes", () => {
  it("formata minutos desde a meia-noite", () => {
    expect(formatMinutes(7 * 60 + 30)).toBe("07:30");
    expect(formatMinutes(17 * 60)).toBe("17:00");
    expect(formatMinutes(13 * 60)).toBe("13:00");
  });
});
