"""I, Kyler Bock, pledge that this program is completely my own work, and that I did not take, borrow or steal
code from any other person, and that I did not allow any other person to use, have, borrow or steal portions of my code.
 I understand that if I violate this honesty pledge, I am subject to disciplinary action pursuant to the appropriate
  sections of the San Diego State University Policies."""
import numpy as np

import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

# Matrices defined in prob
matrices = {
    'a': np.array([[3, 0], [0, -2]]),
    'b': np.array([[2, 0], [0, 3]]),
    'c': np.array([[0, 2], [0, 0], [0, 0]]),
    'd': np.array([[1, 1], [0, 0]]),
    'e': np.array([[1, 1], [1, 1]]),
    '3_7': np.array([[1, 2], [0, 2]])}

U_dict, S_dict, VT_dict = {}, {}, {}

# SVD of each
for problem, M in matrices.items():
    try:
        U, S, VT = np.linalg.svd(M)
        U_dict[problem], S_dict[problem], VT_dict[problem] = U, S, VT

        print(f'SVD of 4.1({problem}):')
        print(f'Matrix $M_{{{problem}}}$:')
        print(M)
        print(f'$U_{{{problem}}}$ (Left singular vectors):')
        print(U)
        print(f'Singular values $\Sigma_{{{problem}}}$:')
        print(S)
        print(f'$V_{{{problem}}}^T$ (Right singular vectors):')
        print(VT)
    except np.linalg.LinAlgError:
        print(f"Error computing SVD for matrix 4.1({problem}). Skipping...")

# Visualize the SVDs
for problem in matrices.keys():
    U, S, VT = U_dict[problem], S_dict[problem], VT_dict[problem]


    theta = np.linspace(0, 2 * np.pi, 100)
    circle = np.vstack((np.cos(theta), np.sin(theta)))

    plt.figure(figsize=(6, 6))
    plt.plot(circle[0], circle[1], 'bo-', label='Unit Circle')  # Blue circle with markers

    # transformations
    transformed_VT = VT @ circle
    transformed_S = np.diag(S[:transformed_VT.shape[0]]) @ transformed_VT
    transformed_U = U[:, :transformed_S.shape[0]] @ transformed_S

    # draw transformation lines from unit circle to ellipse
    for i in range(circle.shape[1]):
        plt.plot([circle[0, i], transformed_U[0, i]], [circle[1, i], transformed_U[1, i]], 'k-', linewidth=0.5)


    plt.plot(transformed_U[0], transformed_U[1], 'ro-', label=f'Ellipse $M_{{{problem}}}$')


    if len(S) >= 1:
        plt.plot([0, U[0, 0] * S[0]], [0, U[1, 0] * S[0]], 'o-', linewidth=2)
    if len(S) >= 2:
        plt.plot([0, U[0, 1] * S[1]], [0, U[1, 1] * S[1]], 'o-', linewidth=2)

    plt.title(f"SVD Mapping: $M_{{{problem}}}$")
    plt.grid(True, linestyle='--')
    plt.axis('equal')
    plt.legend()
    plt.savefig(f"svd_unit_circle_to_ellipse_{problem}.png")
    plt.close()



