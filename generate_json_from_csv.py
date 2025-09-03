import csv
import json

# Input and output file paths
input_csv = "c:\\Users\\rr_wu\\OneDrive\\Personal Docs\\word_table (2).csv"
output_json = "c:\\Users\\rr_wu\\OneDrive\\RRCode\\que\\public\\word_table.json"

# Initialize an empty dictionary to store the data
result = {}

# Read the CSV file and process the data
with open(input_csv, mode='r', encoding='utf-8') as csv_file:
    csv_reader = csv.DictReader(csv_file)
    for row in csv_reader:
        key = f"{row['cue1 (meaning)']}<br><br>{row['cue2 (sentence)']}"
        value = row['answer (the word)']
        result[key] = value

# Write the dictionary to a JSON file
with open(output_json, mode='w', encoding='utf-8') as json_file:
    json.dump(result, json_file, indent=4, ensure_ascii=False)

print(f"JSON file has been created at: {output_json}")
