#!/usr/bin/env python3
"""
Zoomind Meme Agent
Generates branded meme concepts for Instagram/social media.
Themes: mental clarity, focus tips, brain nutrition

Usage:
  python3 meme_agent.py                     # generates all 3 themes
  python3 meme_agent.py mental_clarity      # one theme
  python3 meme_agent.py focus_tips
  python3 meme_agent.py brain_nutrition
  python3 meme_agent.py --count 5           # 5 memes per theme (default: 3)
"""

import json, os, sys, urllib.request, urllib.parse
from datetime import datetime

ENV_FILE = os.path.expanduser('~/.myai-bot.env')
OR_MODEL = 'anthropic/claude-sonnet-4-6'
OR_URL = 'https://openrouter.ai/api/v1/chat/completions'

THEMES = {
    'mental_clarity': 'Mental Clarity — the feeling of having a sharp, clear, unfogged mind',
    'focus_tips':     'Focus Tips — practical habits and micro-routines that improve concentration',
    'brain_nutrition': 'Brain Nutrition — foods, supplements, and nutrients that fuel cognitive performance',
}

SYSTEM_PROMPT = """You are the creative voice for Zoomind — a focus optimization brand for adults who want sharper thinking and better daily performance.

Brand voice: warm, energetic, science-backed, never clinical. ADHD-readable. One idea per meme. Punchy and relatable — not preachy.

Avoid at all times:
- Medical claims ("treats", "cures", "diagnoses", "fixes ADHD")
- Shame or negativity about people's brains
- Jargon or long sentences
- Hashtags in the meme text itself

Each meme concept must include:
TOP TEXT: short punchy hook (max 10 words)
BOTTOM TEXT: punchline or payoff (max 12 words)
VISUAL: one-sentence description of the ideal image or stock photo
VIBE: one word for the emotional tone (e.g. Empowering / Funny / Relatable / Inspiring)

Format each meme exactly like this example (no extra text between fields):
---
TOP TEXT: Your brain isn't broken
BOTTOM TEXT: It just needs better fuel
VISUAL: Person looking alert and energized at a bright desk, warm morning light
VIBE: Empowering
---"""


def load_env():
    env = {}
    if os.path.exists(ENV_FILE):
        for line in open(ENV_FILE):
            line = line.strip()
            if '=' in line and not line.startswith('#'):
                k, v = line.split('=', 1)
                env[k.strip()] = v.strip()
    return env


def call_openrouter(api_key, messages):
    body = {
        'model': OR_MODEL,
        'messages': messages,
        'max_tokens': 2000,
        'temperature': 0.9,
    }
    req = urllib.request.Request(
        OR_URL,
        data=json.dumps(body).encode(),
        headers={
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + api_key,
        }
    )
    r = json.load(urllib.request.urlopen(req, timeout=120))
    return r['choices'][0]['message']['content']


def generate_memes(api_key, theme_key, theme_desc, count):
    prompt = (
        f"Generate {count} meme concepts for Zoomind on the theme: {theme_desc}.\n\n"
        f"Each meme should feel scroll-stopping on Instagram. "
        f"Mix relatable humor with genuine insight. "
        f"The audience: adults (25-45) who struggle with focus, brain fog, or distraction — "
        f"they're ambitious but overwhelmed.\n\n"
        f"Return exactly {count} memes in the format specified."
    )
    messages = [
        {'role': 'system', 'content': SYSTEM_PROMPT},
        {'role': 'user', 'content': prompt},
    ]
    return call_openrouter(api_key, messages)


def parse_memes(raw_text):
    memes = []
    for block in raw_text.split('---'):
        block = block.strip()
        if not block:
            continue
        meme = {}
        for line in block.splitlines():
            if ':' in line:
                key, val = line.split(':', 1)
                meme[key.strip()] = val.strip()
        if 'TOP TEXT' in meme and 'BOTTOM TEXT' in meme:
            memes.append(meme)
    return memes


def print_meme(meme, index, theme_label):
    print(f"\n  [{index}] {theme_label.upper()}")
    print(f"  TOP:    {meme.get('TOP TEXT', '')}")
    print(f"  BOTTOM: {meme.get('BOTTOM TEXT', '')}")
    print(f"  VISUAL: {meme.get('VISUAL', '')}")
    print(f"  VIBE:   {meme.get('VIBE', '')}")


def save_output(all_results, output_path):
    lines = [f"# Zoomind Meme Concepts — {datetime.now().strftime('%Y-%m-%d %H:%M')}\n"]
    for theme_key, memes in all_results.items():
        lines.append(f"\n## {THEMES[theme_key]}\n")
        for i, meme in enumerate(memes, 1):
            lines.append(f"\n### Meme {i}")
            lines.append(f"**TOP TEXT:** {meme.get('TOP TEXT', '')}")
            lines.append(f"**BOTTOM TEXT:** {meme.get('BOTTOM TEXT', '')}")
            lines.append(f"**VISUAL:** {meme.get('VISUAL', '')}")
            lines.append(f"**VIBE:** {meme.get('VIBE', '')}")
    with open(output_path, 'w') as f:
        f.write('\n'.join(lines) + '\n')


def main():
    args = sys.argv[1:]

    count = 3
    if '--count' in args:
        idx = args.index('--count')
        count = int(args[idx + 1])
        args = [a for i, a in enumerate(args) if i not in (idx, idx + 1)]

    if args:
        requested = args[0].lower().replace('-', '_').replace(' ', '_')
        if requested not in THEMES:
            print(f"Unknown theme: {requested}")
            print(f"Valid themes: {', '.join(THEMES.keys())}")
            sys.exit(1)
        themes_to_run = {requested: THEMES[requested]}
    else:
        themes_to_run = THEMES

    env = load_env()
    api_key = env.get('OPENROUTER_API_KEY') or os.environ.get('OPENROUTER_API_KEY')
    if not api_key:
        print("Error: OPENROUTER_API_KEY not found in ~/.myai-bot.env")
        sys.exit(1)

    print(f"Zoomind Meme Agent — generating {count} memes for {len(themes_to_run)} theme(s)...\n")

    all_results = {}
    for theme_key, theme_desc in themes_to_run.items():
        print(f"Generating: {theme_desc}...")
        try:
            raw = generate_memes(api_key, theme_key, theme_desc, count)
            memes = parse_memes(raw)
            all_results[theme_key] = memes
            for i, meme in enumerate(memes, 1):
                print_meme(meme, i, theme_key.replace('_', ' '))
        except Exception as e:
            print(f"  Error for {theme_key}: {e}")
            all_results[theme_key] = []

    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    output_file = os.path.join(os.path.dirname(__file__), f'memes_{timestamp}.md')
    save_output(all_results, output_file)
    print(f"\n\nSaved to: {output_file}")


if __name__ == '__main__':
    main()
