import fs from 'fs';
import path from 'path';
import { test, expect, Page } from '@playwright/test';

type StoryEntry = { id: string; title: string; name: string; type: string };
type Variant = { name: string; args: Record<string, string | number | boolean> };

const indexFile = path.join(__dirname, '..', 'storybook-static', 'index.json');
if (!fs.existsSync(indexFile)) {
  throw new Error('storybook-static is missing. Run `yarn test:visual`, which builds Storybook first.');
}
const stories = (Object.values(JSON.parse(fs.readFileSync(indexFile, 'utf8')).entries) as StoryEntry[])
  .filter((entry) => entry.type === 'story');

const mode = process.env.VISUAL_MODE || 'light';
const dryRun = !!process.env.VISUAL_DRY_RUN;
const everyControl = !!process.env.VISUAL_ALL;

const skipped: Record<string, string> = {};

const maxOptions = 12;

const ignoredControls = ['asChild'];

const layoutControls = [
  'size', 'rounded', 'shape', 'placement', 'side', 'align', 'alignX', 'alignY', 'wrap', 'resize', 'weight',
  'orientation', 'flexDirection', 'dir', 'repeat', 'labelPlacement', 'dropdownIndicatorPosition',
  'scrollBehavior', 'hourCycle', 'granularity'
];

const pairs: [string, string][] = [['color', 'variant']];

const stateControls = ['color', 'variant'];

const interactive = [
  'button:not([disabled])', 'a[href]', 'input:not([disabled]):not([type="hidden"])', 'textarea:not([disabled])',
  'select:not([disabled])', '[role="tab"]', '[role="checkbox"]', '[role="radio"]', '[role="switch"]',
  '[role="slider"]', '[tabindex]:not([tabindex="-1"])'
].join(', ');

const popup = [
  '[role="dialog"]', '[role="alertdialog"]', '[role="menu"]', '[role="listbox"]', '[role="tooltip"]',
  '[data-radix-popper-content-wrapper]', '.drawer-portal > *', '[data-testid="toast"]'
].join(', ');

const popupTriggers = { first: '[aria-haspopup]:not([disabled])', last: '[data-state="closed"]' };

const fixedDate = new Date('2026-01-15T10:00:00Z');

const placeholderImage = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mO8/+j5fwAIVgN1r7VQ9AAAAABJRU5ErkJggg==',
  'base64'
);

const fontsFolder = path.join(__dirname, 'fonts');
const fontStylesheet = fs.readFileSync(path.join(fontsFolder, 'dm-sans.css'), 'utf8');

const fileName = (name: string) => `${name.replace(/[^a-zA-Z0-9_-]+/g, '-')}.png`;

const readVariants = (page: Page, storyId: string) => page.evaluate(async ({
  id, max, pairedControls, ignored
}) => {
  const { storyStore } = (window as any).__STORYBOOK_PREVIEW__;
  const story = await storyStore.loadStory({ storyId: id });
  const options: Record<string, (string | number | boolean)[]> = {};

  Object.entries<any>(story.argTypes).forEach(([name, argType]) => {
    if (ignored.includes(name)) return;
    const control = typeof argType.control === 'object' ? argType.control?.type : argType.control;
    if (control === 'boolean') {
      options[name] = [false, true];
    } else if (
      Array.isArray(argType.options)
      && argType.options.length <= max
      && argType.options.every((option: unknown) => ['string', 'number', 'boolean'].includes(typeof option))
    ) {
      options[name] = argType.options;
    }
  });

  const initial = (name: string) => story.initialArgs[name] ?? (options[name].includes(false) ? false : undefined);
  const variants: { name: string; args: Record<string, string | number | boolean> }[] = [];

  Object.entries(options).forEach(([name, values]) => {
    values.filter((value) => value !== initial(name)).forEach((value) => {
      variants.push({ name: `${name}-${value}`, args: { [name]: value } });
    });
  });

  pairedControls.filter(([first, second]) => options[first] && options[second]).forEach(([first, second]) => {
    options[first].forEach((a) => options[second].forEach((b) => {
      if (a === initial(first) || b === initial(second)) return;
      variants.push({ name: `${first}-${a}_${second}-${b}`, args: { [first]: a, [second]: b } });
    }));
  });

  return variants;
}, {
  id: storyId,
  max: maxOptions,
  pairedControls: pairs,
  ignored: everyControl ? ignoredControls : [...ignoredControls, ...layoutControls]
}) as Promise<Variant[]>;

const settle = (page: Page) => page.evaluate(async () => {
  await new Promise((resolve) => { requestAnimationFrame(() => requestAnimationFrame(resolve)); });
  const ending = document.getAnimations().filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity);
  await Promise.all(ending.map((animation) => animation.finished.catch(() => undefined)));
});

const showVariant = (page: Page, storyId: string, args: Variant['args']) => page.evaluate(async ({ id, updatedArgs }) => {
  const preview = (window as any).__STORYBOOK_PREVIEW__;
  await preview.onResetArgs({ storyId: id });
  await preview.onUpdateArgs({ storyId: id, updatedArgs });
  await preview.onForceRemount({ storyId: id });
}, { id: storyId, updatedArgs: args }).then(() => settle(page));

const loadFonts = async (page: Page) => {
  await page.waitForFunction(() => (document.fonts as unknown as Set<FontFace>).size > 0, null, { timeout: 15_000 });
  await page.evaluate(async () => {
    const fonts = Array.from(document.fonts as unknown as Set<FontFace>);
    await Promise.all(fonts.map((font) => font.load()));
    await document.fonts.ready;
  });
};

const expectNoRenderError = async (page: Page, what: string) => {
  const failed = await page.evaluate(() => document.body.classList.contains('sb-show-errordisplay'));
  expect(failed, `${what} failed to render`).toBe(false);
};

stories.forEach((story) => {
  test(`${story.title} / ${story.name}`, async ({ page, baseURL }) => {
    test.skip(!!skipped[story.id], skipped[story.id]);

    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    let pictures = 0;

    const picture = async (name: string) => {
      pictures += 1;
      if (!dryRun) await expect.soft(page).toHaveScreenshot([story.id, fileName(name)], { fullPage: true });
    };

    const pictureStates = async (name: string) => {
      const target = page.locator('#storybook-root').locator(interactive).first();
      if (await target.count() === 0 || !await target.isVisible()) return;

      const hovered = await target.hover({ timeout: 3000 }).then(() => true, () => false);
      if (hovered) await picture(`${name}_hover`);
      await page.mouse.move(0, 0);

      await page.keyboard.press('Tab');
      const focused = await target.evaluate((element) => element === document.activeElement);
      if (!focused) await target.focus();
      await picture(`${name}_focus`);
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    };

    const pictureOpen = async () => {
      const root = page.locator('#storybook-root');
      const visibleIn = (candidate: string) => root.locator(candidate).filter({ visible: true });
      const selector = await [popupTriggers.first, interactive, popupTriggers.last].reduce(
        async (found, candidate) => (await found) ?? (await visibleIn(candidate).count() > 0 ? candidate : undefined),
        Promise.resolve<string | undefined>(undefined)
      );
      if (!selector) return;
      const target = visibleIn(selector).first();
      const visiblePopups = () => page.locator(popup).filter({ visible: true }).count();
      const attempts = [
        async () => {
          if (await target.evaluate((element) => element.matches('a[href]'))) return;
          await target.click({ timeout: 3000 });
          await page.mouse.move(0, 0);
        },
        () => target.hover({ timeout: 3000 })
      ];

      // eslint-disable-next-line no-restricted-syntax
      for (const attempt of attempts) {
        /* eslint-disable no-await-in-loop */
        await showVariant(page, story.id, {});
        if (await target.count() === 0 || !await target.isVisible()) return;
        const before = await visiblePopups();
        await attempt().catch(() => undefined);
        const opened = await expect.poll(visiblePopups, { timeout: 1500 }).toBeGreaterThan(before).then(() => true, () => false);
        if (opened) {
          await settle(page);
          if (await visiblePopups() > before) {
            await picture('open');
            break;
          }
        }
        await page.mouse.move(0, 0);
        /* eslint-enable no-await-in-loop */
      }
      await page.mouse.move(0, 0);
    };

    await page.clock.setFixedTime(fixedDate);
    await page.route('**/*', (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.hostname === 'fonts.googleapis.com') {
        return route.fulfill({ contentType: 'text/css', body: fontStylesheet });
      }
      if (url.hostname === 'fonts.gstatic.com') {
        return route.fulfill({ contentType: 'font/woff2', path: path.join(fontsFolder, path.basename(url.pathname)) });
      }
      const remote = !request.url().startsWith(baseURL as string) && url.protocol !== 'data:';
      if (request.resourceType() === 'image' && remote) {
        return route.fulfill({ contentType: 'image/png', body: placeholderImage });
      }
      return route.continue();
    });

    await page.goto(`/iframe.html?id=${story.id}&viewMode=story`);
    await page.waitForFunction(() => ['sb-show-main', 'sb-show-errordisplay']
      .some((name) => document.body.classList.contains(name)));
    await expectNoRenderError(page, 'The story');

    if (mode !== 'light') {
      await page.evaluate((value) => (window as any).__STORYBOOK_PREVIEW__.onUpdateGlobals({ globals: { mode: value } }), mode);
    }
    await loadFonts(page);

    await picture('default');
    await pictureStates('default');

    const variants = await readVariants(page, story.id);
    // eslint-disable-next-line no-restricted-syntax
    for (const variant of variants) {
      /* eslint-disable no-await-in-loop */
      await showVariant(page, story.id, variant.args);
      await expectNoRenderError(page, `Option ${variant.name}`);
      await picture(variant.name);
      if (Object.keys(variant.args).every((control) => stateControls.includes(control))) {
        await pictureStates(variant.name);
      }
      /* eslint-enable no-await-in-loop */
    }

    await pictureOpen();

    test.info().annotations.push({ type: 'pictures', description: String(pictures) });
    expect(pageErrors, 'errors thrown on the page').toEqual([]);
  });
});
