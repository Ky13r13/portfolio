import numpy as np
import matplotlib
import math
def matrix_gen_12_3(m,n):
    A = np.random.randint(low=-10, high = 10, size = (n,m))/math.sqrt(m)
    return A


#test
#Mtx = matrix_gen_12_3(20,20)

#print(Mtx)

matrices_e_vals = []

for i in range(0,10):
    matrix = matrix_gen_12_3(5,5)
    eigs = np.linalg.eigvals(matrix)
    print(eigs)