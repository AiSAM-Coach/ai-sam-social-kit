#!/usr/bin/env python3
import argparse
import re
import sys
from urllib.parse import quote, unquote

MAX_WEIGHTED_LENGTH = 280
URL_WEIGHT = 23
SINGLE_WEIGHT_RANGES = ((0, 4351), (8192, 8205), (8208, 8223), (8242, 8247))
URL_PATTERN = re.compile(r"https?://\S+")


def weighted_len(text: str) -> int:
    total = 0
    for url in URL_PATTERN.findall(text):
        total += URL_WEIGHT
        text = text.replace(url, "", 1)
    for char in text:
        point = ord(char)
        total += 1 if any(low <= point <= high for low, high in SINGLE_WEIGHT_RANGES) else 2
    return total


def intent_url(text: str, reply_to: str | None = None) -> str:
    length = weighted_len(text)
    if length > MAX_WEIGHTED_LENGTH:
        raise ValueError(f"{length} weighted characters, over {MAX_WEIGHTED_LENGTH}. Cut the draft.")
    encoded = quote(text, safe="")
    assert unquote(encoded) == text
    if reply_to:
        return f"https://x.com/intent/post?in_reply_to={reply_to}&text={encoded}"
    return f"https://x.com/intent/post?text={encoded}"


def main() -> int:
    parser = argparse.ArgumentParser(description="Count a draft the way X does and print its intent link.")
    parser.add_argument("text", nargs="?", help="draft text; read from stdin when omitted")
    parser.add_argument("--reply-to", help="post id to reply to")
    args = parser.parse_args()
    text = args.text if args.text is not None else sys.stdin.read().rstrip("\n")
    try:
        link = intent_url(text, args.reply_to)
    except ValueError as err:
        print(err, file=sys.stderr)
        return 1
    print(f"weighted_length={weighted_len(text)}")
    print(link)
    return 0


if __name__ == "__main__":
    sys.exit(main())
