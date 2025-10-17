import ast

tr = ast.parse('4/(7/7)', mode='eval')
print(tr, tr.body, tr.body.right.op, tr.body.left)

