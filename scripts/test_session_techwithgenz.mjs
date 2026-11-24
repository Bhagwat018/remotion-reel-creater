import { chromium } from 'playwright';

async function test() {
  const context = await chromium.launchPersistentContext('.instagram-session', {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1280, height: 900 }
  });
  const page = context.pages().length > 0 ? context.pages()[0] : await context.newPage();
  await page.goto('https://www.instagram.com/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(4000);
  await page.screenshot({ path: '/tmp/insta_techwithgenz_state.png' });
  console.log('Current URL:', page.url());
  console.log('Title:', await page.title());
  
  const createBtn = await page.$("svg[aria-label='New post'], svg[aria-label='Create'], span:has-text('Create')");
  console.log('Create button found:', Boolean(createBtn));
  if (createBtn) {
    await createBtn.click();
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/tmp/insta_techwithgenz_after_create.png' });
    
    // Check if there is a 'Post' popup menu item
    const postItem = page.locator("span:text-is('Post')").first();
    const hasPostItem = await postItem.count();
    console.log('Post item count:', hasPostItem);
    if (hasPostItem > 0) {
      await postItem.click();
      await page.waitForTimeout(2000);
      await page.screenshot({ path: '/tmp/insta_techwithgenz_after_post_click.png' });
    }
    const fileInputs = await page.locator('input[type="file"]').count();
    console.log('File inputs count after post click:', fileInputs);
  }
  await context.close();
}
test();
