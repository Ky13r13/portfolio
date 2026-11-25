# implement mdGS

# Write fn that gives Q from A and R

# do experiment 1 and 2 in lecture 9 of tref
#needs to produce fig 9.1, both on cgs and mgs


# note may need to use larger matrices to achieve th
# do 9.1ab and 9.2 ab
import seaborn as sns

import numpy as np
import math
import matplotlib.pyplot as plt
xtest = np.linspace(-1, 1,3 )
Atest= np.column_stack([xtest**0, xtest**2, xtest**3])
#To make Vandermonde Matrix for experiment 1
x = np.linspace(-1, 1, 257)
A = np.column_stack([x**0, x, x**2, x**3])
#for comparisons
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


def qr_modified_gram_schmidt(A):
    """Compute the QR factorization of A using Modified Gram-Schmidt (MGS)."""
    m, n = A.shape
    #had to change to float 64 rather than float because I was getting values closer to 10^-10
    Q = np.zeros_like(A)
    R = np.zeros((n, n), dtype=np.float64)
    V = A.copy().astype(np.float64)

    for i in range(n):
        R[i, i] = np.linalg.norm(V[:, i])
        #bound for theoritical loss
        if R[i, i] > 1e-16:
            Q[:, i] = V[:, i] / R[i, i]

        for j in range(i + 1, n):
            R[i, j] = np.dot(Q[:, i], V[:, j])
            V[:, j] -= R[i, j] * Q[:, i]

    return Q, R



# Test that both algorithms work as intended
Qc, Rc = qr_classical_gram_schmidt(Atest)
Qm, Rm = qr_modified_gram_schmidt(A)
#print(np.linalg.qr(Atest))
#print(Qc, Rc, Qm, Rm)
#Works


#scale the columns
scale = Qm[-1, :]
Q_rescaled = Qm * (1 / scale)

# Plot columns of Q
plt.figure(figsize=(8, 6))
for i in range(Q_rescaled.shape[1]):
    plt.plot(x, Q_rescaled[:, i], label=f'Column {i+1}')

plt.xlabel('$x$')
plt.ylabel('$Q$ columns')
plt.legend()
plt.title('Discrete Legendre Polynomials (QR Columns)')
plt.grid()
plt.savefig('QR Columns For Experiment 1.png')

#Experiment 2
def matrix_gen(m,n):
    A = np.random.randint(low=0, high = 115, size = (n,m))
    return A

U = np.linalg.qr(matrix_gen(80,80))[0]
V = np.linalg.qr(matrix_gen(80,80))[0]
S = np.diag(2**np.linspace(-1,-80,80))
A2 = U@S@V
print(A2)
Qc2, Rc2 = qr_classical_gram_schmidt(A2)
Qm2, Rm2 = qr_modified_gram_schmidt(A2)

diag_cgs = np.diag(Rc2)
diag_mgs = np.diag(Rm2)
theoretical_values = 2**(-np.arange(1, 81, dtype=float))
eps = np.finfo(float).eps
radeps = math.sqrt(eps)

plt.figure(figsize=(8, 6))
plt.plot(np.arange(80), np.log10(diag_cgs), label='Classical Gram-Schmidt (CGS)',color = 'purple',  marker='o')
plt.plot(np.arange(80), np.log10(diag_mgs), label='Modified Gram-Schmidt (MGS)', color = 'red',marker='x')
plt.plot(np.arange(80), np.log10(theoretical_values), label='Theoretical 2^-j', linestyle='-', color='black')
plt.axhline (np.log10(eps), label='Machine Epsilon', linestyle='--', color='Blue')
plt.axhline( np.log10(radeps), label='Rad Machine Epsilon', linestyle='--', color='Black')
plt.xlabel('Index (j)', fontsize=12)
plt.ylabel('log10(R[j,j])', fontsize=12)
plt.title('Diagonal Elements of R for CGS and MGS', fontsize=14)
plt.legend()
plt.grid(True)
plt.savefig('Diagonal Elements of R for CGS and MGS Experiment 2.png')



#9.1(a,b)
def legendre(k,x):
    if k==0:
        return np.ones_like(x)
    elif k ==1:
        return x
    else:
        P0 = np.ones_like(x)
        P1=x
        for n in range(2,k+1):
            P2 = ((2 * n - 1) * x * P1 - (n - 1) * P0) / n
            P0, P1 = P1, P2
        return P2

P0 = legendre(0, x)
P1 = legendre(1, x)
P2 = legendre(2, x)
P3 = legendre(3, x)
plt.figure(figsize=(10, 6))

# Plot theoretical Legendre polynomials
plt.plot(x, P0, label=r'$\mathbf{P_0(x)}$ (Theoretical)', color='blue', linestyle='--')
plt.plot(x, P1, label=r'$\mathbf{P_1(x)}$ (Theoretical)', color='green', linestyle='--')
plt.plot(x, P2, label=r'$\mathbf{P_2(x)}$ (Theoretical)', color='red', linestyle='--')
plt.plot(x, P3, label=r'$\mathbf{P_3(x)}$ (Theoretical)', color='purple', linestyle='--')

# Plot the MGS QR columns as approximations of the Legendre polynomials
plt.plot(x, Qm[:, 0], label=r'$\mathbf{Q_1(x)}$ (MGS)', color='blue')
plt.plot(x, Qm[:, 1], label=r'$\mathbf{Q_2(x)}$ (MGS)', color='green')
plt.plot(x, Qm[:, 2], label=r'$\mathbf{Q_3(x)}$ (MGS)', color='red')
plt.plot(x, Qm[:, 3], label=r'$\mathbf{Q_4(x)}$ (MGS)', color='purple')

plt.xlabel('$x$', fontsize=12)
plt.ylabel('Legendre Polynomials', fontsize=12)
plt.title('Comparison of Theoretical Legendre Polynomials and QR Approximations (MGS)', fontsize=14)
plt.legend()
plt.grid(True)
plt.savefig("Legendre Polynomial Error")
#9.2(a,b)

Toeplitz = np.zeros((80,80))
np.fill_diagonal(Toeplitz, 1)
np.fill_diagonal(Toeplitz[::,1:], 2)

eigenvalues = np.linalg.eigvals(Toeplitz)

det = np.linalg.det(Toeplitz)

rank = np.linalg.matrix_rank(Toeplitz)

if det != 0:
    Toeplitz_inv = np.linalg.inv(Toeplitz)
else:
    Toeplitz_inv = None

plt.figure(figsize=(12, 5))

plt.subplot(1, 2, 1)
sns.heatmap(Toeplitz, annot=True, cmap='coolwarm', center=0)
plt.title("Toeplitz Matrix")


plt.subplot(1, 2, 2)
sns.heatmap(Toeplitz_inv, annot=True, cmap='coolwarm', center=0)
plt.title("Inverse of Toeplitz Matrix")


plt.savefig("Toeplitz Matrix")

print("Eigenvalues:", eigenvalues)
print("Determinant:", det)
print("Rank:", rank)
print("Toeplitz_inv:", Toeplitz_inv)