"""Run after make build with Python Playwright and Chromium in an isolated profile."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright


class Game(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=Path(__file__).resolve().parents[1], **kwargs)

    def log_message(self, *args):
        pass


def century(page):
    run = page.evaluate
    page.wait_for_function("ready104")
    run("addEventListener('unhandledrejection', e => console.error(String(e.reason)))")
    run("create4(2)")
    page.fill("#seed", "322")
    page.click("#start")
    assert run("queue104")
    run("""() => {
        for (let i = 0; i < 7; i++) tick(g)
        update()
        possession8(0)
        pin12(0,0)
        box.close()
        change5(g,g.teams[0][1],'First transaction')
        update()
    }""")
    pin = run("JSON.stringify(g.book.favorites)")
    run("travel8(6,g.start+367)")
    page.wait_for_function("!sprint8")
    assert run("queue104")
    snapshot = """() => {
        const h = g.book.past.at(-1)
        return [h.rows,h.games,h.club86.gate,h.club86.attendance,h.mvp,h.champ,g.book.favorites]
    }"""
    before = run(snapshot)
    assert before[3] > 0
    run("travel8(6,date8(g.start,99*12))")
    page.wait_for_function("!sprint8", timeout=300000)
    assert run("queue104")
    print(run("""({year:g.year, archives:g.book.past.length,
        compact:g.book.past.filter(h => h.compact14).length,
        bytes:new Blob([JSON.stringify(g)]).size, profile:g.book.profile11})"""))
    assert run("g.year===101 && g.book.past.length===100")
    assert run("""g.book.past.every(h => h.market15.year === h.y &&
        h.market15.rate >= .72 && h.market15.rate <= 1.35 &&
        h.cap15 >= 878 && h.cap15 <= 2255)""")
    assert run("new Set(g.teams.flat().map(m=>m.uid)).size===96")
    assert run("legacySummary15(g).cycles.length===101")
    assert run("g.book.past.at(-1).compact14.attendance") == before[3]
    assert run(snapshot) == before
    assert run("g.u14.moves.concat(g.book.moves).some(z => z[2]==='First transaction')")
    run("large5=true;save5()")
    page.reload()
    page.wait_for_function("ready104 && g")
    assert run(snapshot) == before
    assert run("JSON.stringify(g.book.favorites)") == pin
    assert run("""g.book.past.every(h => !h.compact14 ||
        !h.cuts && h.compact14.totals.every((v,k) => v===sum(h.rows.map(r => r[k+5]))))""")
    run("open14(7)")
    assert "Hall of Fame" in page.inner_text("main")
    run("openYear5(100);go(18);filter6=6;go(25);playList6(0,0,true)")
    assert page.locator("#floor6").count()
    run("box.close();vault104()")
    with page.expect_download():
        page.click('button:text-is("Export pairing bundle")')
    run("receive104()")
    assert "Conflict Picker" in page.inner_text("#box")
    page.get_by_role("button", name="Fork Timeline", exact=True).click()
    assert run("queue104")
    assert run(snapshot) == before
    honors = run("JSON.stringify(hall14(g))")
    ledger = run("JSON.stringify(g.u14.memories)")
    run("branch4(4)")
    run("retireDialog()")
    page.select_option("#nextJob15", "5")
    page.select_option("#nextType", "3")
    page.click('button:text-is("Retire and branch")')
    assert run("queue104")
    page.reload()
    page.wait_for_function("ready104 && g && g.job===5")
    assert run("JSON.stringify(hall14(g))") == honors
    assert run("JSON.stringify(g.u14.memories)") == ledger
    assert run(snapshot) == before
    run("open14()")
    assert "101 recorded years" in page.inner_text("main")


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), Game) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium"))
        context = browser.new_context()
        errors = []
        context.on("weberror", lambda w: errors.append(w.error.stack))
        context.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page = context.new_page()
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        try:
            century(page)
        finally:
            browser.close()
            server.shutdown()
            assert not errors, errors
        print("Century, pinned film, database reload and Save Vault fork passed.")
