import asyncio
from playwright.async_api import async_playwright
FPS, DUR = 30, 12
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        ctx = await b.new_context(viewport={'width': 540, 'height': 960}, device_scale_factor=2)
        pg = await ctx.new_page()
        await pg.goto('http://localhost:8765/_post17/reel.html', wait_until='networkidle')
        await pg.wait_for_timeout(2500)
        print('anims', await pg.evaluate('prep()'))
        for n in range(FPS * DUR):
            await pg.evaluate(f'setT({n / FPS})')
            await pg.evaluate('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))')
            await pg.screenshot(path=f'frames/{n:04d}.png')
        await b.close()
asyncio.run(main())
