"""Six-role browser acceptance. Run python tests/release.py after make build."""
import json
from http.server import ThreadingHTTPServer
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright
from century import Game


def exercise(page, role):
    run = page.evaluate

    def click(text):
        page.get_by_role("button", name=text, exact=True).first.click()

    def resume(job):
        assert run("queue104")
        state = run("JSON.stringify([g.d,g.a.uid,g.u14.jobs,g.u14.people,g.book.past,g.book.reputation102])")
        page.reload()
        page.wait_for_function("ready104 && g")
        assert run("g.job") == job
        assert run("JSON.stringify([g.d,g.a.uid,g.u14.jobs,g.u14.people,g.book.past,g.book.reputation102])") == state

    page.wait_for_function("ready104")
    run(f"create4({role})")
    page.fill("#seed", "10585")
    page.click("#start")
    run("for(let i=0;i<14;i++)tick(g);earn102(g,g.a.uid,'Gym Rat');update()")
    resume(role)
    founder = run("g.a.uid")
    click("Help")
    for topic in ["Medical Redshirts", "Reputation Tags", "Save Vault pairing",
                  "Dynamic Basketball Economy", "weak hand", "AAU", "NIL", "film",
                  "Pro Desk", "Sports Agent", "Century records", "succession"]:
        page.fill("#help15", topic)
        assert page.locator("[data-guide15]:visible").count(), topic
    page.fill("#help15", "unknownword")
    assert "No matching" in page.inner_text("#count15")
    click("Clear search")
    assert page.locator("[data-guide15]:visible").count() >= 48
    page.click("#unitBtn")
    assert run("metric4")
    page.click("#unitBtn")
    assert not run("metric4")
    run("go(17)")
    target = (role + 1) % 6
    page.locator(f'button[onclick="branch4({target})"]').click()
    run("for(let i=0;i<7;i++)tick(g);update()")
    resume(target)
    assert run("g.a.uid") == founder
    assert run("saves[0].line11.branch!==g.line11.branch && saves[0].d+7===g.d")
    if target == 2:
        run("go(9)")
        page.fill("#wallet5", "5000")
        click("Apply on new branch")
        resume(target)
        assert run("g.front.budget===5000 && saves[1].front.budget!==5000")
    for generation in [1, 2]:
        run("open14()")
        assert "Milestones" in page.inner_text("main")
        click("Pass the torch")
        page.select_option("#nextType", str(generation + 1))
        page.select_option("#nextJob15", str(role))
        page.fill("#nextAge", "20")
        click("Retire and branch")
        run("for(let i=0;i<7;i++)tick(g);update()")
        resume(role)
        assert run("g.legacy.length") == generation
        assert run("g.u14.people.at(-1).parent===g.legacy[0].resume.uid")
        assert run(f"g.book.reputation102[{founder}].active['Gym Rat']")
    run("open14()")
    with page.expect_download() as download:
        click("Export full lineage")
    data = json.loads(download.value.path().read_text())
    assert len(data["u14"]["people"]) == 3
    assert len(data["u14"]["jobs"]) == 4
    page.evaluate("raw => import104(raw)", json.dumps(data))
    assert "Conflict Picker" in page.inner_text("#box")
    click("Fork Timeline")
    resume(role)
    assert run("saves.length") == (6 if target == 2 else 5)
    assert run("new Set(saves.map(x=>x.line11.branch)).size===saves.length")
    if target == 2:
        assert run("g.u14.audit.some(v=>v.notes[0]==='Finances and market')")
    assert run("g.legacy.length===2")


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), Game) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium"))
        for role in range(6):
            context = browser.new_context()
            errors = []
            context.on("weberror", lambda w: errors.append(w.error.stack))
            context.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            context.add_init_script("addEventListener('unhandledrejection', e=>console.error(String(e.reason)))")
            page = context.new_page()
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            try:
                exercise(page, role)
            finally:
                context.close()
                assert not errors, errors
            print("Career, Help, legacy, reload and fork passed for role", role, flush=True)
        browser.close()
        server.shutdown()
