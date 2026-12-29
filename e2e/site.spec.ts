import { expect, test, type Page } from "@playwright/test";

const responder = (page: Page, resposta: string) => page.locator(".perguntas .chip", { hasText: resposta }).click();
const card = (page: Page, id: string) => page.locator(`#beneficio-${id}`);

let erros: string[];
test.beforeEach(({ page }) => {
  erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
});
test.afterEach(() => expect(erros).toEqual([]));

test("idade e curso filtram a lista e ficam salvos", async ({ page }) => {
  await page.goto("/");
  await responder(page, "13 a 17");
  await expect(card(page, "azure")).toHaveCount(0);
  await expect(card(page, "azure-13-17")).toHaveCount(1);
  await responder(page, "Curso livre");
  await expect(card(page, "student-pack")).toHaveCount(0);
  await page.reload();
  await expect(card(page, "student-pack")).toHaveCount(0);
  await expect(page.locator("#comecar")).toContainText("Campus Program");
});

test("busca ignora acentos e maiúsculas", async ({ page }) => {
  await page.goto("/");
  await page.fill("#busca", "CODEDEX");
  await expect(page.locator(".beneficio")).toHaveCount(1);
});

test("resgate mostra o prazo, gera lembrete e pode ser desfeito", async ({ page }) => {
  await page.goto("/");
  const datacamp = card(page, "datacamp");
  await datacamp.getByRole("button", { name: "Já resgatei" }).click();
  await expect(datacamp).toContainText(/faltam \d+ dias/);
  const download = page.waitForEvent("download");
  await datacamp.getByRole("button", { name: "Outra agenda" }).click();
  expect((await download).suggestedFilename()).toBe("lembrete-datacamp.ics");
  await page.reload();
  await expect(datacamp).toHaveClass(/resgatado/);
  await datacamp.getByRole("button", { name: "Desfazer" }).click();
  await expect(datacamp).not.toHaveClass(/resgatado/);
});

test("trilha completa libera o texto do LinkedIn", async ({ page }) => {
  await page.goto("/#trilhas");
  await page.locator("[data-trilha=front-end]").click();
  for (const passo of await page.locator(".passos .concluir input").all()) await passo.check();
  const post = page.locator(".completa blockquote");
  await expect(post).toContainText("Terminei um roteiro de estudos: Front-end.");
  await expect(post).toContainText("- Site no ar");
  await expect(post).toContainText("Estudei por conta própria");
  await expect(post).toContainText(/um site gratuito\. http\S+\s+#programacao #estudantes #github$/);
});

test("funciona sem acesso ao armazenamento do navegador", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("bloqueado");
      },
    }),
  );
  await page.goto("/");
  await card(page, "heroku").getByRole("button", { name: "Já resgatei" }).click();
  await expect(card(page, "heroku")).toHaveClass(/resgatado/);
});

const ATAQUE = '<img src=x onerror="window.invadido=true">';
for (const final of ["#%", "#beneficio-%E0%A4", `#${ATAQUE}`]) {
  test(`abre normalmente com o endereço terminado em ${final}`, async ({ page }) => {
    await page.goto(`/${final}`);
    await expect(page.locator(".beneficio").first()).toBeVisible();
    await page.fill("#busca", ATAQUE);
    await expect(page.locator(".vazio")).toBeVisible();
    expect(await page.evaluate(() => "invadido" in window)).toBe(false);
  });
}

test("a página Sobre abre pelo ícone e volta para o site", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Sobre o MochilaDev" }).click();
  await expect(page.locator("#t-sobre")).toBeFocused();
  await expect(page).toHaveTitle("Sobre o MochilaDev");
  await expect(page.locator("#beneficios")).toBeHidden();
  await page.getByRole("navigation").getByRole("link", { name: "Trilhas" }).click();
  await expect(page.locator("#trilhas")).toBeInViewport();
  await expect(page.locator("#sobre")).toBeHidden();
  await page.goBack();
  await expect(page.locator("#t-sobre")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#inicio")).toBeInViewport();
  await page.goto("/#sobre");
  await page.reload();
  await expect(page.locator("#t-sobre")).toBeVisible();
});

test("não cria rolagem horizontal no celular", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  for (const aba of ["beneficios", "trilhas", "apis"]) {
    await page.locator(`#aba-${aba}`).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
  await page.getByRole("link", { name: "Sobre o MochilaDev" }).click();
  await expect(page.locator("#t-sobre")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
