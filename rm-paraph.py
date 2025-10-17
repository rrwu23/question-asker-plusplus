import json, ast

with open('public/ar.json', 'r') as f:
    data = json.load(f).items();


# Operator precedence (higher = binds tighter)
PRECEDENCE = {
    ast.Add: 1, ast.Sub: 1,
    ast.Mult: 2, ast.Div: 2,
    ast.UAdd: 3, ast.USub: 3
}

def clean_expression(expr: str) -> str:
    def get_prec(node):
        if isinstance(node, ast.BinOp):
            return PRECEDENCE[type(node.op)]
        if isinstance(node, ast.UnaryOp):
            return PRECEDENCE[type(node.op)]
        return 99  # constants, names

    def to_str(node, parent_prec=0):
        if isinstance(node, ast.Constant):
            return str(node.value)
        if isinstance(node, ast.Name):
            return node.id
        if isinstance(node, ast.BinOp):
            prec = get_prec(node)
            
            left = to_str(node.left, prec)
            right = to_str(node.right, prec + 1 if isinstance(node.op, ast.Sub) or isinstance(node.op, ast.Div) else prec)
            op = {ast.Add:"+", ast.Sub:"-", ast.Mult:"*", ast.Div:"/"}[type(node.op)]
            s = f"{left}{op}{right}"
            return f"({s})" if prec < parent_prec else s
        if isinstance(node, ast.UnaryOp):
            prec = get_prec(node)
            op = {ast.UAdd:"+", ast.USub:"-"}[type(node.op)]
            operand = to_str(node.operand, prec)
            s = f"{op}{operand}"
            return f"({s})" if prec < parent_prec else s
        raise NotImplementedError(f"Unsupported node: {ast.dump(node)}")

    tree = ast.parse(expr, mode="eval")
    return to_str(tree.body)

cleaned = {}


for q, a in data:
    if str(int(eval(clean_expression(q)))) == a:
        cleaned[clean_expression(q)] = a
    else:
        print(str(int(eval(clean_expression(q)))), clean_expression(q), q)

with open('public/ar.json', 'w') as f:
    json.dump(cleaned, f, indent=4)


