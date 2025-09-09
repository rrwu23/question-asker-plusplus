import numpy as np
import matplotlib.pyplot as plt

# Define the function
def f(x):
    if (x == 1):
        return 0.033
    if (x == 1.5):
        return 0.024
    if(x == 2):
        return 0.018
    if(x==2.5):
        return 0.012
    if(x==3):
        return 0.007
    return 0.001

# Choose discrete x values
x_values = [1, 1.5, 2, 2.5, 3]

# Compute y values for those x
y_values = [ f(x) for x in x_values]
# Plot as discrete points
plt.scatter(x_values, y_values, color="red", label="Discrete points")

# Optionally, connect them with a line for visualization
plt.plot(x_values, y_values, linestyle="--", alpha=0.5)

# Add labels and grid
plt.xlabel("x")
plt.ylabel("f(x)")
plt.title("Discrete points from f(x) = (x+1)^2")
plt.legend()
plt.grid(True)

plt.show()