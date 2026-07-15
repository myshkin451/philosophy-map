import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the real philosophy atlas home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang=["']zh-CN["']/i);
  assert.match(html, /<title>思想地形志 · Atlas of Arguments<\/title>/i);
  assert.match(html, /不是浏览哲学史，而是进入它/);
  assert.match(html, /让思想成为一张/);
  assert.match(html, /你能为自己负责吗？/);
  assert.match(html, /有类型、有证据的关系/);
  assert.match(html, /首条完整思想路径/);
});

test("production output contains no disposable starter preview", async () => {
  const response = await render();
  const html = await response.text();
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Codex is working/i);
  assert.doesNotMatch(html, /react-loading-skeleton/i);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(page, /<HeroQuestion \/>/);
  assert.match(page, /href="\/journeys\/freedom-responsibility"/);
  assert.match(layout, /default:\s*"思想地形志 · Atlas of Arguments"/);
  assert.match(layout, /<html lang="zh-CN">/);

  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
  await assert.rejects(access(new URL("public/_sites-preview", templateRoot)));
});
