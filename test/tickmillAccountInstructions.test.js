import test from "node:test";
import assert from "node:assert/strict";
import { guideSections } from "../src/content.js";

const account = guideSections.find((section) => section.slug === "tickmill-account");

test("Tickmill account guide explains self-set trading password before confirmation", () => {
  assert.ok(account, "trading account guide must exist");
  const titles = account.steps.map((step) => step.title);
  const passwordStep = titles.findIndex((title) => title.includes("пароль торгового счёта"));
  const confirmation = titles.findIndex((title) => title.includes("Подтвердите открытие"));
  assert.ok(passwordStep >= 0, "password creation step is present");
  assert.ok(confirmation > passwordStep, "confirmation follows password creation");

  const text = [account.lead, ...account.steps.map((step) => step.text)].join("\n");
  for (const expected of [
    "12 до 128 символов", "[a-z]", "[A-Z]", "[0-9]",
    "специальный символ", "Имя клиента", "проверка безопасности",
    "«Торговый счёт создан»", "«Сервер»",
    "готовый пароль по электронной почте не приходит",
  ]) {
    assert.ok(text.includes(expected), `Required guide detail missing: ${expected}`);
  }
});

test("Tickmill guide retains existing trading account settings and screenshots", () => {
  const text = account.steps.map((step) => step.text).join(" ");
  for (const setting of ["MT5", "USD", "Raw", "1:100"]) {
    assert.ok(text.includes(setting), `Existing setting missing: ${setting}`);
  }
  assert.deepEqual(account.images.map((image) => image.src), ["reg11", "reg12"]);
  assert.ok(guideSections.some((section) => section.slug === "tickmill-conversion"));
});
