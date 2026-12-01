"""Browser regression checks. Run the local server, then python tests/browser_smoke.py."""
import re
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5173"
parser = argparse.ArgumentParser()
parser.add_argument("--browser", choices=["chromium", "webkit"], default="chromium")
ENGINE = parser.parse_args().browser
ARTIFACTS = Path.home() / "AppData/Local/Temp/opencode/bloom-checks"
ARTIFACTS.mkdir(parents=True, exist_ok=True)


# Activate an existing control using touch input or a mouse click.
def activate(page, selector, touch):
    locator = page.locator(selector)
    if touch:
        locator.tap()
    else:
        locator.click()


# Verify navigation, activities, preferences, and dialogs for one browser configuration.
def run_case(browser, width, language, touch, legacy_media=False):
    context = browser.new_context(
        viewport={"width": width, "height": 900},
        is_mobile=touch, has_touch=touch, device_scale_factor=3 if touch else 1,
        color_scheme="light", reduced_motion="reduce",
    )
    if legacy_media:
        context.add_init_script("""{
          const original = window.matchMedia.bind(window);
          // Simulate browsers that only provide the legacy media-query listener API.
          window.matchMedia = query => {
            const result = original(query);
            result.addEventListener = undefined;
            return result;
          };
        }""")
    page = context.new_page()
    errors = []
    # Collect uncaught page errors for the final assertion.
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(f"{BASE}/?lang={language}")
    page.wait_for_function("document.querySelector('#game-title').textContent.length > 0")
    page.evaluate("document.fonts.ready")
    assert page.locator("html").get_attribute("lang") == language
    assert page.locator("#navigation").is_visible()
    assert page.locator(".header-demo").is_visible()
    assert page.locator(".header .brand").is_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth")
    assert "web summit" not in page.locator("body").inner_text().lower()
    assert not re.search(r"[A-Za-z][\-\u2010\u2011][A-Za-z]", page.locator("body").inner_text())

    for href in ["#world", "#parents", "#story", "#why-bloom"]:
        activate(page, f'#navigation a[href="{href}"]', touch)
        page.wait_for_function("""selector => {
          const target = document.querySelector(selector).getBoundingClientRect();
          const header = document.querySelector('.header').getBoundingClientRect();
          return target.top >= header.bottom - 2 && target.top < header.bottom + 50;
        }""", arg=href)
    activate(page, '#navigation a[href="#world"]', touch)
    assert page.locator(".item-button").count() == 5
    assert page.locator(".packing-list > span").count() == 3
    for wrong_item in ["scissors", "toy"]:
        activate(page, f'[data-item="{wrong_item}"]', touch)
        assert page.locator(".item-button.selected").count() == 0
        assert page.locator(".packing-list .done").count() == 0
        assert page.locator("#game-feedback").inner_text().startswith(
            "اختيار غير صحيح" if language == "ar" else "Not quite!"
        )
        assert not page.locator(f'[data-item="{wrong_item}"]').is_disabled()
    for item in ["book", "water", "pencil"]:
        activate(page, f'[data-item="{item}"]', touch)
        if item == "book":
            activate(page, '[data-item="toy"]', touch)
            assert page.locator(".item-button.selected").count() == 1
            assert page.locator(".packing-list .done").count() == 1
    assert page.locator(".item-button.selected").count() == 3
    assert page.locator("#game-feedback").inner_text().startswith(
        "الحقيبة جاهزة!" if language == "ar" else "All packed!"
    )
    activate(page, "#reset-game", touch)
    assert page.locator(".item-button:not(:disabled)").count() == 5
    assert page.locator(".packing-list .done").count() == 0
    activate(page, "#tab-laundry", touch)
    activate(page, '[data-item="pink"]', touch)
    assert page.locator(".item-button.selected").count() == 0
    activate(page, '[data-item="blue"]', touch)
    assert page.locator('[data-item="blue"]').is_disabled()
    activate(page, "#tab-market", touch)
    activate(page, '[data-item="smoothie"]', touch)
    assert page.locator(".item-button.selected").count() == 0
    activate(page, '[data-item="apple"]', touch)
    assert page.locator('[data-item="apple"]').is_disabled()

    activate(page, "#theme", touch)
    assert page.locator("html").get_attribute("data-theme") == "dark"
    page.reload()
    assert page.locator("html").get_attribute("data-theme") == "dark"
    assert page.locator("#theme").get_attribute("aria-pressed") == "true"
    page.wait_for_function("document.querySelector('#game-title').textContent.length > 0")
    activate(page, ".header .brand", touch)
    page.wait_for_function("window.scrollY < 2")
    page.screenshot(path=str(ARTIFACTS / f"{ENGINE}-{width}-{language}-dark.png"))

    activate(page, "#privacy-open", touch)
    assert page.locator("#privacy-dialog").evaluate("(el) => el.open")
    assert page.locator("#privacy-dialog").evaluate("""dialog => {
      const close = dialog.querySelector('.dialog-close').getBoundingClientRect();
      const brand = dialog.querySelector('.eyebrow').getBoundingClientRect();
      const title = dialog.querySelector('h2').getBoundingClientRect();
      return (close.right <= brand.left || brand.right <= close.left)
        && close.bottom <= title.top && brand.bottom <= title.top;
    }""")
    page.screenshot(path=str(ARTIFACTS / f"{ENGINE}-{width}-{language}-privacy.png"))
    activate(page, '#privacy-dialog .dialog-close', touch)
    assert not page.locator("#privacy-dialog").evaluate("(el) => el.open")
    activate(page, "#open-demo", touch)
    assert page.locator("#demo-dialog").evaluate("(el) => el.open")
    activate(page, "#demo-dialog .dialog-close", touch)
    activate(page, "#language", touch)
    assert page.locator("html").get_attribute("lang") != language
    activate(page, '#navigation a[href="#world"]', touch)
    activate(page, "#tab-laundry", touch)
    activate(page, '[data-item="blue"]', touch)
    assert page.locator('[data-item="blue"]').is_disabled()
    assert not errors, errors
    context.close()
    print(f"PASS {width}px {language} {'touch' if touch else 'desktop'}{' legacy media' if legacy_media else ''}")


with sync_playwright() as p:
    browser = getattr(p, ENGINE).launch()
    for width, language, touch, legacy in [
        (320, "en", True, True), (390, "ar", True, False),
        (768, "en", True, False), (1440, "ar", False, False),
    ]:
        run_case(browser, width, language, touch, legacy)
    browser.close()
    print(f"Screenshots: {ARTIFACTS}")
