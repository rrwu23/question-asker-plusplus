import json
import re

def clean_question(text: str) -> str:
    """Standardize the wording of time word problems."""
    text = text.strip()

    # Normalize endings
    text = re.sub(r"When does it finish\?", "What time does it finish?", text, flags=re.I)
    text = re.sub(r"When does it end\?", "What time does it end?", text, flags=re.I)
    text = re.sub(r"When do you finish\?", "What time do you finish?", text, flags=re.I)
    text = re.sub(r"When do you stop\?", "What time do you stop?", text, flags=re.I)
    text = re.sub(r"When do you arrive\?", "What time do you arrive?", text, flags=re.I)
    text = re.sub(r"When do you arrive home\?", "What time do you arrive home?", text, flags=re.I)

    # Flights: make assumptions explicit
    if "flight" in text.lower() or "departs*" in text.lower() and "flight" in text.lower():
        if "departure and arrival are in the same time zone" not in text.lower():
            text += " (assume same time zone)"
    

    if 'school ends' in text.lower() and 'a bus' in text.lower():
        if '(Assume that the final stop is at your house.)' not in text.lower():
            text += '(Assume that the final stop is at your house.)'

    

    # Trains and buses: use "arrive" consistently
    text = re.sub(r"What time is the arrival time\??", "What time do you arrive?", text, flags=re.I)
    text = re.sub(r"When is your arrival time\??", "What time do you arrive?", text, flags=re.I)
    text = re.sub(r"When is the arrival time\??", "What time do you arrive?", text, flags=re.I)
    text = re.sub(r"Arrival time\??", "What time do you arrive?", text, flags=re.I)

    # Fix lowercase sentence starts (just in case)
    text = text[0].upper() + text[1:]

    return text


def clean_json(input_file: str, output_file: str):
    with open(input_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    cleaned = {}
    for category, questions in data.items():
        cleaned[category] = {}
        for q, a in questions.items():
            new_q = clean_question(q)
            cleaned[category][new_q] = a

    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(cleaned, f, indent=2, ensure_ascii=False)

    print(f" Cleaned file saved as {output_file}")


if __name__ == "__main__":
    clean_json("public/questions.json", "public/questions_cleaned.json")