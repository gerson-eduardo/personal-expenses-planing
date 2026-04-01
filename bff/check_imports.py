import sys, os, pkgutil
print('cwd', os.getcwd())
print('path0', sys.path[0])
print('routes', pkgutil.find_loader('routes'))
print('main', pkgutil.find_loader('main'))
