#--------------------the MERGE SORT inpired random Question generator---------------------#


import random
import math
import ast
import json

OPS = ["+", "-", "*", "/"]

def gen_leaf() -> int:
    return random.randint(2, 20)

def make_expr(currentDepth=3):
    if currentDepth == 0:
        return str(gen_leaf())

    #choose a operator randomly
    op = random.choice(OPS)

    #left and right parts using recursion
    left = make_expr(currentDepth - 1)
    right = make_expr(currentDepth - 1)

    # Handle division to ensure integer result
    if op == "/":
        # Avoid division by zero
        right_val = eval(right)
        if right_val == 0:
            right = "1"
            right_val = 1
        # Adjust left to be divisible by right
        left_val = eval(left)
        left_val = int(math.ceil(left_val/right_val)*right_val)
        left = str(left_val)

    return f"({left} {op} {right})"

def clean_question(expr):
    # parsing and unparsing removes any reduntant parantheses
    newExpr = ast.unparse(ast.parse(expr))
    return newExpr

def gen_expr() -> tuple[str, str]:
    q = make_expr()
    return clean_question(q), str(int(eval(q)))

questions = {}
used = set()

while len(questions) <= 1000:
    tup = gen_expr()
    q = tup[0]
    a = tup[1]
    if not q in used:
        questions[q] = a
        used.add(q)

with open("public/ar.json", "w", encoding="utf-8") as f:
    json.dump(questions, f, indent=4) ;

