import csv
import json

# Input and output file paths
input_csv = r"C:\Users\rr_wu\Downloads\English Vocabulary - Copy of Sheet1.csv"
output_json = r"public\ok.json"

# Initialize an empty dictionary to store the data
result = {}

# Read the CSV file and process the data
with open(input_csv, mode='r', encoding='utf-8') as csv_file:
    csv_reader = csv.DictReader(csv_file)
    for row in csv_reader:
        key = f"{row['cue1']}<br><br>{row['cue2']}"
        value = row['anwser']
        result[key] = value

# Write the dictionary to a JSON file
with open(output_json, mode='w', encoding='utf-8') as json_file:
    json.dump(result, json_file, indent=4, ensure_ascii=False)

print(f"JSON file has been created at: {output_json}")
