import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'cookie-import-view.nested-uri'

export const test: Test = async ({ expect, Locator, Main }) => {
  await Main.openUri('cookie-import-view:///firefox/default')
  const cookieImportView = Locator('.CookieImportView')
  await expect(cookieImportView).toBeVisible()
}
