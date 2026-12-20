import { expect, test } from '@playwright/test';

const postcardImage = '/assets/holiday/belmontejo-nevado.webp';

test('shows the Belmontejo postcard only on the homepage during the holidays', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.setFixedTime(new Date('2026-12-24T11:00:00Z'));

  await page.goto('/');
  const postcard = page.getByRole('region', {
    name: 'Felices fiestas, Belmontejo',
  });
  const image = postcard.getByRole('img');
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute('src', postcardImage);
  await expect
    .poll(() =>
      image.evaluate(node => Number(Reflect.get(node, 'naturalWidth')))
    )
    .toBeGreaterThan(0);

  await page.goto('/noticias/');
  await expect(postcard).toHaveCount(0);
});

test('does not request the postcard image after the season ends', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', request => {
    if (request.url().endsWith(postcardImage)) requests.push(request.url());
  });
  await page.clock.setFixedTime(new Date('2027-01-07T23:00:00Z'));

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(
    page.getByRole('region', { name: /Felices fiestas/ })
  ).toHaveCount(0);
  expect(requests).toEqual([]);
});
