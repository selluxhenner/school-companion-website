"""Linux integration test using only a temporary Git repository and fake document root."""

from pathlib import Path
import runpy
import subprocess
import tempfile

deploy = runpy.run_path(str(Path(__file__).with_name("pull-blog.py")))["deploy"]
config = deploy.__globals__


def run():
    with tempfile.TemporaryDirectory() as tmp:
        base = Path(tmp)
        repo = base / "repo"
        live = base / "live"
        previous = base / "previous"
        state = base / "state"
        state.mkdir()
        (live / "blog").mkdir(parents=True)
        (live / "blog/index.html").write_text("original")
        (live / "notenrechner").mkdir()
        (live / "notenrechner/index.html").write_text("calculator")
        repo.mkdir()

        def git(*args):
            return subprocess.check_output(
                ["git", "-c", "user.name=Test", "-c", "user.email=test@example.invalid", *args],
                cwd=repo, text=True
            ).strip()

        git("init", "-q", "-b", "main")
        git("commit", "-qm", "Initial", "--allow-empty")
        revision = git("rev-parse", "HEAD")
        git("switch", "-q", "--orphan", "static-live")
        (repo / "blog").mkdir()
        (repo / "blog/index.html").write_text("new")
        (repo / "sitemap.xml").write_text("sitemap")
        (repo / "deployment.txt").write_text(revision)
        config.update(ROOT=live, PREVIOUS=previous, STATE=state, REPO=repo.as_uri(), check_live=lambda: None)

        def commit():
            git("add", ".")
            git("commit", "-qm", "Build")

        commit()
        try:
            deploy()
            raise AssertionError("Missing calculator accepted")
        except ValueError as exc:
            assert "Missing live route" in str(exc)
        assert (live / "blog/index.html").read_text() == "original"
        (repo / "notenrechner").mkdir()
        (repo / "notenrechner/index.html").write_text("calculator")
        commit()
        deploy()
        assert (previous / "blog/index.html").read_text() == "original"
        assert (live / "blog/index.html").read_text() == "new"

        def fail():
            raise RuntimeError("Bad HTTP response")

        config.update(check_live=fail)
        (repo / "blog/index.html").write_text("broken")
        commit()
        try:
            deploy()
            raise AssertionError("Broken release accepted")
        except RuntimeError as exc:
            assert "Bad HTTP response" in str(exc)
        assert (live / "blog/index.html").read_text() == "new"
        deploy()
        assert (live / "blog/index.html").read_text() == "new"
        print("Missing-route protection, activation, rollback and retry guard passed")


if __name__ == "__main__":
    run()
