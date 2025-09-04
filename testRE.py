import json
import pandas as pd

with open('public/questionBetter.json', 'r', encoding='utf-8') as f:
    input_data = json.load(f)

def hierarchy_to_table(data):
    """
    Translates a hierarchical dictionary into a table-like structure.
    Args:
        data (dict): The hierarchical dictionary to translate.
    Returns:
        list: A list of dictionaries representing the table.
    """
    table = []
    for key, sub_dict in data.items():
        for sub_key, value in sub_dict.items():
            table.append({"type": key, "question": sub_key, "value": value})
    return table

# Example usage
if __name__ == "__main__":
    result = hierarchy_to_table(input_data)
    df = pd.DataFrame(result)
    df.to_csv('questions.csv', index=True)