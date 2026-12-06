import subprocess
import sys
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlparse

SCRIPT = Path(__file__).resolve().parents[1] / "skills" / "x-viral-radar" / "scripts"
sys.path.insert(0, str(SCRIPT))

from intent_link import intent_url, weighted_len


class WeightedLen(unittest.TestCase):
    def test_ascii_counts_one(self):
        self.assertEqual(weighted_len("a" * 280), 280)

    def test_cjk_counts_two(self):
        self.assertEqual(weighted_len("爆" * 140), 280)

    def test_ellipsis_and_arrow_count_two(self):
        self.assertEqual(weighted_len("…"), 2)
        self.assertEqual(weighted_len("→"), 2)

    def test_dashes_and_curly_quotes_count_one(self):
        self.assertEqual(weighted_len("—‘’“”"), 5)

    def test_every_url_counts_23(self):
        self.assertEqual(weighted_len("see https://example.com/a/very/long/path?x=1 now"), 4 + 23 + 4)

    def test_emoji_counts_two(self):
        self.assertEqual(weighted_len("🔥"), 2)


class IntentUrl(unittest.TestCase):
    def test_round_trips_text_and_reply_target(self):
        text = "一人公司 & 出海?\n第二行"
        query = parse_qs(urlparse(intent_url(text, reply_to="123")).query)
        self.assertEqual(query["text"], [text])
        self.assertEqual(query["in_reply_to"], ["123"])

    def test_accepts_exactly_280(self):
        intent_url("a" * 280)

    def test_rejects_281(self):
        with self.assertRaises(ValueError):
            intent_url("a" * 281)

    def test_rejects_a_draft_made_of_ellipses_that_looks_short(self):
        with self.assertRaises(ValueError):
            intent_url("…" * 141)


class Cli(unittest.TestCase):
    def run_cli(self, *args, stdin=""):
        return subprocess.run(
            [sys.executable, str(SCRIPT / "intent_link.py"), *args],
            input=stdin,
            capture_output=True,
            text=True,
        )

    def test_prints_length_and_link(self):
        result = self.run_cli(stdin="你好")
        self.assertEqual(result.returncode, 0)
        self.assertEqual(result.stdout.splitlines()[0], "weighted_length=4")
        self.assertTrue(result.stdout.splitlines()[1].startswith("https://x.com/intent/post?text="))

    def test_exits_nonzero_over_the_cap(self):
        result = self.run_cli("a" * 281)
        self.assertEqual(result.returncode, 1)
        self.assertIn("over 280", result.stderr)


if __name__ == "__main__":
    unittest.main()
