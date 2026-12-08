import { test, expect } from '@playwright/test'

test('production build loads without console errors and shows the connect wallet button', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push(err.message))

  const response = await page.goto('/')
  expect(response?.ok()).toBeTruthy()

  await expect(page).toHaveTitle(/TimeShift NFT/)
  await expect(page.getByRole('button', { name: /connect wallet/i })).toBeVisible()

  await page.waitForLoadState('networkidle')
  expect(errors, errors.join('\n')).toEqual([])
})
