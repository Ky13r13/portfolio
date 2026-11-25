# A-QR should be 0
#test for unitary, R upper tri, show 3 test cases for 3x3

import numpy as np
def matrix_gen(m,n):
    A = np.random.randint(low=0, high = 115, size = (n,m))
    return A
# Q orthonormal basis and R is upper triangular mtx
def qr_classical_gram_schmidt(A):
    m,n = A.shape
    Q = np.zeros((m, n),dtype=float)
    R = np.zeros((n, n),dtype=float)
    for i in range(n):
        q = A[:,i]
        for j in range(i):
            R[j,i] = np.dot(Q[:,j], A[:,i])
            q = q-R[j,i]*Q[:,j]

        R[i,i] = np.linalg.norm(q)
        if R[i, i] > 1e-10:  # Avoid division by zero
            Q[:, i] = q / R[i, i]


    return Q, R

#testing

'''Chat GPT Produced

As of 2/10 this passes checks with square matrices, but not non nxn. 

Going to look into the rounding methods used because that is where I think the

error is coming from.

However it isnt needed for the assignment, just want to understand'''

def check_qr_decomposition(A, Q, R):
    """
    Checks if Q is unitary (Q^T Q ≈ I) and if A ≈ QR.
    """
    m, n = A.shape
    identity_approx = np.round(Q.T @ Q, 6)  # Should be close to I_n
    reconstruction_error = np.round(A - Q @ R, 6)  # Should be close to 0

    print("\nChecking QR decomposition...")

    # Check if Q is unitary
    if np.allclose(identity_approx, np.eye(n), atol=1e-6):
        print("✅ Q is unitary (Q^T Q ≈ I).")
    else:
        print("❌ Q is NOT unitary (Q^T Q ≠ I):\n", identity_approx)

    # Check if A ≈ QR
    if np.allclose(reconstruction_error, np.zeros_like(A), atol=1e-6):
        print("✅ A = QR holds (A - QR ≈ 0).")
    else:
        print("❌ A ≠ QR (A - QR is not zero):\n", reconstruction_error)


# output for tests
A = matrix_gen(3, 3)
B = matrix_gen(5, 5)
C = matrix_gen(251, 251)

Q, R = qr_classical_gram_schmidt(A)
Q_B, R_B = qr_classical_gram_schmidt(B)
Q_C, R_C = qr_classical_gram_schmidt(C)

print("A:\n", A)
print("Q:\n", Q)
print("R:\n", R)


print("A:\n", B)
print("Q:\n", Q_B)
print("R:\n", R_B)

check_qr_decomposition(A, Q, R)
check_qr_decomposition(B, Q_B, R_B)
check_qr_decomposition(C, Q_C, R_C)


# Built in library comparison

# learned that QR is not unique so some outputs are negative
print(np.linalg.qr(A))
print(np.linalg.qr(B))



